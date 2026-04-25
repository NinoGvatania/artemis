/**
 * Telegram Bot API adapter — minimal sendMessage + webhook-payload normaliser.
 * Real production should validate the secret_token / X-Telegram-Bot-Api-Secret-Token.
 */

const TG_API = "https://api.telegram.org";

export type TelegramUpdate = {
  message?: {
    message_id: number;
    from?: { id: number; first_name?: string; username?: string };
    chat: { id: number };
    text?: string;
  };
};

export function parseTelegramUpdate(update: TelegramUpdate) {
  const m = update.message;
  if (!m?.text) return null;
  return {
    externalContactId: String(m.chat.id),
    contactName: m.from?.first_name ?? m.from?.username ?? null,
    text: m.text,
    chatId: m.chat.id,
  };
}

export async function sendTelegram(token: string, chatId: number | string, text: string) {
  const res = await fetch(`${TG_API}/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text }),
  });
  if (!res.ok) {
    throw new Error(`Telegram sendMessage failed: ${res.status}`);
  }
  return res.json();
}
