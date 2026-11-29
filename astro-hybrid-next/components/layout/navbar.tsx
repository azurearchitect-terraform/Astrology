'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

interface CurrencyBtnProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

function CurrencyBtn({ label, active, onClick }: CurrencyBtnProps) {
  return (
    <button
      onClick={onClick}
      className={`currency-btn rounded border border-gold-muted text-xs font-medium uppercase tracking-widest px-3 py-1.5 transition-all duration-300 ${
        active
          ? 'border-gold-strong text-gold-300 bg-gold-500/10'
          : 'text-slate-500 hover:text-gold-300 hover:border-gold-strong'
      }`}
    >
      {label}
    </button>
  );
}

export default function Navbar() {
  const [isDark, setIsDark] = useState(true);
  const [currency, setCurrency] = useState('inr');
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'light') {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    } else {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
    localStorage.setItem('theme', isDark ? 'light' : 'dark');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-gold-muted" id="navbar">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand */}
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

        {/* Desktop Nav Links - no Community/Consultations */}
        <div className="hidden md:flex items-center gap-6 font-inter text-xs font-medium uppercase tracking-widest">
          <Link href="/" className="text-slate-500 hover:text-gold-300 transition-colors">
            Home
          </Link>
          <Link href="/astrology" className="text-slate-500 hover:text-gold-300 transition-colors">
            Astrology
          </Link>
          <Link href="/tantra" className="text-slate-500 hover:text-gold-300 transition-colors">
            Tantra
          </Link>
          <Link href="/vastu" className="text-slate-500 hover:text-gold-300 transition-colors">
            Vastu
          </Link>
          <Link href="/tarot" className="text-slate-500 hover:text-gold-300 transition-colors">
            Tarot
          </Link>
          <Link href="/witchcraft" className="text-slate-500 hover:text-gold-300 transition-colors">
            Witchcraft
          </Link>
          <Link href="/hoodoo" className="text-slate-500 hover:text-gold-300 transition-colors">
            Hoodoo
          </Link>
          <Link href="/spiritual-items" className="text-slate-500 hover:text-gold-300 transition-colors">
            Spiritual Store
          </Link>
          <Link href="/learn" className="text-slate-500 hover:text-gold-300 transition-colors">
            Learn
          </Link>
        </div>

        {/* Header Utilities */}
        <div className="flex items-center gap-3">
          {/* Currency Toggle (INR default) */}
          <div className="hidden md:flex items-center gap-1.5 px-2 py-1.5 rounded border border-gold-muted bg-gold-300/10">
            <CurrencyBtn label="USD" active={currency === 'usd'} onClick={() => setCurrency('usd')} />
            <CurrencyBtn label="INR" active={currency === 'inr'} onClick={() => setCurrency('inr')} />
          </div>

          {/* Cart Icon Only */}
          <button
            className="w-9 h-9 rounded border border-gold-muted flex items-center justify-center text-slate-400 hover:text-gold-300 hover:border-gold-soft transition-colors relative"
            onClick={() => setCartOpen(true)}
            aria-label="Cart"
          >
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23.46 1H1z" />
            </svg>
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-gold-300 rounded-full border-2 border-ink-950" />
          </button>

          {/* Mobile Menu */}
          <button
            className="w-9 h-9 rounded border border-gold-muted flex items-center justify-center text-slate-400 hover:text-gold-300 hover:border-gold-soft transition-colors md:hidden"
            onClick={toggleTheme}
          >
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6M12 18l2 2" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
