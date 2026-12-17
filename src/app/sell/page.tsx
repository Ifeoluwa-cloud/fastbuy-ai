'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowLeft,
  MessageSquare,
  Building2,
  PackagePlus,
  Plus,
  Trash2,
} from 'lucide-react';

const NIGERIAN_BANKS = [
  { name: 'GTBank', code: '058' },
  { name: 'Access Bank', code: '044' },
  { name: 'Zenith Bank', code: '057' },
  { name: 'First Bank of Nigeria', code: '011' },
  { name: 'UBA', code: '033' },
  { name: 'OPay', code: '999992' },
  { name: 'PalmPay', code: '999991' },
  { name: 'Kuda Bank', code: '50211' },
  { name: 'Moniepoint MFB', code: '50515' },
];

export default function SellerOnboardingPage() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const botNumber = process.env.NEXT_PUBLIC_WHATSAPP_BOT_NUMBER || '2348012345678';

  const [form, setForm] = useState({
    name: '',
    businessName: '',
    phone: '',
    shopAddress: '',
    ninBvn: '',
    bankCode: '058',
    accountNumber: '',
  });

  const [products, setProducts] = useState([
    { productName: '', brand: '', model: '', price: '', location: 'Lagos', stock: '1' },
  ]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/sell', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, products }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Submission failed');
      setSubmitted(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Submission failed');
    } finally {
      setLoading(false);
    }
  };

  const addProduct = () => {
    setProducts([
      ...products,
      { productName: '', brand: '', model: '', price: '', location: 'Lagos', stock: '1' },
    ]);
  };

  const removeProduct = (index: number) => {
    setProducts(products.filter((_, i) => i !== index));
  };

  const handleProductChange = (
    index: number,
    field: 'productName' | 'brand' | 'model' | 'price' | 'location' | 'stock',
    value: string
  ) => {
    setProducts((current) =>
      current.map((product, productIndex) =>
        productIndex === index ? { ...product, [field]: value } : product
      )
    );
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#f6f8fb] text-[#0b1b3f] flex items-center justify-center p-6 pt-24 relative">
        <header className="absolute left-0 right-0 top-0 border-b border-[#e1e7f0] bg-white/90 px-5 py-4 sm:px-8">
          <nav className="mx-auto flex max-w-3xl items-center justify-between" aria-label="Buyer and seller navigation">
            <Link href="/" className="flex items-center gap-2">
              <img src="/logos/save_app_icon.svg" alt="" className="h-9 w-9" />
              <span className="font-heading text-xl font-bold">Save</span>
            </Link>
          </nav>
        </header>

        <div className="w-full max-w-md rounded-3xl border border-[#dfe6f1] bg-white p-8 text-center shadow-[0_24px_80px_rgba(15,47,122,.12)]">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h2 className="text-2xl font-extrabold mb-2">Verification Submitted!</h2>
          <p className="text-slate-400 text-sm leading-relaxed mb-6">
            We are verifying your NIN/BVN and settlement bank. Once approved, you will get a WhatsApp message and can manage your entire store right inside WhatsApp!
          </p>
          <div className="p-4 rounded-2xl bg-[#eef2f7] border border-[#dfe6f1] text-left text-xs text-[#3b4a6b] space-y-1.5 mb-6">
            <p className="font-bold text-emerald-400">Your WhatsApp Seller Commands:</p>
            <p>
              • Add new item: <code className="text-white">ADD Item Name | Price | City</code>
            </p>
            <p>
              • View escrow orders: <code className="text-white">ORDERS</code>
            </p>
            <p>
              • Complete handoff: <code className="text-white">VERIFY 6-digit-code</code>
            </p>
          </div>
          <a
            href={`https://wa.me/${botNumber}?text=${encodeURIComponent(
              'Hi Save, I just registered as a seller'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#1a4fd6] hover:bg-[#0f2f7a] text-white font-extrabold transition"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Open Save on WhatsApp</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f6f8fb] px-5 py-10 text-[#0b1b3f] sm:px-8 lg:py-14">
      <header className="mx-auto mb-8 flex max-w-3xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2" aria-label="Save home">
          <img src="/logos/save_app_icon.svg" alt="" className="h-9 w-9" />
          <span className="font-heading text-xl font-bold">Save</span>
        </Link>
      </header>
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-[#cbd5e5] px-4 py-2 text-sm font-bold text-[#17387b] transition hover:border-[#1a4fd6]"
        >
          <ArrowLeft size={16} /> Back
        </Link>

        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold">Become a Verified Seller</h1>
            <p className="text-slate-400 text-xs">
              One-time onboarding. After approval, manage orders &amp; add products directly via WhatsApp.
            </p>
          </div>
        </div>

        {error && (
          <div className="p-4 my-6 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-6 rounded-3xl border border-[#dfe6f1] bg-white p-5 shadow-[0_24px_80px_rgba(15,47,122,.12)] sm:p-8"
        >
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm uppercase tracking-wider border-b border-white/10 pb-3">
            <Building2 className="w-4 h-4" />
            <span>1. Identity &amp; Bank Settlement</span>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1.5">Owner Full Name *</label>
              <input
                required
                type="text"
                placeholder="Tobi Adeyemi"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-white/10 focus:border-emerald-500 outline-none text-sm"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1.5">Business / Store Name *</label>
              <input
                required
                type="text"
                placeholder="Tobi Gadgets NG"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-white/10 focus:border-emerald-500 outline-none text-sm"
                value={form.businessName}
                onChange={(e) => setForm({ ...form, businessName: e.target.value })}
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1.5">WhatsApp Phone Number *</label>
              <input
                required
                type="tel"
                placeholder="08012345678"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-white/10 focus:border-emerald-500 outline-none text-sm"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1.5">NIN or BVN (KYC Verification) *</label>
              <input
                required
                type="text"
                placeholder="11-digit NIN or BVN"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-white/10 focus:border-emerald-500 outline-none text-sm"
                value={form.ninBvn}
                onChange={(e) => setForm({ ...form, ninBvn: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1.5">Physical Shop / Pickup Address *</label>
            <input
              required
              type="text"
              placeholder="Shop 12, Computer Village, Ikeja, Lagos"
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-white/10 focus:border-emerald-500 outline-none text-sm"
              value={form.shopAddress}
              onChange={(e) => setForm({ ...form, shopAddress: e.target.value })}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1.5">Settlement Bank *</label>
              <select
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-white/10 focus:border-emerald-500 outline-none text-sm"
                value={form.bankCode}
                onChange={(e) => setForm({ ...form, bankCode: e.target.value })}
              >
                {NIGERIAN_BANKS.map((bank) => (
                  <option key={bank.code} value={bank.code}>
                    {bank.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1.5">10-Digit Account Number *</label>
              <input
                required
                type="text"
                maxLength={10}
                placeholder="0123456789"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-white/10 focus:border-emerald-500 outline-none text-sm"
                value={form.accountNumber}
                onChange={(e) => setForm({ ...form, accountNumber: e.target.value })}
              />
            </div>
          </div>

          <div className="flex items-center gap-2 text-[#1a4fd6] font-bold text-sm uppercase tracking-wider border-b border-[#dfe6f1] pb-3 pt-4">
            <PackagePlus className="w-4 h-4" />
            <span>2. Product Listings</span>
          </div>

          <div className="space-y-4">
            {products.map((product, index) => (
              <div key={index} className="rounded-2xl border border-[#dfe6f1] bg-[#f8fafc] p-4 sm:p-5">
                <div className="mb-4 flex items-center justify-between">
                  <p className="font-bold text-[#0b1b3f]">Product {index + 1}</p>
                  {products.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeProduct(index)}
                      className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold text-[#b42318] hover:bg-red-50"
                    >
                      <Trash2 size={14} /> Remove
                    </button>
                  )}
                </div>

                <div>
                  <label className="block text-xs text-[#3b4a6b] mb-1.5">Product Name &amp; Specs *</label>
                  <input
                    required
                    type="text"
                    placeholder="UK Used iPhone 13 128GB Midnight"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#cbd5e5] text-[#0b1b3f] placeholder:text-slate-400 focus:border-[#1a4fd6] outline-none text-sm"
                    value={product.productName}
                    onChange={(e) => handleProductChange(index, 'productName', e.target.value)}
                  />
                </div>

                <div className="mt-4 grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[#3b4a6b] mb-1.5">Price (₦ Naira) *</label>
                    <input
                      required
                      type="number"
                      min="1"
                      placeholder="350000"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#cbd5e5] text-[#0b1b3f] placeholder:text-slate-400 focus:border-[#1a4fd6] outline-none text-sm"
                      value={product.price}
                      onChange={(e) => handleProductChange(index, 'price', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#3b4a6b] mb-1.5">Stock Quantity *</label>
                    <input
                      required
                      type="number"
                      min="1"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#cbd5e5] text-[#0b1b3f] focus:border-[#1a4fd6] outline-none text-sm"
                      value={product.stock}
                      onChange={(e) => handleProductChange(index, 'stock', e.target.value)}
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-xs text-[#3b4a6b] mb-1.5">City *</label>
                  <input
                    required
                    type="text"
                    placeholder="Lagos"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#cbd5e5] text-[#0b1b3f] placeholder:text-slate-400 focus:border-[#1a4fd6] outline-none text-sm"
                    value={product.location}
                    onChange={(e) => handleProductChange(index, 'location', e.target.value)}
                  />
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={addProduct}
              className="inline-flex items-center gap-2 rounded-xl border-2 border-[#1a4fd6] px-5 py-3 text-sm font-bold text-[#1a4fd6] hover:bg-[#e3f8fa]"
            >
              <Plus size={17} /> Add another item
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-[#1a4fd6] hover:bg-[#0f2f7a] disabled:opacity-60 disabled:cursor-not-allowed text-white font-extrabold text-sm transition"
          >
            {loading ? 'Submitting Application...' : 'Complete Seller Verification'}
          </button>
        </form>
      </div>
    </div>
  );
}