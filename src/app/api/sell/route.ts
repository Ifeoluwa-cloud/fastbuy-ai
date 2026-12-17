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
    const required = ['name', 'businessName', 'phone', 'shopAddress', 'ninBvn', 'bankCode', 'accountNumber'];
    if (required.some((key) => !String(body[key] ?? '').trim())) {
      return NextResponse.json({ error: 'Please complete all required fields.' }, { status: 400 });
    }

    const submittedProducts = Array.isArray(body.products)
      ? body.products
      : [{ productName: body.productName, price: body.price, location: body.location, stock: body.stock }];

    if (submittedProducts.length < 1) {
      return NextResponse.json({ error: 'Add at least one product.' }, { status: 400 });
    }

    const phone = normalizePhone(String(body.phone));
    const accountNumber = String(body.accountNumber).replace(/\D/g, '');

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

    const productInserts = submittedProducts.map((product: Record<string, unknown>) => {
      const name = String(product.productName ?? '').trim();
      const price = Number(product.price);
      const stock = Number(product.stock);
      const location = String(product.location ?? 'Lagos').trim();

      if (!name || !location || !Number.isFinite(price) || price <= 0 || !Number.isFinite(stock) || stock < 1) {
        throw new Error('Each product needs a name, valid price, valid stock, and location.');
      }

      return { seller_id: seller.id, name, price, location, stock };
    });

    const { error: productError } = await supabaseAdmin.from('products').insert(productInserts);

    if (productError) {
      console.error('Product insert error:', productError);
      return NextResponse.json({ error: 'Seller registered, but products could not be added.' }, { status: 500 });
    }

    return NextResponse.json({ success: true, sellerId: seller.id });
  } catch (error) {
    console.error('Seller API fatal error:', error);
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }
}
