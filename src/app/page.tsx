'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  BadgeCheck,
  Clock3,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  CreditCard,
  Menu,
  X,
  PackageCheck,
  MessageCircle,
  Search,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import BuyerChat from './buyer-chat';

export default function HomePage() {
  const botNumber = process.env.NEXT_PUBLIC_WHATSAPP_BOT_NUMBER || '2348012345678';
  const whatsappLink = `https://wa.me/${botNumber}?text=${encodeURIComponent('Hi Save, I need help finding and booking a product.')}`;

  const buyerSteps = [
    { icon: MessageCircle, title: 'Say what you need', text: 'Tell Save what you are looking for in everyday language.' },
    { icon: Search, title: 'Review matches', text: 'Compare the item, seller, location, and price in one chat.' },
    { icon: CreditCard, title: 'Confirm and pay', text: 'Review the booking, then pay through the protected order flow.' },
    { icon: PackageCheck, title: 'Confirm delivery', text: 'Only release payment after your order arrives as agreed.' },
  ];

  const features = [
    { icon: Search, title: 'Find what you need', text: 'Tell Save what you need. It searches sellers and shows matches for your budget and location.' },
    { icon: MessageCircle, title: 'Book without chasing', text: 'Save confirms the details with the seller and secures the booking in the chat.' },
    { icon: CreditCard, title: 'Payment held safely', text: 'You pay through Save. The money remains protected until delivery is confirmed.' },
    { icon: PackageCheck, title: 'Confirm delivery', text: 'When the order arrives, confirm it in the chat and release payment to the seller.' },
  ];

  const faqs = [
    { q: 'What is Save?', a: 'Save is an AI assistant that finds what you need, helps coordinate the booking, and holds your payment safely until delivery.' },
    { q: 'How does Save hold my payment?', a: 'When you pay, the money goes to Save and not directly to the seller. It remains protected while the order is prepared and delivered.' },
    { q: 'When does the seller get paid?', a: 'After you confirm in the chat that your order arrived as agreed.' },
    { q: 'What if something goes wrong?', a: 'Open a dispute from the chat. The payment stays held while the problem is reviewed.' },
  ];

  const [activeFeature, setActiveFeature] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#f6f8fb] text-[#0b1b3f]">
      <header className="relative z-40 border-b border-[#e1e7f0] bg-white/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-4 sm:px-8" aria-label="Main navigation">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Save home">
            <img src="/logos/save_app_icon.svg" alt="" className="h-9 w-9 sm:h-10 sm:w-10" />
            <span className="font-heading text-xl font-bold tracking-tight sm:text-2xl">Save</span>
          </Link>

          <div className="hidden items-center rounded-full bg-[#e4eaf3] p-1 sm:flex">
            <Link href="/" aria-current="page" className="rounded-full bg-[#0f2f7a] px-5 py-2.5 text-sm font-bold text-white">Buyers</Link>
            <Link href="/business" className="rounded-full px-5 py-2.5 text-sm font-bold text-[#0f2f7a]">Sellers</Link>
          </div>

          <div className="hidden items-center gap-2 text-sm font-bold sm:flex">
            <a href="#how-it-works" className="hidden px-2 py-2 text-[#0f2f7a] lg:inline">How it works</a>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#0f2f7a] px-4 py-2.5 text-white"><MessageCircle size={17} />Chat on WhatsApp</a>
            <Link href="/chat" className="inline-flex items-center gap-2 rounded-full border border-[#cbd5e5] px-4 py-2 text-[#0f2f7a]"><MessageCircle size={16} />Web chat</Link>
          </div>

          <button type="button" aria-expanded={mobileMenuOpen} aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'} onClick={() => setMobileMenuOpen((open) => !open)} className="flex h-11 w-11 items-center justify-center rounded-full border border-[#cbd5e5] text-[#0f2f7a] sm:hidden">
            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>

          {mobileMenuOpen && (
            <div className="absolute left-5 right-5 top-[72px] z-50 rounded-2xl border border-[#dfe6f1] bg-white p-3 shadow-[0_20px_60px_rgba(15,47,122,.18)] sm:hidden">
              <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
                <Link href="/" onClick={() => setMobileMenuOpen(false)} aria-current="page" className="rounded-xl bg-[#e3f8fa] px-4 py-3 text-sm font-bold text-[#0f2f7a]">Buyers</Link>
                <Link href="/business" onClick={() => setMobileMenuOpen(false)} className="rounded-xl px-4 py-3 text-sm font-bold text-[#0f2f7a]">Sellers</Link>
                <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="rounded-xl px-4 py-3 text-sm font-bold text-[#0f2f7a]">How it works</a>
                <Link href="/chat" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 rounded-xl border border-[#cbd5e5] px-4 py-3 text-sm font-bold text-[#0f2f7a]"><MessageCircle size={17} />Web chat</Link>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-[#0f2f7a] px-4 py-3 text-sm font-bold text-white"><MessageCircle size={17} />Chat on WhatsApp</a>
              </nav>
            </div>
          )}
        </nav>
      </header>

      <section className="mx-auto flex max-w-7xl flex-col items-center px-5 pb-12 pt-10 text-center sm:px-8 sm:pt-20 sm:pb-16 lg:pb-24">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#e3f8fa] px-4 py-2.5 text-sm font-bold text-[#0f2f7a]"><ShieldCheck size={18} className="text-[#1a4fd6]" />Your payment is held until delivery is confirmed</div>
        <h1 className="mt-7 max-w-4xl font-heading text-4xl font-bold leading-[0.98] tracking-tight text-[#0b1b3f] sm:text-6xl lg:text-[76px]">Find it. <span className="text-[#1a4fd6]">Book it.</span><br />Pay safely.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#3b4a6b] sm:text-xl">Tell Save what you need in a chat. It finds the right listing, helps secure the order, and protects your payment until it arrives.</p>
        <div className="mt-8 flex w-full max-w-md flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row">
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex h-14 items-center gap-2 rounded-full bg-[#0f2f7a] px-8 font-bold text-white transition hover:bg-[#1a4fd6]"><MessageCircle size={19} />Chat on WhatsApp</a>
          <Link href="/chat" className="inline-flex h-14 items-center justify-center gap-2 rounded-full border-2 border-[#0f2f7a] px-8 font-bold text-[#0f2f7a] transition hover:bg-white"><MessageCircle size={18} />Use web chat instead</Link>
        </div>

        <div className="mt-12 w-full max-w-5xl rounded-[36px] border border-[#dfe6f1] bg-white p-4 shadow-[0_30px_90px_rgba(15,47,122,.12)] sm:p-6">
          <div className="grid overflow-hidden rounded-[24px] bg-[#e9eef5] lg:grid-cols-[1.05fr_.95fr]">
            <div className="flex min-h-72 flex-col justify-center p-6 text-left sm:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1a4fd6]">Example conversation</p>
              <div className="mt-5 space-y-3">
                <div className="ml-auto max-w-[82%] rounded-2xl rounded-br-md bg-[#1a4fd6] px-4 py-3 text-sm text-white">I need a phone under ₦350k in Lagos.</div>
                <div className="max-w-[88%] rounded-2xl rounded-bl-md bg-white px-4 py-3 text-sm text-[#0b1b3f]">I found approved listings that match your budget. Would you like to review them?</div>
                <div className="max-w-[88%] rounded-2xl border border-[#bfe8ea] bg-[#e3f8fa] px-4 py-3 text-sm font-bold text-[#0f2f7a]">Payment stays protected until you confirm delivery.</div>
              </div>
            </div>
            <div className="flex min-h-72 items-center justify-center bg-[#0f2f7a] p-3 min-[390px]:p-5 sm:p-8">
              <div className="flex h-[440px] w-[220px] max-w-full shrink-0 flex-col overflow-hidden rounded-[38px] border-[8px] border-[#091d45] bg-[#e9eef5] min-[390px]:h-[460px] min-[390px]:w-[230px] sm:h-[520px] sm:w-[260px] lg:h-[580px] lg:w-[300px]">
                <div className="flex items-center gap-2 bg-[#0f2f7a] px-4 py-3 text-sm font-bold text-white"><img src="/logos/save_app_icon.svg" alt="" className="h-7 w-7" />Save</div>
                <div className="flex flex-col gap-3 p-4">
                  <div className="ml-auto max-w-[82%] rounded-2xl rounded-br-md bg-[#1a4fd6] px-3 py-2.5 text-xs text-white">I need a phone under ₦350k.</div>
                  <div className="max-w-[88%] rounded-2xl rounded-bl-md bg-white px-3 py-2.5 text-xs text-[#0b1b3f]">Here is a match that fits your budget.</div>
                  <div className="rounded-2xl bg-white p-3 text-xs text-[#0b1b3f]"><b className="text-sm">iPhone 13 · 256GB</b><p className="mt-1 text-[11px] text-[#3b4a6b]">Approved seller · Lagos</p><p className="mt-2 text-lg font-bold text-[#1a4fd6]">₦320,000</p><Link href="/chat" className="mt-3 flex h-9 items-center justify-center rounded-lg bg-[#0f2f7a] text-xs font-bold text-white">Review in chat</Link></div>
                  <div className="flex items-start gap-2 rounded-xl bg-[#e3f8fa] px-3 py-2 text-[11px] font-bold leading-snug text-[#0f2f7a]"><ShieldCheck size={15} className="shrink-0" />Payment held until you confirm delivery.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex max-w-2xl flex-col gap-4"><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1a4fd6]">One assistant, every step</p><h2 className="font-heading text-4xl font-bold leading-tight tracking-tight lg:text-5xl">Your shopping journey stays in the chat.</h2></div>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-12">
            <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-2">
              {features.map(({ icon: Icon, title, text }, index) => {
                const selected = index === activeFeature;
                return (
                  <button
                    key={title}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveFeature(index)}
                    className={`w-full rounded-3xl border-2 px-6 py-5 text-left transition-colors ${selected ? 'border-[#0f2f7a] bg-white' : 'border-transparent hover:bg-[#eef2f7]'}`}
                  >
                    <span className="flex items-center gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#e3f8fa] text-[#0f2f7a]"><Icon size={18} /></span><span className="font-heading text-[22px] font-medium text-[#0b1b3f]">{title}</span></span>
                    {selected && <span className="mt-3 block pl-13 text-base leading-relaxed text-[#3b4a6b]">{text}</span>}
                  </button>
                );
              })}
            </div>
            <div className="flex flex-[1_1_320px] justify-center">
              <div className="flex h-[440px] w-[220px] max-w-full shrink-0 flex-col overflow-hidden rounded-[38px] border-[8px] border-[#091d45] bg-[#e9eef5] min-[390px]:h-[460px] min-[390px]:w-[230px] sm:h-[520px] sm:w-[260px] lg:h-[580px] lg:w-[300px]">
                <div className="flex items-center gap-2.5 bg-[#0f2f7a] px-[18px] py-3.5 font-medium text-white"><img src="/logos/save_app_icon.svg" alt="" className="h-7 w-7" />Save</div>
                <div className="flex flex-1 flex-col gap-2.5 p-4 text-left">
                  {activeFeature === 0 && <>
                    <div className="ml-auto max-w-[86%] rounded-[18px] rounded-br-md bg-[#1a4fd6] px-3.5 py-2.5 text-sm leading-snug text-white">I need a tailor in Ibadan by next Friday.</div>
                    <div className="max-w-[86%] rounded-[18px] rounded-bl-md bg-white px-3.5 py-2.5 text-sm leading-snug text-[#0b1b3f]">Here is a tailor that fits your date and budget.</div>
                  </>}
                  {activeFeature === 1 && <>
                    <div className="max-w-[86%] rounded-[18px] rounded-bl-md bg-white px-3.5 py-2.5 text-sm leading-snug text-[#0b1b3f]">The tailor can finish by next Friday. Should I book it?</div>
                    <div className="ml-auto max-w-[86%] rounded-[18px] rounded-br-md bg-[#1a4fd6] px-3.5 py-2.5 text-sm leading-snug text-white">Yes, book it.</div>
                    <div className="max-w-[86%] rounded-[18px] rounded-bl-md bg-white px-3.5 py-2.5 text-sm leading-snug text-[#0b1b3f]">Booked. The next step is payment.</div>
                  </>}
                  {activeFeature === 2 && <>
                    <div className="max-w-[86%] rounded-[18px] rounded-bl-md bg-white px-3.5 py-2.5 text-sm leading-snug text-[#0b1b3f]">Pay ₦180,000 to confirm your order.</div>
                    <div className="flex flex-col gap-2 rounded-2xl bg-white p-3.5 text-sm leading-snug text-[#0b1b3f]"><span>Amount</span><b className="text-lg">₦180,000</b><Link href="/chat" className="flex h-11 items-center justify-center rounded-xl bg-[#0f2f7a] text-sm font-medium text-white">Pay safely</Link></div>
                  </>}
                  {activeFeature === 3 && <>
                    <div className="max-w-[86%] rounded-[18px] rounded-bl-md bg-white px-3.5 py-2.5 text-sm leading-snug text-[#0b1b3f]">Your order was delivered. Did you get everything as agreed?</div>
                    <div className="flex flex-col gap-2 rounded-2xl bg-white p-3.5"><Link href="/chat" className="flex h-11 items-center justify-center rounded-xl bg-[#0f2f7a] text-sm font-medium text-white">Yes, release payment</Link><Link href="/chat" className="flex h-11 items-center justify-center rounded-xl border border-[#0f2f7a] bg-white text-sm font-medium text-[#0f2f7a]">Report a problem</Link></div>
                  </>}
                  <div className="mt-auto flex items-start gap-2 rounded-xl bg-[#e3f8fa] px-3 py-2.5 text-[13px] leading-snug text-[#0f2f7a]"><ShieldCheck size={18} className="shrink-0" />Payment held until you confirm delivery.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="safety" className="bg-[#0f2f7a] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end"><div className="max-w-xl"><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2dd4df]">Protected transactions</p><h2 className="mt-4 font-heading text-4xl font-bold leading-tight lg:text-5xl">Your money is held, not handed over.</h2></div><p className="max-w-xl text-lg leading-relaxed text-[#d7e2f7]">The seller is paid only after you confirm the order arrived as agreed. If something goes wrong, the payment stays held while the issue is reviewed.</p></div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">{[['Held until delivery', 'Your payment stays with Save while the seller prepares the order.'],['Released when you confirm', 'The seller is paid only after you approve the delivered item.'],['A clear record', 'Order details, payments, and messages stay connected in one place.']].map(([title, text]) => <article key={title} className="border-t border-[#4a6297] pt-5"><h3 className="font-heading text-xl font-bold">{title}</h3><p className="mt-2 leading-relaxed text-[#d7e2f7]">{text}</p></article>)}</div>
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1a4fd6]">Get started</p><h2 className="mt-3 font-heading text-4xl font-bold tracking-tight lg:text-5xl">Start with one message.</h2><p className="mt-4 text-lg text-[#3b4a6b]">No long forms. Save guides you through each step.</p></div>
        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{buyerSteps.map(({ icon: Icon, title, text }) => <li key={title} className="rounded-[24px] border border-[#dfe6f1] bg-white p-6"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e3f8fa] text-[#0f2f7a]"><Icon size={20} /></span><h3 className="mt-5 font-heading text-xl font-bold">{title}</h3><p className="mt-2 leading-relaxed text-[#3b4a6b]">{text}</p></li>)}</ol>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:pb-24">
        <div className="grid overflow-hidden rounded-[32px] lg:grid-cols-2">
          <div className="bg-[#e4eaf3] p-8 sm:p-12"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1a4fd6]">For buyers</p><h2 className="mt-3 font-heading text-3xl font-bold">Find and confirm with confidence.</h2><ul className="mt-6 space-y-3 text-[#3b4a6b]">{['Pay only for what is delivered','Your money remains protected','Every order has a clear record'].map((item) => <li key={item} className="flex items-center gap-3"><CheckCircle2 size={18} className="text-[#1a4fd6]" />{item}</li>)}</ul></div>
          <div className="bg-[#0f2f7a] p-8 text-white sm:p-12"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2dd4df]">For sellers</p><h2 className="mt-3 font-heading text-3xl font-bold">Get listed and sell with clarity.</h2><div className="mt-6 flex flex-col gap-3"><Link href="/business" className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#2dd4df] px-6 font-bold text-[#0b1b3f]">Explore seller tools <ChevronRight size={17} /></Link><Link href="/sell" className="inline-flex h-12 items-center justify-center rounded-full border border-white/30 font-bold text-white">Start seller onboarding</Link></div></div>
        </div>
      </section>

      <section className="mb-16 bg-[#091d45] py-20 text-white sm:mb-20 lg:mb-24 lg:py-24"><div className="mx-auto flex max-w-7xl flex-col items-center px-5 text-center sm:px-8"><h2 className="max-w-3xl font-heading text-4xl font-bold lg:text-5xl">Your next order is a message away.</h2><p className="mt-4 max-w-xl text-lg text-[#d7e2f7]">No long forms. Just tell Save what you need.</p><div className="mt-8 flex flex-col gap-3 sm:flex-row"><a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex h-14 items-center gap-2 rounded-full bg-[#2dd4df] px-8 font-bold text-[#0b1b3f]"><MessageCircle size={18} />Chat on WhatsApp</a><Link href="/chat" className="inline-flex h-14 items-center gap-2 rounded-full border border-white/30 px-8 font-bold text-white"><MessageCircle size={18} />Use web chat</Link></div></div></section>

      <section id="faq" className="scroll-mt-10 mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-[.65fr_1fr]"><h2 className="font-heading text-4xl font-bold tracking-tight lg:text-5xl">Questions people ask</h2><div className="border-t border-[#c9d3e3]">{faqs.map((faq) => <details key={faq.q} className="group border-b border-[#c9d3e3] py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-lg font-bold text-[#0f2f7a]">{faq.q}<span className="text-2xl group-open:hidden">+</span><span className="hidden text-2xl group-open:inline">−</span></summary><p className="mt-3 max-w-2xl leading-relaxed text-[#3b4a6b]">{faq.a}</p></details>)}</div></div>
      </section>

      <footer className="border-t border-[#243a6e] bg-[#091d45] text-[#d7e2f7]">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-10 px-5 py-10 sm:px-8"><div className="flex max-w-xs flex-col gap-3"><div className="flex items-center gap-2 text-white"><img src="/logos/save_app_icon.svg" alt="" className="h-9 w-9" /><b className="font-heading text-xl">Save</b></div><p>Find it. Book it. Pay safely.</p></div><div className="flex flex-col gap-2 text-sm"><b className="text-white">Product</b><Link href="/chat">For buyers</Link><Link href="/business">For sellers</Link><a href="#safety">Safety</a></div><div className="flex flex-col gap-2 text-sm"><b className="text-white">Company</b><Link href="/admin">Admin</Link><a href={`https://wa.me/${botNumber}`} target="_blank" rel="noopener noreferrer">WhatsApp support</a></div></div>
      </footer>
    </main>
  );
}

/* Legacy implementation retained for reference only.
function LegacyHomePage() {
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
          </div }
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
*/