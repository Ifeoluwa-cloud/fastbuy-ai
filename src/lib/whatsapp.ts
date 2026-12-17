import { supabaseAdmin } from './supabaseAdmin';

const WHATSAPP_API_URL = `https://graph.facebook.com/v22.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`;
const WHATSAPP_TOKEN = process.env.WHATSAPP_TOKEN!;

export async function logChat(
  senderPhone: string,
  direction: 'inbound' | 'outbound',
  message: string,
  orderId?: number
) {
  await supabaseAdmin.from('chats').insert({
    sender_phone: senderPhone,
    direction,
    message,
    order_id: orderId ?? null,
  });
}

export async function sendWhatsAppText(to: string, body: string, orderId?: number) {
  try {
    const res = await fetch(WHATSAPP_API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${WHATSAPP_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to,
        type: 'text',
        text: { preview_url: true, body },
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      console.error('WhatsApp Text API Error:', JSON.stringify(data));
    }

    await logChat(to, 'outbound', body, orderId);
    return data;
  } catch (error) {
    console.error('Failed to send WhatsApp text:', error);
  }
}

export async function sendWhatsAppButtons(
  to: string,
  bodyText: string,
  buttons: { id: string; title: string }[],
  orderId?: number
) {
  try {
    const formattedButtons = buttons.slice(0, 3).map((btn) => ({
      type: 'reply',
      reply: {
        id: btn.id,
        title: btn.title.slice(0, 20),
      },
    }));

    const res = await fetch(WHATSAPP_API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${WHATSAPP_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to,
        type: 'interactive',
        interactive: {
          type: 'button',
          body: { text: bodyText },
          action: { buttons: formattedButtons },
        },
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      console.error('WhatsApp Button API Error:', JSON.stringify(data));
    }

    await logChat(to, 'outbound', `[BUTTONS] ${bodyText}`, orderId);
    return data;
  } catch (error) {
    console.error('Failed to send WhatsApp buttons:', error);
  }
}
