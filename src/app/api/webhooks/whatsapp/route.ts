import { createHmac, timingSafeEqual } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabaseAdmin';
import { logChat, sendWhatsAppButtons, sendWhatsAppText } from '@/lib/whatsapp';
import { parseBuyerMessage } from '@/lib/aiParser';
import { initializeEscrowPayment, refundBuyer, releaseSellerFunds } from '@/lib/paystack';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const mode = searchParams.get('hub.mode');
  const token = searchParams.get('hub.verify_token');
  const challenge = searchParams.get('hub.challenge');

  if (mode === 'subscribe' && token === process.env.WHATSAPP_VERIFY_TOKEN) {
    return new Response(challenge, { status: 200 });
  }
  return new Response('Forbidden', { status: 403 });
}

export async function POST(req: NextRequest) {
  const appSecret = process.env.WHATSAPP_APP_SECRET;
  const signature = req.headers.get('x-hub-signature-256');
  if (!appSecret) {
    console.error('WhatsApp webhook rejected: WHATSAPP_APP_SECRET is not configured.');
    return NextResponse.json({ error: 'Webhook configuration error.' }, { status: 503 });
  }

  const rawBody = await req.text();
  const signatureMatch = signature?.match(/^sha256=([a-f\d]{64})$/i);
  if (!signatureMatch) {
    return NextResponse.json({ error: 'Invalid webhook signature.' }, { status: 401 });
  }
  const expectedSignature = createHmac('sha256', appSecret).update(rawBody).digest();
  const receivedSignature = Buffer.from(signatureMatch[1], 'hex');
  if (!timingSafeEqual(expectedSignature, receivedSignature)) {
    return NextResponse.json({ error: 'Invalid webhook signature.' }, { status: 401 });
  }

  try {
    const body = JSON.parse(rawBody);
    const messageObj = body?.entry?.[0]?.changes?.[0]?.value?.messages?.[0];

    if (!messageObj) {
      return NextResponse.json({ status: 'ignored' }, { status: 200 });
    }

    const senderPhone: string = messageObj.from;
    const messageType: string = messageObj.type;
    const textBody: string =
      messageType === 'text'
        ? messageObj.text.body.trim()
        : messageType === 'interactive'
        ? messageObj.interactive.button_reply.id
        : '';

    if (!textBody) {
      return NextResponse.json({ status: 'unsupported_type' }, { status: 200 });
    }

    await logChat(senderPhone, 'inbound', textBody);

    let { data: user } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('phone', senderPhone)
      .single();

    if (!user) {
      const contactName =
        body?.entry?.[0]?.changes?.[0]?.value?.contacts?.[0]?.profile?.name || 'Customer';
      const { data: newUser } = await supabaseAdmin
        .from('users')
        .insert({ phone: senderPhone, name: contactName, role: 'buyer' })
        .select('*')
        .single();
      user = newUser;
    }

    // 1. ADMIN WHATSAPP COMMANDS (RELEASE <id> / REFUND <id>)
    if (senderPhone === process.env.ADMIN_WHATSAPP_PHONE) {
      const adminMatch = textBody.match(/^(RELEASE|REFUND)\s+(\d+)$/i);
      if (adminMatch) {
        const action = adminMatch[1].toUpperCase();
        const orderId = parseInt(adminMatch[2], 10);

        if (action === 'RELEASE') {
          await supabaseAdmin
            .from('orders')
            .update({ status: 'COMPLETED_MANUAL' })
            .eq('id', orderId);
          await releaseSellerFunds(orderId);
          await sendWhatsAppText(senderPhone, `✅ Order #${orderId} manually released.`);
        } else if (action === 'REFUND') {
          await refundBuyer(orderId);
          await sendWhatsAppText(senderPhone, `✅ Refund triggered for Order #${orderId}.`);
        }
        return NextResponse.json({ status: 'admin_handled' }, { status: 200 });
      }
    }

    // 2. SELLER WHATSAPP COMMANDS (ADD PRODUCT & CHECK ORDERS)
    if (user?.role === 'seller' && user?.verified) {
      if (textBody.toUpperCase().startsWith('ADD ')) {
        const parts = textBody
          .slice(4)
          .split('|')
          .map((p) => p.trim());

        if (parts.length < 3 || isNaN(Number(parts[1]))) {
          await sendWhatsAppText(
            senderPhone,
            `⚠️ Format error. To list a product via WhatsApp, reply:\n*ADD Product Name | Price | City*\n\nExample:\n_ADD iPhone 13 128GB | 350000 | Lagos_`
          );
          return NextResponse.json({ status: 'seller_add_format_error' }, { status: 200 });
        }

        const [prodName, priceStr, prodLocation] = parts;
        await supabaseAdmin.from('products').insert({
          seller_id: user.id,
          name: prodName,
          price: Number(priceStr),
          location: prodLocation,
          stock: 5,
        });

        await sendWhatsAppText(
          senderPhone,
          `✅ *Product Listed Live!*\n• Item: ${prodName}\n• Price: ₦${Number(priceStr).toLocaleString()}\n• Location: ${prodLocation}\n\nBuyers can now find and buy it via SafeBuy AI.`
        );
        return NextResponse.json({ status: 'seller_product_added' }, { status: 200 });
      }

      if (textBody.toUpperCase() === 'ORDERS') {
        const { data: activeOrders } = await supabaseAdmin
          .from('orders')
          .select('id, status, total_amount, product:products(name)')
          .eq('seller_id', user.id)
          .in('status', ['PAID_IN_ESCROW', 'DELIVERED_WINDOW_OPEN', 'DISPUTED'])
          .order('created_at', { ascending: false });

        if (!activeOrders || activeOrders.length === 0) {
          await sendWhatsAppText(senderPhone, '📭 You have no active escrow orders right now.');
          return NextResponse.json({ status: 'no_seller_orders' }, { status: 200 });
        }

        const summary = activeOrders
          .map((o) => {
            const product = Array.isArray(o.product) ? o.product[0] : o.product;
            return `• *Order #${o.id}*: ${product?.name ?? 'Unknown product'} — ₦${o.total_amount.toLocaleString()} [${o.status}]`;
          })
          .join('\n');

        await sendWhatsAppText(
          senderPhone,
          `📦 *Your Active Escrow Orders:*\n\n${summary}\n\n_Remember: Reply VERIFY <6-digit-code> upon handoff._`
        );
        return NextResponse.json({ status: 'seller_orders_sent' }, { status: 200 });
      }
    }

    // 3. SELLER/RIDER 6-DIGIT CODE VERIFICATION
    const verifyMatch = textBody.match(/^VERIFY\s+(\d{6})$/i);
    if (verifyMatch) {
      const code = verifyMatch[1];
      const { data: order } = await supabaseAdmin
        .from('orders')
        .select('id, status, seller_id, buyer:users!orders_buyer_id_fkey(phone), product:products(name)')
        .eq('pickup_code', code)
        .eq('status', 'PAID_IN_ESCROW')
        .single();

      if (!order || user?.role !== 'seller' || order.seller_id !== user.id) {
        await sendWhatsAppText(
          senderPhone,
          '❌ INVALID CODE. Do NOT hand over the product! Ask the buyer for their valid 6-digit SafeBuy code.'
        );
        return NextResponse.json({ status: 'invalid_code' }, { status: 200 });
      }

      const buyer = Array.isArray(order.buyer) ? order.buyer[0] : order.buyer;
      const product = Array.isArray(order.product) ? order.product[0] : order.product;
      if (!buyer?.phone || !product?.name) {
        return NextResponse.json({ status: 'order_details_unavailable' }, { status: 500 });
      }

      const now = new Date();
      const autoConfirmAt = new Date(now.getTime() + 30 * 60 * 1000);

      await supabaseAdmin
        .from('orders')
        .update({
          status: 'DELIVERED_WINDOW_OPEN',
          delivered_at: now.toISOString(),
          auto_confirm_at: autoConfirmAt.toISOString(),
        })
        .eq('id', order.id);

      await sendWhatsAppText(
        senderPhone,
        `✅ Code Verified for Order #${order.id}! You may release the item. Funds will settle once the buyer confirms or in 30 minutes.`,
        order.id
      );

      await sendWhatsAppButtons(
        buyer.phone,
        `📦 Your order #${order.id} (${product.name}) has been marked delivered!\n\nInspect your item now. You have 30 minutes to report any issue before escrow funds are released to the seller.`,
        [
          { id: `CONFIRM_${order.id}`, title: 'Confirm Good' },
          { id: `DISPUTE_${order.id}`, title: 'Report Issue' },
        ],
        order.id
      );

      return NextResponse.json({ status: 'code_verified' }, { status: 200 });
    }

    // 4. INTERACTIVE BUTTON REPLIES
    if (messageType === 'interactive') {
      if (textBody.startsWith('CONFIRM_')) {
        const orderId = parseInt(textBody.split('_')[1], 10);
        const { data: order } = await supabaseAdmin
          .from('orders')
          .select('id, status, buyer_id')
          .eq('id', orderId)
          .single();

        if (order && order.status === 'DELIVERED_WINDOW_OPEN' && order.buyer_id === user?.id) {
          const { data: completedOrder } = await supabaseAdmin
            .from('orders')
            .update({ status: 'COMPLETED_MANUAL' })
            .eq('id', orderId)
            .eq('status', 'DELIVERED_WINDOW_OPEN')
            .select('id')
            .maybeSingle();
          if (completedOrder) {
            await releaseSellerFunds(orderId);
            await sendWhatsAppText(
              senderPhone,
              `🎉 Thank you! Order #${orderId} is complete and escrow funds have been released to the seller.`,
              orderId
            );
          }
        }
        return NextResponse.json({ status: 'confirmed' }, { status: 200 });
      }

      if (textBody.startsWith('DISPUTE_')) {
        const orderId = parseInt(textBody.split('_')[1], 10);
        const { data: order } = await supabaseAdmin
          .from('orders')
          .select('id, status, buyer_id, seller:users!orders_seller_id_fkey(phone)')
          .eq('id', orderId)
          .single();

        if (order && order.status === 'DELIVERED_WINDOW_OPEN' && order.buyer_id === user?.id) {
          const refundDeadline = new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString();
          const { data: disputedOrder } = await supabaseAdmin
            .from('orders')
            .update({ status: 'DISPUTED', refund_deadline: refundDeadline })
            .eq('id', orderId)
            .eq('status', 'DELIVERED_WINDOW_OPEN')
            .select('id')
            .maybeSingle();

          if (disputedOrder) {
            await sendWhatsAppText(
              senderPhone,
              `🛑 Escrow Frozen for Order #${orderId}. The seller has 48 hours to replace or resolve the issue, or you will receive an automatic full refund.`,
              orderId
            );

            const seller = Array.isArray(order.seller) ? order.seller[0] : order.seller;
            if (seller?.phone) {
              await sendWhatsAppText(
                seller.phone,
                `⚠️ DISPUTE ALERT on Order #${orderId}! The buyer reported an issue. Payout is frozen. Resolve/replace within 48 hours or Paystack will auto-refund the buyer.`,
                orderId
              );
            }

            await sendWhatsAppText(
              process.env.ADMIN_WHATSAPP_PHONE!,
              `🚨 NEW DISPUTE: Order #${orderId}\nBuyer: ${senderPhone}\nSeller: ${seller?.phone ?? 'Unavailable'}\nReply "REFUND ${orderId}" or "RELEASE ${orderId}" after mediation.`,
              orderId
            );
          }
        }
        return NextResponse.json({ status: 'disputed' }, { status: 200 });
      }

      if (textBody.startsWith('DELIVERY_')) {
        const modeMap: Record<string, { mode: string; fee: number }> = {
          DELIVERY_LAGOS: { mode: 'lagos', fee: 3000 },
          DELIVERY_INTERSTATE: { mode: 'interstate', fee: 7000 },
          DELIVERY_PICKUP: { mode: 'pickup', fee: 0 },
        };

        const chosen = modeMap[textBody];
        const { data: session } = await supabaseAdmin
          .from('user_sessions')
          .select('*')
          .eq('phone', senderPhone)
          .single();

        const selectedProduct = session?.context_json?.selectedProduct;
        if (!chosen || !selectedProduct) {
          await sendWhatsAppText(senderPhone, 'Session expired. Tell me what product you want to buy!');
          return NextResponse.json({ status: 'session_expired' }, { status: 200 });
        }

        const totalAmount = selectedProduct.price + chosen.fee;
        const reference = `SB_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
        const { data: newOrder, error } = await supabaseAdmin
          .from('orders')
          .insert({
            buyer_id: user.id,
            seller_id: selectedProduct.seller_id,
            product_id: selectedProduct.id,
            final_price: selectedProduct.price,
            logistics_fee: chosen.fee,
            total_amount: totalAmount,
            delivery_mode: chosen.mode,
            status: 'AWAITING_PAYMENT',
            paystack_reference: reference,
          })
          .select('*')
          .single();

        if (error || !newOrder) {
          console.error('Order Insert Error:', error);
          await sendWhatsAppText(senderPhone, 'Sorry, could not create order. Please try again.');
          return NextResponse.json({ status: 'order_error' }, { status: 200 });
        }

        const paymentUrl = await initializeEscrowPayment(
          senderPhone,
          totalAmount,
          reference,
          newOrder.id
        );
        await supabaseAdmin
          .from('user_sessions')
          .upsert({ phone: senderPhone, step: 'IDLE', context_json: {} });

        if (!paymentUrl) {
          await sendWhatsAppText(senderPhone, 'Payment gateway error. Please try again shortly.');
          return NextResponse.json({ status: 'paystack_error' }, { status: 200 });
        }

        await sendWhatsAppText(
          senderPhone,
          `🔒 *SafeBuy Escrow Summary (Order #${newOrder.id})*\n\n` +
            `• Item: ${selectedProduct.name}\n` +
            `• Item Price: ₦${selectedProduct.price.toLocaleString()}\n` +
            `• Delivery Fee: ₦${chosen.fee.toLocaleString()}\n` +
            `• *Total Escrow: ₦${totalAmount.toLocaleString()}*\n\n` +
            `Pay safely via Bank Transfer, Card, or USSD here:\n${paymentUrl}\n\n` +
            '_Your money stays locked in escrow until you inspect your item and share your 6-digit code._',
          newOrder.id
        );
        return NextResponse.json({ status: 'payment_link_sent' }, { status: 200 });
      }
    }

    // 5. PRODUCT NUMBER SELECTION (1, 2, or 3)
    const { data: session } = await supabaseAdmin
      .from('user_sessions')
      .select('*')
      .eq('phone', senderPhone)
      .single();

    if (session?.step === 'AWAITING_SELECTION' && ['1', '2', '3'].includes(textBody)) {
      const index = parseInt(textBody, 10) - 1;
      const products = session.context_json?.products ?? [];
      const picked = products[index];

      if (picked) {
        await supabaseAdmin.from('user_sessions').upsert({
          phone: senderPhone,
          step: 'AWAITING_DELIVERY',
          context_json: { selectedProduct: picked },
        });
        await sendWhatsAppButtons(
          senderPhone,
          `Great choice! *${picked.name}* — ₦${picked.price.toLocaleString()}\n\nHow would you like to receive your order?`,
          [
            { id: 'DELIVERY_LAGOS', title: 'Lagos (+₦3,000)' },
            { id: 'DELIVERY_INTERSTATE', title: 'Inter-state (+₦7k)' },
            { id: 'DELIVERY_PICKUP', title: 'Self-Pickup (₦0)' },
          ]
        );
        return NextResponse.json({ status: 'awaiting_delivery' }, { status: 200 });
      }
    }

    // 6. AI INTENT PARSING & PRODUCT SEARCH
    const parsed = await parseBuyerMessage(textBody);
    if (parsed.intent === 'GREETING') {
      await sendWhatsAppText(
        senderPhone,
        `👋 Welcome to *SafeBuy AI*! Shop safely from verified Nigerian sellers with 100% escrow protection.\n\nWhat do you want to buy today? (e.g., _"iPhone 13 under 360k in Lagos"_ or _"Samsung S22"_)`
      );
      return NextResponse.json({ status: 'greeted' }, { status: 200 });
    }

    if (parsed.intent === 'SELLER_HELP') {
      const baseUrl = req.nextUrl.origin;
      await sendWhatsAppText(
        senderPhone,
        `🏪 *Want to sell safely with Escrow?*\n\n1. Complete quick verification here:\n${baseUrl}/sell\n\n2. Once verified, you can list products anytime right here on WhatsApp by typing:\n*ADD Product Name | Price | City*`
      );
      return NextResponse.json({ status: 'seller_help_sent' }, { status: 200 });
    }

    if (parsed.intent === 'SEARCH' && parsed.search_keyword) {
      let query = supabaseAdmin
        .from('products')
        .select('*, seller:users!products_seller_id_fkey!inner(business_name, verified)')
        .eq('seller.verified', true)
        .gt('stock', 0)
        .ilike('name', `%${parsed.search_keyword}%`)
        .limit(3);

      if (parsed.max_price) {
        query = query.lte('price', parsed.max_price);
      }
      if (parsed.location) {
        query = query.ilike('location', `%${parsed.location}%`);
      }

      const { data: matches } = await query;
      if (!matches || matches.length === 0) {
        await sendWhatsAppText(
          senderPhone,
          `😔 No verified sellers currently have *"${parsed.search_keyword}"* matching your request. Try a broader search (e.g., _"iPhone"_ or _"Samsung"_)`
        );
        return NextResponse.json({ status: 'no_matches' }, { status: 200 });
      }

      await supabaseAdmin.from('user_sessions').upsert({
        phone: senderPhone,
        step: 'AWAITING_SELECTION',
        context_json: { products: matches },
      });

      const listText = matches
        .map(
          (p, i) =>
            `*${i + 1}. ${p.name}*\n   💰 ₦${p.price.toLocaleString()} | 📍 ${p.location}\n   🏪 Verified Seller: ${p.seller.business_name}`
        )
        .join('\n\n');

      await sendWhatsAppText(
        senderPhone,
        `🔍 Here are verified options for *"${parsed.search_keyword}"*:\n\n${listText}\n\n👉 Reply with *1*, *2*, or *3* to buy safely with Escrow.`
      );
      return NextResponse.json({ status: 'results_sent' }, { status: 200 });
    }

    await sendWhatsAppText(
      senderPhone,
      `I help you buy products safely on WhatsApp using Escrow protection. Tell me the product you're looking for (e.g., _"MacBook Pro"_ or _"iPhone 13"_)`
    );
    return NextResponse.json({ status: 'fallback' }, { status: 200 });
  } catch (error) {
    console.error('WhatsApp Webhook Fatal Error:', error);
    return NextResponse.json({ status: 'error_handled' }, { status: 200 });
  }
}