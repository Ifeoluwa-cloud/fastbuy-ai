'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Boxes,
  Building2,
  CheckCircle2,
  ChevronRight,
  Menu,
  MessageCircle,
  PackageCheck,
  Search,
  Store,
  X,
} from 'lucide-react';

export default function BusinessPage() {
  const botNumber = process.env.NEXT_PUBLIC_WHATSAPP_BOT_NUMBER || '2348012345678';
  const sellerWhatsApp = `https://wa.me/${botNumber}?text=${encodeURIComponent('Hi Save, I want to learn how to sell on Save.')}`;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const tools = [
    { icon: Store, title: 'Seller profile', text: 'Present your business clearly and build trust with shoppers.' },
    { icon: Boxes, title: 'Product listings', text: 'Add prices, stock, brands, models, and the location you serve.' },
    { icon: Search, title: 'Buyer discovery', text: 'Help shoppers find your products through natural-language search.' },
    { icon: MessageCircle, title: 'Chat and handoff', text: 'Guide buyers through WhatsApp or web chat and confirm delivery.' },
  ];

  const steps = [
    { icon: Building2, title: 'Create your profile', text: 'Share your business details, contact information, and settlement account.' },
    { icon: BadgeCheck, title: 'Submit for review', text: 'Save reviews your application and first listing before activation.' },
    { icon: PackageCheck, title: 'Start serving buyers', text: 'Approved products become searchable in the Save shopping assistant.' },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#f6f8fb] text-[#0b1b3f]">
      <header className="relative z-40 border-b border-[#e1e7f0] bg-white/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-4 sm:px-8" aria-label="Business navigation">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Save home">
            <img src="/logos/save_app_icon.svg" alt="" className="h-9 w-9 sm:h-10 sm:w-10" />
            <span className="font-heading text-xl font-bold tracking-tight sm:text-2xl">Save</span>
          </Link>

          <div className="hidden items-center rounded-full bg-[#e4eaf3] p-1 sm:flex">
            <Link href="/" className="rounded-full px-5 py-2.5 text-sm font-bold text-[#0f2f7a]">Buyers</Link>
            <Link href="/business" aria-current="page" className="rounded-full bg-[#0f2f7a] px-5 py-2.5 text-sm font-bold text-white">Sellers</Link>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <a href={sellerWhatsApp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#cbd5e5] px-4 py-2.5 text-sm font-bold text-[#0f2f7a]"><MessageCircle size={16} />Ask on WhatsApp</a>
            <Link href="/sell" className="inline-flex items-center gap-2 rounded-full bg-[#0f2f7a] px-5 py-3 text-sm font-bold text-white"><Store size={16} />Get started</Link>
          </div>

          <button type="button" aria-expanded={mobileMenuOpen} aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'} onClick={() => setMobileMenuOpen((open) => !open)} className="flex h-11 w-11 items-center justify-center rounded-full border border-[#cbd5e5] text-[#0f2f7a] sm:hidden">
            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>

          {mobileMenuOpen && (
            <div className="absolute left-5 right-5 top-[72px] z-50 rounded-2xl border border-[#dfe6f1] bg-white p-3 shadow-[0_20px_60px_rgba(15,47,122,.18)] sm:hidden">
              <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
                <Link href="/" onClick={() => setMobileMenuOpen(false)} className="rounded-xl px-4 py-3 text-sm font-bold text-[#0f2f7a]">Buyers</Link>
                <Link href="/business" onClick={() => setMobileMenuOpen(false)} aria-current="page" className="rounded-xl bg-[#e3f8fa] px-4 py-3 text-sm font-bold text-[#0f2f7a]">Sellers</Link>
                <Link href="/sell" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 rounded-xl border border-[#cbd5e5] px-4 py-3 text-sm font-bold text-[#0f2f7a]"><Store size={17} />Get started</Link>
                <a href={sellerWhatsApp} target="_blank" rel="noopener noreferrer" className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-[#0f2f7a] px-4 py-3 text-sm font-bold text-white"><MessageCircle size={17} />Ask on WhatsApp</a>
              </nav>
            </div>
          )}
        </nav>
      </header>

      <section className="mx-auto flex max-w-7xl flex-col items-center px-5 pb-16 pt-16 text-center sm:px-8 sm:pt-20 lg:pb-24 lg:pt-24">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#e3f8fa] px-4 py-2.5 text-sm font-bold text-[#0f2f7a]"><Store size={17} />For sellers and small businesses</div>
        <h1 className="mt-7 max-w-4xl font-heading text-4xl font-bold leading-[0.98] tracking-tight sm:text-6xl lg:text-[76px]">Sell with a smarter conversation.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#3b4a6b]">Create your Save seller profile, list your products, and help shoppers find the right match—with protected payments and clear delivery steps.</p>
        <div className="mt-8 flex w-full max-w-md flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row">
          <Link href="/sell" className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-[#0f2f7a] px-8 font-bold text-white transition hover:bg-[#1a4fd6]">Start seller onboarding <ArrowRight size={18} /></Link>
          <a href={sellerWhatsApp} target="_blank" rel="noopener noreferrer" className="inline-flex h-14 items-center justify-center gap-2 rounded-full border-2 border-[#0f2f7a] px-8 font-bold text-[#0f2f7a]"><MessageCircle size={18} />Ask on WhatsApp</a>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-20 sm:px-8 lg:pb-24">
        <div className="mx-auto w-full max-w-3xl rounded-[28px] border border-[#dfe6f1] bg-white p-2 shadow-[0_30px_90px_rgba(15,47,122,.12)] min-[390px]:rounded-[36px] min-[390px]:p-4 sm:p-6">
          <div className="rounded-[24px] bg-[#0f2f7a] p-5 text-white sm:p-7">
            <div className="flex items-center gap-3 border-b border-white/15 pb-5">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#0f2f7a]"><Store size={22} /></span>
              <div><p className="font-heading text-lg font-bold">Your Save store</p><p className="mt-1 text-xs text-[#d7e2f7]">Application in progress</p></div>
              <span className="ml-auto rounded-full bg-[#2dd4df] px-3 py-1.5 text-[10px] font-bold text-[#0b1b3f]">REVIEW</span>
            </div>
            <div className="mt-5 space-y-3">
              {steps.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex items-center gap-3 rounded-2xl bg-white p-4 text-[#0b1b3f]">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e3f8fa] text-[#0f2f7a]"><Icon size={18} /></span>
                  <div><p className="font-bold">{title}</p><p className="mt-1 text-xs text-[#3b4a6b]">{text}</p></div>
                </div>
              ))}
            </div>
            <Link href="/sell" className="mt-5 flex h-12 items-center justify-center gap-2 rounded-xl bg-[#2dd4df] text-sm font-bold text-[#0b1b3f]">Continue application <ChevronRight size={17} /></Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1a4fd6]">Seller tools</p><h2 className="mt-3 font-heading text-4xl font-bold tracking-tight lg:text-5xl">Everything you need to get listed.</h2></div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tools.map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-[24px] border border-[#dfe6f1] bg-[#f8fafc] p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e3f8fa] text-[#0f2f7a]"><Icon size={20} /></span>
                <h3 className="mt-5 font-heading text-xl font-bold">{title}</h3>
                <p className="mt-2 leading-relaxed text-[#3b4a6b]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0f2f7a] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2dd4df]">How it works</p><h2 className="mt-3 font-heading text-4xl font-bold tracking-tight lg:text-5xl">Get ready for your first buyer.</h2></div>
          <ol className="mt-12 grid gap-5 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, text }) => (
              <li key={title} className="border-t border-white/20 pt-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-[#2dd4df]"><Icon size={20} /></span>
                <h3 className="mt-5 font-heading text-xl font-bold">{title}</h3>
                <p className="mt-2 leading-relaxed text-[#d7e2f7]">{text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-[28px] bg-[#1a4fd6] p-7 sm:flex-row sm:items-center">
            <div><h3 className="font-heading text-2xl font-bold">Ready to apply?</h3><p className="mt-2 text-[#d7e2f7]">Start with your business details and first product.</p></div>
            <Link href="/sell" className="inline-flex h-12 items-center gap-2 rounded-full bg-[#2dd4df] px-6 font-bold text-[#0b1b3f]">Start seller onboarding <ArrowRight size={17} /></Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#243a6e] bg-[#091d45] px-5 py-8 text-[#d7e2f7] sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5">
          <div className="flex items-center gap-2"><img src="/logos/save_app_icon.svg" alt="" className="h-9 w-9" /><b className="font-heading text-xl text-white">Save</b></div>
          <div className="flex gap-5 text-sm"><Link href="/">For buyers</Link><Link href="/sell">Seller application</Link><a href={sellerWhatsApp} target="_blank" rel="noopener noreferrer">WhatsApp support</a></div>
        </div>
      </footer>
    </main>
  );
}