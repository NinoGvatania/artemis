import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { processIncoming } from "@/lib/messaging";
import { parseTelegramUpdate, sendTelegram, type TelegramUpdate } from "@/lib/channels/telegram";
import { parseWhatsAppPayload, sendWhatsApp, type WhatsAppPayload } from "@/lib/channels/whatsapp";

export async function POST(req: Request, { params }: { params: { channelId: string } }) {
  const channel = await prisma.channel.findUnique({ where: { id: params.channelId } });
  if (!channel) {
    return NextResponse.json({ error: "channel not found" }, { status: 404 });
  }

  const payload = (await req.json()) as unknown;
  const cfg = (channel.config ?? {}) as Record<string, string>;

  try {
    if (channel.type === "TELEGRAM") {
      const parsed = parseTelegramUpdate(payload as TelegramUpdate);
      if (!parsed) return NextResponse.json({ ok: true });
      const result = await processIncoming({
        channelId: channel.id,
        contactName: parsed.contactName ?? undefined,
        text: parsed.text,
      });
      if (result.kind === "reply" && cfg.botToken) {
        await sendTelegram(cfg.botToken, parsed.chatId, result.text);
      }
      return NextResponse.json({ ok: true, result });
    }

    if (channel.type === "WHATSAPP") {
      const parsed = parseWhatsAppPayload(payload as WhatsAppPayload);
      if (!parsed) return NextResponse.json({ ok: true });
      const result = await processIncoming({
        channelId: channel.id,
        contactName: parsed.contactName ?? undefined,
        contactPhone: parsed.contactPhone,
        text: parsed.text,
      });
      if (result.kind === "reply" && cfg.phoneId && cfg.token) {
        await sendWhatsApp({
          phoneId: cfg.phoneId,
          token: cfg.token,
          to: parsed.contactPhone,
          text: result.text,
        });
      }
      return NextResponse.json({ ok: true, result });
    }

    // Generic / widget — accept { contact, text }
    const generic = payload as { contact?: { name?: string; email?: string; phone?: string }; text?: string };
    if (!generic.text) return NextResponse.json({ error: "text required" }, { status: 400 });
    const result = await processIncoming({
      channelId: channel.id,
      contactName: generic.contact?.name,
      contactEmail: generic.contact?.email,
      contactPhone: generic.contact?.phone,
      text: generic.text,
    });
    return NextResponse.json({ ok: true, result });
  } catch (err) {
    console.error("[webhook] processing failed", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "unknown error" },
      { status: 500 },
    );
  }
}

export async function GET(req: Request) {
  // WhatsApp webhook verification echo
  const url = new URL(req.url);
  const challenge = url.searchParams.get("hub.challenge");
  if (challenge) return new Response(challenge, { status: 200 });
  return NextResponse.json({ ok: true });
}
