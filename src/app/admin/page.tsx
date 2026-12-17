'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, RefreshCw, CheckCircle, XCircle, Lock, ArrowLeft } from 'lucide-react';

interface AdminOrder {
  id: number;
  status: string;
  total_amount: number;
  final_price: number;
  pickup_code?: string;
  product?: { name?: string };
  buyer?: { phone?: string };
  seller?: { business_name?: string; phone?: string };
}

interface AdminSeller {
  id: number;
  name?: string;
  business_name?: string;
  phone?: string;
  nin_bvn?: string;
  bank_code?: string;
  account_number?: string;
  verified: boolean;
}

export default function AdminDashboardPage() {
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [sellers, setSellers] = useState<AdminSeller[]>([]);
  const [error, setError] = useState('');

  const fetchDashboardData = async (pwd: string) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/action', {
        headers: { 'x-admin-password': pwd },
      });
      if (!res.ok) throw new Error('Invalid admin password');
      const data = await res.json();
      setOrders(data.orders);
      setSellers(data.sellers);
      setAuthenticated(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const triggerAction = async (action: string, targetId: string | number) => {
    if (!confirm(`Confirm ${action} for ID ${targetId}?`)) return;
    setLoading(true);
    await fetch('/api/admin/action', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-password': password,
      },
      body: JSON.stringify({ action, targetId }),
    });
    await fetchDashboardData(password);
  };

  if (!authenticated) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[#f6f8fb] p-5 text-[#0b1b3f]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchDashboardData(password);
          }}
          className="w-full max-w-sm space-y-5 rounded-3xl border border-white/10 bg-white/[0.035] p-7 shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-8"
        >
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-lg">
            <Lock className="w-5 h-5" />
            <span>Save Admin Center</span>
          </div>
          <p className="text-xs text-slate-400">
            Note: You can also manage orders directly via WhatsApp using{' '}
            <code className="text-slate-200">RELEASE &lt;ID&gt;</code> or{' '}
            <code className="text-slate-200">REFUND &lt;ID&gt;</code>.
          </p>
          {error && <p className="text-red-400 text-xs">{error}</p>}
          <input
            type="password"
            placeholder="Enter Admin Password"
            className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 focus:border-emerald-500 outline-none text-sm"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm transition"
          >
            {loading ? 'Authenticating...' : 'Unlock Operations'}
          </button>
        </form>
      </div>
    );
  }

  const totalEscrow = orders
    .filter((o) => ['PAID_IN_ESCROW', 'DELIVERED_WINDOW_OPEN', 'DISPUTED'].includes(o.status))
    .reduce((sum, o) => sum + o.total_amount, 0);

  const completedOrders = orders.filter((o) =>
    ['COMPLETED_MANUAL', 'COMPLETED_AUTO'].includes(o.status)
  );
  const totalCommission = completedOrders.reduce(
    (sum, o) => sum + Math.round(o.final_price * 0.04),
    0
  );

  return (
    <div className="min-h-screen bg-[#f6f8fb] text-[#0b1b3f] p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        <nav className="mb-6 flex items-center justify-between" aria-label="Save navigation">
          <Link href="/" className="mb-6 flex items-center gap-2">
            <img src="/logos/save_app_icon.svg" alt="" className="h-9 w-9" />
            <span className="font-heading text-xl font-bold">Save</span>
          </Link>
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white text-xs mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Storefront</span>
            </Link>
            <div className="flex items-center gap-2.5 text-[#1a4fd6] font-extrabold text-2xl">
              <ShieldCheck className="w-7 h-7" />
              <span>Save Operations Center</span>
            </div>
          </div>

          <button
            onClick={() => fetchDashboardData(password)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium transition"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span>Sync Live Data</span>
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
            <p className="text-xs text-slate-400">Active Escrow Held</p>
            <p className="text-2xl font-extrabold text-emerald-400 mt-1">
              ₦{totalEscrow.toLocaleString()}
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
            <p className="text-xs text-slate-400">Platform Commission (4%)</p>
            <p className="text-2xl font-extrabold text-white mt-1">
              ₦{totalCommission.toLocaleString()}
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
            <p className="text-xs text-slate-400">Active Disputes</p>
            <p className="text-2xl font-extrabold text-red-400 mt-1">
              {orders.filter((o) => o.status === 'DISPUTED').length}
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
            <p className="text-xs text-slate-400">Pending Seller Approvals</p>
            <p className="text-2xl font-extrabold text-amber-400 mt-1">
              {sellers.filter((s) => !s.verified).length}
            </p>
          </div>
        </div>

        <h2 className="text-lg font-bold mb-4">Orders &amp; Escrow Ledger</h2>
        <div className="space-y-3 mb-12">
          {orders.length === 0 && (
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 text-sm text-slate-400">
              No orders yet.
            </div>
          )}
          {orders.map((order) => (
            <div
              key={order.id}
              className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <span className="font-mono font-bold text-emerald-400">Order #{order.id}</span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs bg-white/10 font-medium">
                    {order.status}
                  </span>
                  {order.pickup_code && (
                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300">
                      Code: {order.pickup_code}
                    </span>
                  )}
                </div>
                <p className="font-semibold text-base">{order.product?.name}</p>
                <p className="text-xs text-slate-400">
                  Buyer: {order.buyer?.phone} • Seller: {order.seller?.business_name} ({order.seller?.phone})
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="font-bold text-lg mr-2">₦{order.total_amount.toLocaleString()}</span>
                {['PAID_IN_ESCROW', 'DELIVERED_WINDOW_OPEN', 'DISPUTED'].includes(order.status) && (
                  <>
                    <button
                      onClick={() => triggerAction('RELEASE_ORDER', order.id)}
                      className="px-4 py-2 rounded-xl bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 text-xs font-bold transition"
                    >
                      Release Funds
                    </button>
                    <button
                      onClick={() => triggerAction('REFUND_ORDER', order.id)}
                      className="px-4 py-2 rounded-xl bg-red-500/20 text-red-400 hover:bg-red-500/30 text-xs font-bold transition"
                    >
                      Refund Buyer
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        <h2 className="text-lg font-bold mb-4">Sellers Verification Queue</h2>
        <div className="space-y-3">
          {sellers.length === 0 && (
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 text-sm text-slate-400">
              No sellers registered yet.
            </div>
          )}
          {sellers.map((seller) => (
            <div
              key={seller.id}
              className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <span className="font-bold text-base">{seller.business_name}</span>
                  {seller.verified ? (
                    <span className="inline-flex items-center gap-1 text-emerald-400 text-xs font-medium">
                      <CheckCircle className="w-3.5 h-3.5" /> Verified
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-amber-400 text-xs font-medium">
                      <XCircle className="w-3.5 h-3.5" /> Pending Approval
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400">
                  Owner: {seller.name} • WhatsApp: {seller.phone} • NIN/BVN: {seller.nin_bvn || '—'}
                  <br />Settlement Bank Code: {seller.bank_code} • Account: {seller.account_number}
                </p>
              </div>

              {!seller.verified && (
                <button
                  onClick={() => triggerAction('VERIFY_SELLER', seller.id)}
                  className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs transition"
                >
                  Approve &amp; Verify Seller
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}