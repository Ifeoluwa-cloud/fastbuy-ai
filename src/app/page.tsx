import Link from 'next/link';
import {
  ArrowDown,
  ArrowUpRight,
  BadgeCheck,
  Clock3,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  CreditCard,
  PackageCheck,
  MessageCircle,
  Search,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import BuyerChat from './buyer-chat';

export default function HomePage() {
  const botNumber = process.env.NEXT_PUBLIC_WHATSAPP_BOT_NUMBER || '2348012345678';
  const buyerWaLink = `https://wa.me/${botNumber}?text=${encodeURIComponent(
    'Hi SafeBuy, I am looking for a product and would like help finding a listing.'
  )}`;
  const sellerWaLink = `https://wa.me/${botNumber}?text=${encodeURIComponent(
    'I want to sell on SafeBuy AI'
  )}`;

  const features = [
    { icon: Search, title: 'Find the right product', text: 'Describe what you need in everyday language. Add a budget or location to narrow down listings.' },
    { icon: MessageCircle, title: 'Chat your way', text: 'Start on the web or continue the conversation with SafeBuy on WhatsApp.' },
    { icon: BadgeCheck, title: 'See seller details', text: 'Review seller and listing information before you decide what to buy.' },
    { icon: CreditCard, title: 'Understand payment steps', text: 'Get clear order and payment instructions before moving forward.' },
    { icon: Truck, title: 'Keep up with your order', text: 'Know what to expect next, from confirming the order through delivery.' },
    { icon: ShieldCheck, title: 'Confirm before completion', text: 'Review your item at handoff and follow the order’s confirmation steps.' },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#06090E] text-slate-100">
      <div className="pointer-events-none absolute left-1/2 -top-80 h-136 w-4xl -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[150px]" />

      <header className="relative z-20 border-b border-white/8">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link href="/" className="flex shrink-0 items-center gap-2.5 text-xl font-extrabold tracking-tight" aria-label="SafeBuy AI home">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-emerald-300 to-teal-600 text-slate-950 shadow-lg shadow-emerald-500/20"><ShieldCheck className="h-5 w-5 stroke-[2.5]" /></span>
            <span>SafeBuy <span className="text-emerald-400">AI</span></span>
          </Link>

          <div aria-label="Choose your SafeBuy experience" className="hidden items-center rounded-full border border-white/10 bg-white/4 p-1 sm:flex">
            <Link aria-current="page" className="rounded-full bg-emerald-400 px-4 py-2 text-sm font-bold text-slate-950" href="/">Personal</Link>
            <Link className="rounded-full px-4 py-2 text-sm font-semibold text-slate-300 transition hover:text-white" href="/business">Business</Link>
          </div>

          <div className="flex items-center gap-3 text-sm font-medium">
            <a className="hidden text-slate-300 transition hover:text-emerald-400 lg:inline" href="#how-it-works">How it works</a>
            <a className="hidden text-slate-300 transition hover:text-emerald-400 lg:inline" href="#features">Features</a>
            <a className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-4 py-2.5 font-bold text-slate-950 shadow-md shadow-emerald-500/15 transition hover:bg-emerald-300" href={buyerWaLink} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-4 w-4" /><span className="hidden sm:inline">Chat on WhatsApp</span><span className="sm:hidden">WhatsApp</span>
            </a>
          </div>
        </nav>
        <div className="mx-auto max-w-7xl px-5 pb-3 sm:hidden sm:px-8">
          <div aria-label="Choose your SafeBuy experience" className="flex w-fit items-center rounded-full border border-white/10 bg-white/4 p-1">
            <Link aria-current="page" className="rounded-full bg-emerald-400 px-4 py-1.5 text-xs font-bold text-slate-950" href="/">Personal</Link>
            <Link className="rounded-full px-4 py-1.5 text-xs font-semibold text-slate-300" href="/business">Business</Link>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:pb-28">
        <section className="grid items-center gap-10 pb-16 pt-12 sm:pt-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:pb-20 lg:pt-20">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> A smarter way to shop in Nigeria
            </div>
            <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
              One Chat for <span className="block bg-linear-to-r from-emerald-300 via-emerald-400 to-teal-300 bg-clip-text text-transparent">Everyday Shopping</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Find products, make payment, track your order, and keep funds protected until delivery is confirmed—all inside WhatsApp with an AI that makes your shopping seamless.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-3.5 font-extrabold text-slate-950 transition hover:bg-emerald-300" href="#shop">
                <Search size={17} /> Start shopping <ArrowDown size={16} />
              </a>
              <a className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/4 px-5 py-3.5 font-bold text-white transition hover:bg-white/8" href={buyerWaLink} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={17} className="text-emerald-300" /> Continue on WhatsApp <ArrowUpRight size={16} className="text-slate-400" />
              </a>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-400">
              <span className="inline-flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-400" /> Start on web or WhatsApp</span>
              <span className="inline-flex items-center gap-2"><ShieldCheck size={16} className="text-emerald-400" /> Review details before you pay</span>
            </div>
          </div>

          <div id="shop" className="scroll-mt-8">
            <BuyerChat botNumber={botNumber} />
            <p className="mt-3 flex items-start gap-2 px-1 text-xs leading-relaxed text-slate-500"><CircleHelp className="mt-0.5 h-4 w-4 shrink-0" /> Search and compare listings here. Confirm item, delivery, and payment details in the SafeBuy order flow before paying.</p>
          </div>
        </section>

        <section id="features" className="scroll-mt-10 border-t border-white/7 py-16 lg:py-20">
          <div className="mb-9 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-400">SHOPPING, SIMPLIFIED</p>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Your shopping assistant in every chat</h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-400">From your first product search to the delivery handoff, get clearer next steps without jumping between conversations.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, text }) => (
              <article key={title} className="group rounded-2xl border border-white/9 bg-white/2.5 p-5 transition hover:border-emerald-400/25 hover:bg-emerald-400/4 sm:p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/15 bg-emerald-400/10 text-emerald-300"><Icon size={20} /></span>
                <h3 className="mt-5 text-base font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="scroll-mt-10 border-t border-white/7 py-16 lg:py-20">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-400">GET STARTED</p>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">From “I need this” to delivered</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">Start with the channel you prefer. No long forms to begin browsing.</p>
          </div>
          <ol className="grid gap-4 md:grid-cols-4">
            {[
              { number: '01', icon: MessageCircle, title: 'Start a chat', text: 'Use the web assistant or message SafeBuy on WhatsApp.' },
              { number: '02', icon: Search, title: 'Find your match', text: 'Share the item, budget, or location you have in mind.' },
              { number: '03', icon: CreditCard, title: 'Review the order', text: 'Confirm the product, seller, total, and payment instructions.' },
              { number: '04', icon: PackageCheck, title: 'Confirm delivery', text: 'Check your item at handoff and follow the order confirmation steps.' },
            ].map(({ number, icon: Icon, title, text }) => (
              <li key={number} className="relative rounded-2xl border border-white/9 bg-white/2.5 p-5 sm:p-6">
                <div className="flex items-center justify-between"><span className="text-xs font-extrabold tracking-[0.16em] text-emerald-400">{number}</span><Icon className="h-5 w-5 text-slate-500" /></div>
                <h3 className="mt-5 font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-amber-300/15 bg-amber-300/4.5 p-5 sm:flex-row sm:items-center">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-300/10 text-amber-200"><Clock3 size={19} /></span>
            <div>
              <h3 className="font-bold text-amber-100">Take a moment before confirming</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-300">Check the item and order details at delivery. Only confirm or share a handoff code when the item and the instructions match your order.</p>
            </div>
          </div>
        </section>

        <section className="overflow-hidden rounded-3xl border border-emerald-300/15 bg-linear-to-br from-emerald-500/10 via-teal-500/6 to-transparent p-6 sm:p-9 lg:flex lg:items-center lg:justify-between lg:p-10">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-300">SELL WITH SAFEBUY</p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">Have products to sell?</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">Set up your business profile, submit your first listing for review, and connect with shoppers looking for what you sell.</p>
          </div>
          <Link className="mt-6 inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/5 px-5 py-3 font-bold transition hover:bg-white/10 lg:mt-0" href="/business">Explore the business experience <ChevronRight size={17} className="text-emerald-300" /></Link>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/5 px-6 py-8 text-center text-sm text-slate-500">
        <span>© 2026 SafeBuy AI Nigeria. Shop with more confidence.</span>
        <div className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-2">
          <Link href="/business" className="transition hover:text-emerald-400">Business onboarding</Link>
          <a href={sellerWaLink} target="_blank" rel="noopener noreferrer" className="transition hover:text-emerald-400">Seller support on WhatsApp</a>
          <Link href="/admin" className="transition hover:text-emerald-400">Admin login</Link>
        </div>
      </footer>
    </div>
  );
}