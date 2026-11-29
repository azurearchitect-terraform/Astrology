import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Order Confirmed | TattvaSangam',
  description: 'Your consecrated order has been confirmed. Thank you for your purchase.',
};

export default function SuccessPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#080B18] text-[#F1E9D8]">
      <header className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-gold-muted">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-9 h-9 rounded border border-gold-muted flex items-center justify-center group-hover:border-gold-soft transition-colors">
              <span className="text-gold-300 text-[10px] font-bold brand-wordmark tracking-widest">
                TS
              </span>
            </div>
            <div className="leading-tight">
              <div className="brand-wordmark text-xl font-bold text-soft tracking-widest">
                Tattva<span className="text-gold-300">Sangam</span>
              </div>
              <div className="text-[9px] uppercase tracking-widest text-slate-500 font-inter font-medium mt-1">
                Luxury Spiritual Ecosystem
              </div>
            </div>
          </Link>
        </div>
      </header>

      <main className="flex-grow pt-24 px-6 sm:px-8 lg:px-12 pb-32">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-16 h-16 rounded-full bg-gold-400/20 flex items-center justify-center mx-auto mb-8 text-gold-300 text-4xl">
            ✓
          </div>
          <h1 className="cormorant text-3xl sm:text-4xl font-light text-soft mb-4 tracking-tight">
            Order Confirmed
          </h1>
          <p className="inter text-sm text-slate-500 font-light mb-10 max-w-md mx-auto leading-relaxed">
            Thank you for your purchase from TattvaSangam. Your consecrated item is being prepared
            under authentic astrological timing. You will receive an order confirmation email
            shortly with tracking and care instructions.
          </p>

          <div className="glass-panel rounded-2xl p-8 inline-block mb-10">
            <h2 className="cormorant text-lg font-light text-soft mb-4 tracking-tight">
              What Happens Next
            </h2>
            <ul className="text-left text-sm text-slate-500 font-light leading-relaxed max-w-md mx-auto space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-gold-400 mt-0.5">✦</span>
                <span>Your order is being ritually prepared and consecrated.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gold-400 mt-0.5">✦</span>
                <span>Shipping confirmation with tracking will arrive within 5–7 business days.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gold-400 mt-0.5">✦</span>
                <span>Digital consultations will be scheduled via email within 48 hours.</span>
              </li>
            </ul>
          </div>

          <div className="mt-12">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border border-gold-strong bg-transparent text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:text-gold-500 hover:border-gold-strong transition-colors shadow-luxury hover:shadow-luxury-hover"
            >
              <span>Browse More Offerings</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
