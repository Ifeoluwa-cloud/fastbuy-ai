import { createHmac, timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabaseAdmin';
import { sendWhatsAppText } from '@/lib/whatsapp';

function isValidPaystackSignature(payload: string, signature: string, secret: string) {
  const expected = createHmac('sha512', secret).update(payload).digest();
  const received = Buffer.from(signature, 'hex');
  return received.length === expected.length && timingSafeEqual(received, expected);
}

export async function POST(request: Request) {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  const signature = request.headers.get('x-paystack-signature');
  if (!secret || !signature || !/^[a-f\d]{128}$/i.test(signature)) {
    return NextResponse.json({ error: 'Invalid webhook signature.' }, { status: 401 });
  }

  const contentLength = Number(request.headers.get('content-length') ?? 0);
  if (contentLength > 1_000_000) {
    return NextResponse.json({ error: 'Payload too large.' }, { status: 413 });
  }

  const rawBody = await request.text();
  if (!isValidPaystackSignature(rawBody, signature, secret)) {
    return NextResponse.json({ error: 'Invalid webhook signature.' }, { status: 401 });
  }

  try {
    const event = JSON.parse(rawBody);
    if (event?.event !== 'charge.success') {
      return NextResponse.json({ status: 'ignored' });
    }

    const reference = typeof event?.data?.reference === 'string' ? event.data.reference : '';
    if (!reference || reference.length > 100) {
      return NextResponse.json({ status: 'invalid_reference' }, { status: 400 });
    }

    const { data: order, error: orderError } = await supabaseAdmin
      .from('orders')
      .select('id, total_amount, status, buyer:users!orders_buyer_id_fkey(phone)')
      .eq('paystack_reference', reference)
      .maybeSingle();

    if (orderError) {
      console.error('Paystack webhook order lookup failed:', orderError);
      return NextResponse.json({ error: 'Could not reconcile order.' }, { status: 500 });
    }
    if (!order) return NextResponse.json({ status: 'unknown_reference' });
    if (order.status === 'PAID_IN_ESCROW') return NextResponse.json({ status: 'already_processed' });
    if (order.status !== 'AWAITING_PAYMENT') return NextResponse.json({ status: 'order_not_payable' });

    const verificationResponse = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      { headers: { Authorization: `Bearer ${secret}` }, cache: 'no-store' },
    );
    if (!verificationResponse.ok) {
      console.error('Paystack transaction verification request failed:', verificationResponse.status);
      return NextResponse.json({ error: 'Could not verify payment.' }, { status: 502 });
    }

    const verification = await verificationResponse.json();
    const transaction = verification?.data;
    const expectedAmountKobo = Math.round(Number(order.total_amount) * 100);
    if (
      verification?.status !== true ||
      transaction?.status !== 'success' ||
      transaction?.reference !== reference ||
      transaction?.currency !== 'NGN' ||
      !Number.isSafeInteger(expectedAmountKobo) ||
      transaction?.amount !== expectedAmountKobo
    ) {
      return NextResponse.json({ status: 'payment_not_verified' });
    }

    const { data: updatedOrder, error: updateError } = await supabaseAdmin
      .from('orders')
      .update({ status: 'PAID_IN_ESCROW' })
      .eq('id', order.id)
      .eq('status', 'AWAITING_PAYMENT')
      .select('id')
      .maybeSingle();

    if (updateError) {
      console.error('Paystack webhook order update failed:', updateError);
      return NextResponse.json({ error: 'Could not update order payment status.' }, { status: 500 });
    }
    if (!updatedOrder) return NextResponse.json({ status: 'already_processed' });

    const buyer = Array.isArray(order.buyer) ? order.buyer[0] : order.buyer;
    if (buyer?.phone) {
      await sendWhatsAppText(
        buyer.phone,
        `✅ Payment received for SafeBuy order #${order.id}. Keep your order conversation here and follow the delivery instructions before sharing any confirmation code.`,
        order.id,
      );
    }

    return NextResponse.json({ status: 'payment_confirmed' });
  } catch (error) {
    console.error('Paystack webhook processing failed:', error);
    return NextResponse.json({ error: 'Webhook processing failed.' }, { status: 500 });
  }
}
