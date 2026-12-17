import { NextResponse } from 'next/server';
import { parseBuyerMessage } from '@/lib/aiParser';
import { supabaseAdmin } from '@/lib/supabaseAdmin';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const message = typeof body?.message === 'string' ? body.message.trim() : '';
    const language = body?.language === 'pidgin' ? 'pidgin' : 'english';

    if (!message || message.length > 500) {
      return NextResponse.json(
        { error: 'Enter a search of up to 500 characters.' },
        { status: 400 },
      );
    }

    const parsed = await parseBuyerMessage(message);
    if (parsed.intent === 'GREETING') {
      return NextResponse.json({
        message: language === 'pidgin'
          ? 'How far! Tell me the product wey you want, your budget, or your city—make I check the available listings.'
          : 'Hello! Tell me the product, budget, or city you have in mind and I’ll look through approved listings.',
        products: [],
      });
    }
    if (parsed.intent === 'SELLER_HELP') {
      return NextResponse.json({
        message: language === 'pidgin'
          ? 'You wan sell? Start your seller application and add your first product. Our team go review am.'
          : 'Interested in selling? Start with our seller registration page, then our team can review your profile.',
        products: [],
        sellerUrl: '/sell',
      });
    }

    const keyword = parsed.search_keyword
      .replace(/[%_*]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 80);

    if (parsed.intent !== 'SEARCH' || !keyword) {
      return NextResponse.json({
        message: language === 'pidgin'
          ? 'I fit help you find products. Tell me the product name, and if you like add your budget or location—for example, “iPhone under ₦350k for Lagos”.'
          : 'I can help find products. Try a product name, optionally with a budget or location—for example, “iPhone under ₦350k in Lagos”.',
        products: [],
      });
    }

    let query = supabaseAdmin
      .from('products')
      .select('id, name, price, location, stock, seller:users!products_seller_id_fkey!inner(business_name, verified)')
      .eq('seller.verified', true)
      .gt('stock', 0)
      .ilike('name', `%${keyword}%`)
      .limit(5);

    if (parsed.max_price !== null && Number.isFinite(parsed.max_price) && parsed.max_price > 0) {
      query = query.lte('price', parsed.max_price);
    }
    if (parsed.location) {
      const location = parsed.location.replace(/[%_*]/g, ' ').trim().slice(0, 60);
      if (location) query = query.ilike('location', `%${location}%`);
    }

    const { data, error } = await query;
    if (error) {
      console.error('Buyer search query failed:', error);
      return NextResponse.json(
        { error: 'Product search is temporarily unavailable. Please try again shortly.' },
        { status: 503 },
      );
    }

    const products = (data ?? []).map((product) => {
      const seller = Array.isArray(product.seller) ? product.seller[0] : product.seller;
      return {
        id: product.id,
        name: product.name,
        price: product.price,
        location: product.location,
        stock: product.stock,
        sellerName: seller?.business_name ?? 'Approved seller',
      };
    });

    return NextResponse.json({
      message: products.length
        ? language === 'pidgin'
          ? `Oya, I see ${products.length} listing${products.length === 1 ? '' : 's'} for “${keyword}”. Check the details, then message us on WhatsApp to confirm say e still dey available.`
          : `I found ${products.length} ${products.length === 1 ? 'listing' : 'listings'} for “${keyword}”. Compare the details, then ask on WhatsApp to check availability.`
        : language === 'pidgin'
          ? `I no see any available approved listing for “${keyword}”${parsed.location ? ` for ${parsed.location}` : ''}${parsed.max_price ? ` under ₦${parsed.max_price.toLocaleString()}` : ''}. Try another location or make your search wider.`
          : `I couldn’t find an available approved listing for “${keyword}”${parsed.location ? ` in ${parsed.location}` : ''}${parsed.max_price ? ` under ₦${parsed.max_price.toLocaleString()}` : ''}. Try a broader search or a different location.`,
      products,
    });
  } catch (error) {
    console.error('Buyer search request failed:', error);
    return NextResponse.json(
      { error: 'Product search is temporarily unavailable. Please try again shortly.' },
      { status: 503 },
    );
  }
}
