# SafeBuy AI

SafeBuy helps shoppers find product listings from seller-approved Nigerian vendors and continue the conversation on WhatsApp to confirm availability and order details. The homepage includes an interactive web search; seller registration is available at `/sell`.

## Local setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and add your own Supabase, Meta WhatsApp, Paystack, and admin configuration. Keep service keys server-side; never expose them in `NEXT_PUBLIC_*` variables.
3. Run the app with `npm run dev`, then open `http://localhost:3000`.
4. Run checks with `npm run lint` and `npx tsc --noEmit`.

The buyer search reads the `products` table and related `users` seller records. It expects product fields `id`, `name`, `price`, `location`, `stock`, `seller_id`, and `created_at`; seller records need `id`, `business_name`, and `verified`. Existing WhatsApp and order flows also expect their corresponding `users`, `orders`, `user_sessions`, and `chats` fields. Database schema migrations are not currently included in this repository.

## Webhooks

- Configure Meta WhatsApp webhooks to use `/api/webhooks/whatsapp`. The verification token must match `WHATSAPP_VERIFY_TOKEN`, and incoming request signatures are checked with `WHATSAPP_APP_SECRET`.
- Configure Paystack to send transaction events to `/api/webhooks/paystack`. The handler checks `x-paystack-signature`, verifies successful transactions against Paystack, checks the NGN amount against the order, then conditionally marks an awaiting order as paid. Use Paystack test credentials and test events before enabling a live integration.

## Important product limitation

Seller approval in SafeBuy is an internal listing status; it is not proof of identity or a guarantee of product quality or payment. The app currently does not include database migrations or a complete, independently reviewed escrow/compliance workflow. Do not describe payments as guaranteed escrow or enable automatic payouts until the payment, refund, dispute, and payout lifecycle has been verified end to end.
