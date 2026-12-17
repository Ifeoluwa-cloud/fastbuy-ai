import { supabaseAdmin } from './supabaseAdmin';
import { sendWhatsAppText } from './whatsapp';

const PAYSTACK_BASE = 'https://api.paystack.co';
const PAYSTACK_SECRET = process.env.PAYSTACK_SECRET_KEY!;

export async function initializeEscrowPayment(
  buyerPhone: string,
  amountNaira: number,
  reference: string,
  orderId: number
): Promise<string | null> {
  try {
    const res = await fetch(`${PAYSTACK_BASE}/transaction/initialize`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${PAYSTACK_SECRET}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: `${buyerPhone}@safebuy.ng`,
        amount: Math.round(amountNaira * 100),
        reference,
        channels: ['bank_transfer', 'card', 'ussd'],
        metadata: { order_id: orderId, buyer_phone: buyerPhone },
      }),
    });

    const data = await res.json();
    if (!data.status) {
      console.error('Paystack Init Error:', data);
      return null;
    }

    return data.data.authorization_url;
  } catch (error) {
    console.error('Paystack Init Exception:', error);
    return null;
  }
}

export async function createTransferRecipient(
  name: string,
  accountNumber: string,
  bankCode: string
): Promise<string | null> {
  try {
    const res = await fetch(`${PAYSTACK_BASE}/transferrecipient`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${PAYSTACK_SECRET}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        type: 'nuban',
        name,
        account_number: accountNumber,
        bank_code: bankCode,
        currency: 'NGN',
      }),
    });

    const data = await res.json();
    return data.status ? data.data.recipient_code : null;
  } catch (error) {
    console.error('Create Recipient Error:', error);
    return null;
  }
}

export async function releaseSellerFunds(orderId: number) {
  const { data: order } = await supabaseAdmin
    .from('orders')
    .select('*, seller:users!orders_seller_id_fkey(*)')
    .eq('id', orderId)
    .single();

  if (!order || !order.seller) return;

  const platformFee = Math.round(order.final_price * 0.04);
  const sellerPayout = order.final_price - platformFee;

  if (process.env.AUTO_PAYOUT_ENABLED !== 'true') {
    await sendWhatsAppText(
      process.env.ADMIN_WHATSAPP_PHONE!,
      `⚠️ MANUAL PAYOUT REQUIRED\nOrder #${order.id} completed.\nSeller: ${order.seller.business_name} (${order.seller.phone})\nBank: ${order.seller.bank_code} - ${order.seller.account_number}\nAmount to Send (after 4% fee): ₦${sellerPayout.toLocaleString()}`,
      order.id
    );
    return;
  }

  let recipientCode = order.seller.paystack_recipient_code;
  if (!recipientCode) {
    recipientCode = await createTransferRecipient(
      order.seller.name,
      order.seller.account_number,
      order.seller.bank_code
    );
    if (recipientCode) {
      await supabaseAdmin
        .from('users')
        .update({ paystack_recipient_code: recipientCode })
        .eq('id', order.seller.id);
    }
  }

  if (!recipientCode) {
    await sendWhatsAppText(
      process.env.ADMIN_WHATSAPP_PHONE!,
      `❌ Payout failed for Order #${order.id}: Could not create Paystack recipient for seller ${order.seller.phone}.`,
      order.id
    );
    return;
  }

  const res = await fetch(`${PAYSTACK_BASE}/transfer`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${PAYSTACK_SECRET}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      source: 'balance',
      amount: Math.round(sellerPayout * 100),
      recipient: recipientCode,
      reason: `SafeBuy Escrow Release - Order #${order.id}`,
    }),
  });

  const data = await res.json();
  if (data.status) {
    await sendWhatsAppText(
      order.seller.phone,
      `💰 Payout Sent! ₦${sellerPayout.toLocaleString()} (after 4% escrow fee) has been transferred to your bank account for Order #${order.id}.`,
      order.id
    );
  } else {
    console.error('Paystack Transfer Failed:', data);
    await sendWhatsAppText(
      process.env.ADMIN_WHATSAPP_PHONE!,
      `❌ Paystack Transfer failed for Order #${order.id}: ${data.message}`,
      order.id
    );
  }
}

export async function refundBuyer(orderId: number) {
  const { data: order } = await supabaseAdmin
    .from('orders')
    .select('*, buyer:users!orders_buyer_id_fkey(*)')
    .eq('id', orderId)
    .single();

  if (!order || !order.paystack_reference) return;

  const res = await fetch(`${PAYSTACK_BASE}/refund`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${PAYSTACK_SECRET}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      transaction: order.paystack_reference,
    }),
  });

  const data = await res.json();
  if (data.status) {
    await supabaseAdmin.from('orders').update({ status: 'REFUNDED' }).eq('id', order.id);
    await sendWhatsAppText(
      order.buyer.phone,
      `🔄 Refund Processed! Your full payment of ₦${order.total_amount.toLocaleString()} for Order #${order.id} has been refunded via Paystack.`,
      order.id
    );
  } else {
    console.error('Paystack Refund Error:', data);
    await sendWhatsAppText(
      process.env.ADMIN_WHATSAPP_PHONE!,
      `❌ Auto-Refund failed for Order #${order.id}: ${data.message}`,
      order.id
    );
  }
}
