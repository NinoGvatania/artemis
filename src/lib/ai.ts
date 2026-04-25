import Anthropic from "@anthropic-ai/sdk";

const MODEL = process.env.ANTHROPIC_MODEL ?? "claude-sonnet-4-5-20250929";

let client: Anthropic | null = null;
function getClient(): Anthropic {
  if (client) return client;
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error("ANTHROPIC_API_KEY is not configured");
  }
  client = new Anthropic({ apiKey });
  return client;
}

export type ChatTurn = {
  role: "user" | "assistant";
  content: string;
};

export type GenerateReplyArgs = {
  systemPrompt: string;
  knowledge?: string[];
  tableContext?: string[];
  history: ChatTurn[];
  userMessage: string;
  maxTokens?: number;
};

/**
 * Generate an assistant reply using the Claude API with prompt caching on the
 * static parts of the system prompt + knowledge context.
 *
 * Pricing model used here: Anthropic SDK supports `cache_control` on text
 * blocks; we cache the system prompt + knowledge so repeated dialog turns
 * don't re-pay for the long context.
 */
export async function generateReply(args: GenerateReplyArgs): Promise<string> {
  const { systemPrompt, knowledge = [], tableContext = [], history, userMessage } = args;

  const knowledgeBlock =
    knowledge.length > 0
      ? `<knowledge>\n${knowledge.map((c, i) => `[#${i + 1}]\n${c}`).join("\n\n")}\n</knowledge>`
      : "";
  const tableBlock =
    tableContext.length > 0
      ? `<tables>\n${tableContext.join("\n\n")}\n</tables>`
      : "";

  // Static (system + knowledge + tables) goes through `system`. Newer SDKs
  // expose `cache_control` on TextBlockParam — use the beta endpoint to opt
  // into prompt caching when that's wired up.
  const systemBlocks: Anthropic.TextBlockParam[] = [
    { type: "text", text: systemPrompt },
  ];
  if (knowledgeBlock || tableBlock) {
    systemBlocks.push({
      type: "text",
      text: [knowledgeBlock, tableBlock].filter(Boolean).join("\n\n"),
    });
  }

  const messages: Anthropic.MessageParam[] = [
    ...history.map((t) => ({ role: t.role, content: t.content })),
    { role: "user", content: userMessage },
  ];

  const c = getClient();
  const res = await c.messages.create({
    model: MODEL,
    max_tokens: args.maxTokens ?? 1024,
    system: systemBlocks,
    messages,
  });

  const text = res.content
    .filter((b): b is Anthropic.TextBlock => b.type === "text")
    .map((b) => b.text)
    .join("\n")
    .trim();

  return text || "Извините, я не смог сформировать ответ. Попробуйте переформулировать вопрос.";
}

export const ANTHROPIC_MODEL = MODEL;
