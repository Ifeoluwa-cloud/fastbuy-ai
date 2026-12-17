import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabaseAdmin';

function normalizePhone(phone: string) {
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('234')) return digits;
  if (digits.startsWith('0')) return `234${digits.slice(1)}`;
  return digits;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const required = ['name', 'businessName', 'phone', 'shopAddress', 'ninBvn', 'bankCode', 'accountNumber', 'productName', 'price', 'location', 'stock'];
    if (required.some((key) => !String(body[key] ?? '').trim())) {
      return NextResponse.json({ error: 'Please complete all required fields.' }, { status: 400 });
    }

    const phone = normalizePhone(String(body.phone));
    const price = Number(body.price);
    const stock = Number(body.stock);
    const accountNumber = String(body.accountNumber).replace(/\D/g, '');

    if (!Number.isFinite(price) || price <= 0 || !Number.isFinite(stock) || stock < 1) {
      return NextResponse.json({ error: 'Price and stock must be valid positive numbers.' }, { status: 400 });
    }
    if (accountNumber.length !== 10) {
      return NextResponse.json({ error: 'Settlement account number must contain 10 digits.' }, { status: 400 });
    }

    const { data: seller, error: sellerError } = await supabaseAdmin
      .from('users')
      .upsert({
        phone,
        name: String(body.name).trim(),
        business_name: String(body.businessName).trim(),
        shop_address: String(body.shopAddress).trim(),
        nin_bvn: String(body.ninBvn).trim(),
        bank_code: String(body.bankCode).trim(),
        account_number: accountNumber,
        role: 'seller',
        verified: false,
      }, { onConflict: 'phone' })
      .select('*')
      .single();

    if (sellerError || !seller) {
      console.error('Seller registration error:', sellerError);
      return NextResponse.json({ error: 'Could not register seller. Please try again.' }, { status: 500 });
    }

    const { error: productError } = await supabaseAdmin.from('products').insert({
      seller_id: seller.id,
      name: String(body.productName).trim(),
      price,
      location: String(body.location).trim(),
      stock,
    });

    if (productError) {
      console.error('Initial product insert error:', productError);
      return NextResponse.json({ error: 'Seller registered, but the initial product could not be added.' }, { status: 500 });
    }

    return NextResponse.json({ success: true, sellerId: seller.id });
  } catch (error) {
    console.error('Seller API fatal error:', error);
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }
}
