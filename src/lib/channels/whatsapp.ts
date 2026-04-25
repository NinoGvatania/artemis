/**
 * WhatsApp Cloud API adapter — minimal send + webhook-payload normaliser.
 */

const WA_API = "https://graph.facebook.com/v20.0";

export type WhatsAppPayload = {
  entry?: {
    changes?: {
      value?: {
        messages?: { from: string; text?: { body: string }; type: string }[];
        contacts?: { profile?: { name?: string }; wa_id: string }[];
      };
    }[];
  }[];
};

export function parseWhatsAppPayload(payload: WhatsAppPayload) {
  const change = payload.entry?.[0]?.changes?.[0]?.value;
  const msg = change?.messages?.[0];
  if (!msg || msg.type !== "text" || !msg.text) return null;
  const contact = change?.contacts?.[0];
  return {
    externalContactId: msg.from,
    contactPhone: msg.from,
    contactName: contact?.profile?.name ?? null,
    text: msg.text.body,
  };
}

export async function sendWhatsApp(args: {
  phoneId: string;
  token: string;
  to: string;
  text: string;
}) {
  const res = await fetch(`${WA_API}/${args.phoneId}/messages`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${args.token}`,
    },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to: args.to,
      type: "text",
      text: { body: args.text },
    }),
  });
  if (!res.ok) {
    throw new Error(`WhatsApp send failed: ${res.status}`);
  }
  return res.json();
}
