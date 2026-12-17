import Link from 'next/link';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import BuyerChat from '../buyer-chat';

export default function ChatPage() {
  const botNumber = process.env.NEXT_PUBLIC_WHATSAPP_BOT_NUMBER || '2348012345678';

  return (
    <main className="h-screen overflow-hidden bg-[#f4f7fb] text-[#0b1b3f]">
      <header className="border-b border-[#dce4ef] bg-white/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8" aria-label="Chat navigation">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Save home">
            <img src="/logos/save_app_icon.svg" alt="" className="h-9 w-9" />
            <span className="font-heading text-xl font-bold tracking-tight">Save</span>
          </Link>
          <div className="flex items-center gap-2">
            <Link href="/" className="inline-flex items-center gap-2 rounded-full border border-[#cbd5e5] px-4 py-2 text-sm font-bold text-[#17387b] transition hover:border-[#1a4fd6]"><ArrowLeft size={16} /> Back</Link>
          </div>
        </nav>
      </header>

      <section className="mx-auto grid h-[calc(100vh-73px)] max-w-6xl items-start gap-8 px-5 py-5 sm:px-8 lg:grid-cols-[240px_minmax(0,680px)] lg:justify-center lg:py-8">
        <aside className="hidden rounded-[28px] border border-[#dfe6f1] bg-white p-5 lg:block">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e3f8fa] text-[#0f2f7a]"><ShieldCheck size={22} /></div>
          <h1 className="mt-5 font-heading text-2xl font-bold leading-tight">Chat with Save</h1>
          <p className="mt-3 text-sm leading-relaxed text-[#3b4a6b]">Find a product or service, compare listings, and keep booking details in one conversation.</p>
          <div className="mt-6 space-y-3 border-t border-[#e5eaf3] pt-5 text-sm text-[#3b4a6b]">
            <p><strong className="text-[#0f2f7a]">1.</strong> Say what you need</p>
            <p><strong className="text-[#0f2f7a]">2.</strong> Review matches</p>
            <p><strong className="text-[#0f2f7a]">3.</strong> Confirm safely</p>
          </div>
        </aside>

        <div>
          <div className="mb-5 lg:hidden">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1a4fd6]">Web chat</p>
            <h1 className="mt-1 font-heading text-3xl font-bold">Chat with Save</h1>
          </div>
          <BuyerChat botNumber={botNumber} standalone />
        </div>
      </section>
    </main>
  );
}
