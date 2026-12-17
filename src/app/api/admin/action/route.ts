import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabaseAdmin';
import { createTransferRecipient, refundBuyer, releaseSellerFunds } from '@/lib/paystack';
import { sendWhatsAppText } from '@/lib/whatsapp';

export async function GET(req: NextRequest) {
  const password = req.headers.get('x-admin-password');
  if (password !== process.env.ADMIN_DASHBOARD_PASSWORD) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const [{ data: orders }, { data: sellers }] = await Promise.all([
    supabaseAdmin
      .from('orders')
      .select(
        '*, buyer:users!orders_buyer_id_fkey(name, phone), seller:users!orders_seller_id_fkey(business_name, phone), product:products(name)'
      )
      .order('created_at', { ascending: false }),
    supabaseAdmin
      .from('users')
      .select('*')
      .eq('role', 'seller')
      .order('created_at', { ascending: false }),
  ]);

  return NextResponse.json({ orders: orders ?? [], sellers: sellers ?? [] });
}

export async function POST(req: NextRequest) {
  const password = req.headers.get('x-admin-password');
  if (password !== process.env.ADMIN_DASHBOARD_PASSWORD) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { action, targetId } = await req.json();

  if (action === 'VERIFY_SELLER') {
    const { data: seller } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('id', targetId)
      .single();

    if (seller) {
      const recipientCode = await createTransferRecipient(
        seller.name,
        seller.account_number,
        seller.bank_code
      );
      await supabaseAdmin
        .from('users')
        .update({ verified: true, paystack_recipient_code: recipientCode })
        .eq('id', targetId);

      await sendWhatsAppText(
        seller.phone,
        `🎉 Congratulations *${seller.business_name}*! Your SafeBuy AI seller account is now *VERIFIED*.\n\nBuyers can now purchase your items safely with Escrow.\n\n💡 *WhatsApp Seller Commands:*\n• List new item: *ADD Product Name | Price | City*\n• View active orders: *ORDERS*\n• Complete delivery: *VERIFY <6-digit-code>*`
      );
    }
    return NextResponse.json({ success: true });
  }

  if (action === 'RELEASE_ORDER') {
    await supabaseAdmin
      .from('orders')
      .update({ status: 'COMPLETED_MANUAL' })
      .eq('id', targetId);
    await releaseSellerFunds(targetId);
    return NextResponse.json({ success: true });
  }

  if (action === 'REFUND_ORDER') {
    await refundBuyer(targetId);
    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
}
