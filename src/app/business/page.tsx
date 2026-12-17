import Link from 'next/link';
import {
  ArrowRight,
  BadgeCheck,
  Boxes,
  CheckCircle2,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Store,
} from 'lucide-react';

export default function BusinessPage() {
  const botNumber = process.env.NEXT_PUBLIC_WHATSAPP_BOT_NUMBER || '2348012345678';
  const sellerWaLink = `https://wa.me/${botNumber}?text=${encodeURIComponent('Hi SafeBuy, I want to learn how to sell on SafeBuy.')}`;

  const features = [
    { icon: Store, title: 'Create your seller profile', text: 'Share your business details and contact information so the SafeBuy team can review your application.' },
    { icon: Boxes, title: 'List your products', text: 'Add product names, prices, stock, and locations so shoppers can discover your listings.' },
    { icon: MessageCircle, title: 'Meet shoppers in chat', text: 'Let buyers discover your products and continue the conversation through WhatsApp.' },
    { icon: PackageCheck, title: 'Manage order handoffs', text: 'Use the SafeBuy order flow to coordinate next steps and confirm delivery.' },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#06090E] text-slate-100">
      <div className="pointer-events-none absolute left-1/2 -top-80 h-136 w-4xl -translate-x-1/2 rounded-full bg-teal-500/10 blur-[150px]" />

      <header className="relative z-20 border-b border-white/8">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link href="/" className="flex shrink-0 items-center gap-2.5 text-xl font-extrabold tracking-tight" aria-label="SafeBuy AI home">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-emerald-300 to-teal-600 text-slate-950 shadow-lg shadow-emerald-500/20"><ShieldCheck className="h-5 w-5 stroke-[2.5]" /></span>
            <span>SafeBuy <span className="text-emerald-400">AI</span></span>
          </Link>
          <div aria-label="Choose your SafeBuy experience" className="flex items-center rounded-full border border-white/10 bg-white/4 p-1">
            <Link className="rounded-full px-4 py-2 text-sm font-semibold text-slate-300 transition hover:text-white" href="/">Personal</Link>
            <Link aria-current="page" className="rounded-full bg-emerald-400 px-4 py-2 text-sm font-bold text-slate-950" href="/business">Business</Link>
          </div>
          <Link className="hidden items-center gap-2 rounded-full bg-emerald-400 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-emerald-300 sm:inline-flex" href="/sell">
            Get started <ArrowRight size={16} />
          </Link>
        </nav>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:pb-28">
        <section className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_0.85fr] lg:py-24">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-300/8 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-teal-200">
              <Store size={14} /> For sellers and small businesses
            </div>
            <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
              Bring your business into <span className="bg-linear-to-r from-emerald-300 to-teal-300 bg-clip-text text-transparent">one helpful chat.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Create your SafeBuy seller profile, list your products, and help shoppers find you. Keep the next steps close with WhatsApp-powered seller tools.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-3.5 font-extrabold text-slate-950 transition hover:bg-emerald-300" href="/sell">
                Start seller onboarding <ArrowRight size={17} />
              </Link>
              <a className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/4 px-5 py-3.5 font-bold text-white transition hover:bg-white/8" href={sellerWaLink} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={17} className="text-emerald-300" /> Ask on WhatsApp
              </a>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-500">Seller onboarding starts with an application and first product listing. Approval is subject to SafeBuy review.</p>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-5 rounded-4xl bg-emerald-400/8 blur-2xl" />
            <div className="relative rounded-[1.75rem] border border-white/10 bg-[#0b1118] p-5 shadow-[0_30px_100px_rgba(0,0,0,0.42)] sm:p-7">
              <div className="flex items-center gap-3 border-b border-white/8 pb-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-400/12 text-emerald-300"><Store size={21} /></span>
                <div><p className="font-bold">Your SafeBuy store</p><p className="mt-0.5 text-xs text-slate-500">A simple path to get listed</p></div>
                <span className="ml-auto rounded-full border border-amber-300/20 bg-amber-300/8 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-amber-200">Application</span>
              </div>
              <div className="space-y-3 py-5">
                {[
                  { icon: CheckCircle2, title: 'Business profile', detail: 'Tell us about your store' },
                  { icon: BadgeCheck, title: 'Seller review', detail: 'Application reviewed by SafeBuy' },
                  { icon: PackageCheck, title: 'First product', detail: 'Add a listing shoppers can find' },
                ].map(({ icon: Icon, title, detail }, index) => (
                  <div key={title} className="flex items-center gap-3 rounded-xl border border-white/7 bg-white/2.5 p-3.5">
                    <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${index === 0 ? 'bg-emerald-400/10 text-emerald-300' : 'bg-white/5 text-slate-400'}`}><Icon size={17} /></span>
                    <div><p className="text-sm font-bold">{title}</p><p className="mt-0.5 text-xs text-slate-500">{detail}</p></div>
                    <span className="ml-auto text-xs font-semibold text-slate-600">0{index + 1}</span>
                  </div>
                ))}
              </div>
              <Link className="flex items-center justify-center gap-2 rounded-xl bg-emerald-400 py-3 text-sm font-extrabold text-slate-950 transition hover:bg-emerald-300" href="/sell">Continue setup <ArrowRight size={16} /></Link>
              <p className="mt-3 text-center text-[11px] leading-relaxed text-slate-500">You can review your details before submitting the application.</p>
            </div>
          </div>
        </section>

        <section id="features" className="border-t border-white/7 py-16 lg:py-20">
          <div className="mb-9 max-w-2xl">
            <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-400">BUSINESS TOOLS</p>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Your selling journey, one step at a time</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">Create a useful listing and make it easier for the right shoppers to find your business.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl border border-white/9 bg-white/2.5 p-5 transition hover:border-emerald-400/25 hover:bg-emerald-400/4 sm:p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/15 bg-emerald-400/10 text-emerald-300"><Icon size={20} /></span>
                <h3 className="mt-5 text-base font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="border-t border-white/7 py-16 lg:py-20">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-400">HOW IT WORKS</p>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Get your business ready for shoppers</h2>
          </div>
          <ol className="grid gap-4 md:grid-cols-3">
            {[
              { number: '01', title: 'Tell us about your business', text: 'Complete the seller application with your contact and store details.' },
              { number: '02', title: 'Submit your first listing', text: 'Add product details, price, stock, and the city you serve.' },
              { number: '03', title: 'Wait for review', text: 'SafeBuy reviews the application. We’ll share next steps after review.' },
            ].map((step) => (
              <li key={step.number} className="rounded-2xl border border-white/9 bg-white/2.5 p-6">
                <span className="text-xs font-extrabold tracking-[0.16em] text-emerald-400">{step.number}</span>
                <h3 className="mt-4 text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-emerald-300/15 bg-emerald-300/4.5 p-5 sm:flex-row sm:items-center sm:p-6">
            <div><h3 className="font-bold">Ready to apply?</h3><p className="mt-1 text-sm text-slate-400">Start with your business details and first product.</p></div>
            <Link className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-extrabold text-slate-950 transition hover:bg-emerald-300" href="/sell">Start seller onboarding <ArrowRight size={16} /></Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 px-6 py-8 text-center text-sm text-slate-500">
        <p>© 2026 SafeBuy AI Nigeria.</p>
        <div className="mt-3 flex justify-center gap-5"><Link className="transition hover:text-emerald-400" href="/">Personal shopping</Link><Link className="transition hover:text-emerald-400" href="/sell">Seller application</Link></div>
      </footer>
    </div>
  );
}