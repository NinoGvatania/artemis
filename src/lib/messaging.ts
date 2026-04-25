import { prisma } from "./prisma";
import { generateReply, type ChatTurn } from "./ai";
import { retrieveContext } from "./rag";

const HISTORY_WINDOW = 12;

export type IncomingMessage = {
  channelId: string;
  contactName?: string;
  contactPhone?: string;
  contactEmail?: string;
  externalContactId?: string;
  text: string;
};

export type ProcessResult =
  | { kind: "reply"; text: string; dialogId: string }
  | { kind: "paused"; dialogId: string }
  | { kind: "limit-exceeded"; dialogId: string };

/**
 * Core inbound-message processing pipeline. See README "logic of incoming
 * messages" — find/create dialog, persist user message, check pause/limit,
 * compose RAG context, ask Claude, persist reply.
 */
export async function processIncoming(msg: IncomingMessage): Promise<ProcessResult> {
  const channel = await prisma.channel.findUnique({
    where: { id: msg.channelId },
    include: { organization: true },
  });
  if (!channel) throw new Error(`Channel ${msg.channelId} not found`);

  // Find-or-create dialog. Use phone or email as the stable contact handle;
  // fall back to anonymous when neither is present.
  const dialog = await findOrCreateDialog({
    channelId: channel.id,
    organizationId: channel.organizationId,
    contactName: msg.contactName,
    contactPhone: msg.contactPhone,
    contactEmail: msg.contactEmail,
  });

  await prisma.message.create({
    data: { dialogId: dialog.id, content: msg.text, role: "USER" },
  });
  await prisma.dialog.update({
    where: { id: dialog.id },
    data: { lastMessageAt: new Date() },
  });

  if (dialog.aiPaused) return { kind: "paused", dialogId: dialog.id };

  if (channel.organization.messagesUsed >= channel.organization.messagesLimit) {
    return { kind: "limit-exceeded", dialogId: dialog.id };
  }

  const history = await prisma.message.findMany({
    where: { dialogId: dialog.id },
    orderBy: { createdAt: "desc" },
    take: HISTORY_WINDOW,
  });
  const turns: ChatTurn[] = history
    .reverse()
    .filter((m) => m.id !== undefined && m.content !== msg.text || m.role !== "USER")
    .map((m) => ({
      role: m.role === "USER" ? "user" : "assistant",
      content: m.content,
    }));

  const knowledge = await retrieveContext({
    knowledgeBaseId: channel.knowledgeBaseId ?? null,
    query: msg.text,
    topK: 4,
  });

  const tableContext = await buildTableContext(channel.organizationId);

  const reply = await generateReply({
    systemPrompt: channel.systemPrompt ?? defaultSystemPrompt(channel.agentName ?? "Афина"),
    knowledge,
    tableContext,
    history: turns,
    userMessage: msg.text,
  });

  await prisma.message.create({
    data: { dialogId: dialog.id, content: reply, role: "AI" },
  });
  await prisma.organization.update({
    where: { id: channel.organizationId },
    data: { messagesUsed: { increment: 1 } },
  });

  return { kind: "reply", text: reply, dialogId: dialog.id };
}

async function findOrCreateDialog(args: {
  channelId: string;
  organizationId: string;
  contactName?: string;
  contactPhone?: string;
  contactEmail?: string;
}) {
  const where = args.contactPhone
    ? { channelId: args.channelId, contactPhone: args.contactPhone, status: "ACTIVE" as const }
    : args.contactEmail
      ? { channelId: args.channelId, contactEmail: args.contactEmail, status: "ACTIVE" as const }
      : null;

  if (where) {
    const existing = await prisma.dialog.findFirst({ where });
    if (existing) return existing;
  }

  return prisma.dialog.create({
    data: {
      channelId: args.channelId,
      organizationId: args.organizationId,
      contactName: args.contactName ?? null,
      contactPhone: args.contactPhone ?? null,
      contactEmail: args.contactEmail ?? null,
    },
  });
}

async function buildTableContext(organizationId: string): Promise<string[]> {
  const tables = await prisma.spreadSheet.findMany({
    where: { organizationId, active: true },
    take: 3,
  });
  return tables.map((t) => `Table «${t.name}»\n${JSON.stringify(t.data ?? {}, null, 0).slice(0, 2000)}`);
}

function defaultSystemPrompt(agentName: string): string {
  return `Ты — ${agentName}, AI-ассистент компании. Отвечай на русском языке коротко, по делу. Используй данные из <knowledge> и <tables>, если они переданы. Если не уверен в ответе — предложи переключиться на оператора.`;
}
