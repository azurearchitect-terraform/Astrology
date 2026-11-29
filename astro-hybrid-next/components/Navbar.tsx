'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Compass,
  Moon,
  Sun,
  Star,
  ChevronDown,
  Menu,
  X,
  Flame,
  BookOpen,
  Feather,
  Gem,
  Headphones,
  ShoppingCart,
} from 'lucide-react';

export default function Navbar() {
  const [isDark, setIsDark] = useState(true);
  const [sanctuaryOpen, setSanctuaryOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Default to Celestial Dark mode, respecting saved preference if explicitly light
    const saved = localStorage.getItem('theme');
    if (saved === 'light') {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    } else {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setSanctuaryOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-[#07070a]/95 backdrop-blur-md border-b border-amber-200/60 dark:border-amber-500/20 transition-all shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-saffron-600 via-amber-500 to-amber-300 dark:from-[#997a15] dark:via-[#d4af37] dark:to-[#f3e5ab] flex items-center justify-center shadow-md shadow-amber-500/20 group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 text-white dark:text-black" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-lg tracking-tight text-slate-900 dark:text-white font-serif">
                Guhya<span className="text-saffron-600 dark:text-gold">vidya</span>
              </span>
              <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-gold-light border border-amber-200 dark:border-gold/30">
                VAULT
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-medium tracking-tight">The Esoteric & Astrological Vault</p>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 text-sm font-medium text-slate-600 dark:text-slate-300">
          <Link
            href="/freekundli"
            className="px-3 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:text-saffron-600 dark:hover:text-gold hover:bg-amber-50/60 dark:hover:bg-stone-900/60 transition-colors flex items-center gap-1.5"
          >
            <Compass className="w-4 h-4 text-saffron-500 dark:text-gold" />
            <span>Free Kundli</span>
          </Link>
          <Link
            href="/freekundli"
            className="px-3 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:text-saffron-600 dark:hover:text-gold hover:bg-amber-50/60 dark:hover:bg-stone-900/60 transition-colors flex items-center gap-1.5"
          >
            <Moon className="w-4 h-4 text-amber-500 dark:text-gold" />
            <span>Kundli Matching</span>
          </Link>
          <Link
            href="/freekundli"
            className="px-3 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:text-saffron-600 dark:hover:text-gold hover:bg-amber-50/60 dark:hover:bg-stone-900/60 transition-colors flex items-center gap-1.5"
          >
            <Sun className="w-4 h-4 text-amber-500 dark:text-gold" />
            <span>Panchang</span>
          </Link>
          <Link
            href="/freekundli"
            className="px-3 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:text-saffron-600 dark:hover:text-gold hover:bg-amber-50/60 dark:hover:bg-stone-900/60 transition-colors flex items-center gap-1.5"
          >
            <Star className="w-4 h-4 text-amber-500 dark:text-gold" />
            <span>Shadbala & Dasha</span>
          </Link>

          {/* Esoteric Sanctuary Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setSanctuaryOpen(!sanctuaryOpen)}
              onMouseEnter={() => setSanctuaryOpen(true)}
              className="px-3.5 py-2 rounded-lg font-semibold text-amber-900 dark:text-gold bg-amber-100/70 dark:bg-[#13151f] hover:bg-amber-200/60 dark:hover:bg-[#1e2233] border border-amber-300/80 dark:border-gold/30 transition-all flex items-center gap-1.5 shadow-2xs"
              aria-expanded={sanctuaryOpen}
              aria-haspopup="true"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-gold" />
              <span>Sanctuary</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${sanctuaryOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Menu */}
            {sanctuaryOpen && (
              <div
                onMouseLeave={() => setSanctuaryOpen(false)}
                className="absolute left-0 mt-2 w-72 rounded-2xl bg-white dark:bg-[#0d0e15] border border-amber-200 dark:border-gold/30 shadow-xl p-2.5 space-y-1 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
              >
                <div className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-widest text-slate-400 dark:text-stone-500 border-b border-amber-100 dark:border-stone-800 mb-1">
                  Six Sacred Esoteric Pillars
                </div>

                <Link
                  href="/astrology"
                  onClick={() => setSanctuaryOpen(false)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-amber-50 dark:hover:bg-[#1E3E62]/40 transition-colors group"
                >
                  <div className="p-2 rounded-lg bg-amber-100 dark:bg-[#1E3E62]/70 text-amber-700 dark:text-[#D4AF37] shrink-0 group-hover:scale-105 transition-transform">
                    <Compass className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-slate-900 dark:text-white">
                      I. Astrology
                    </span>
                    <span className="block text-[11px] text-slate-500 dark:text-stone-400">
                      All Horoscopes & Classical Kundli
                    </span>
                  </div>
                </Link>

                <Link
                  href="/tantra"
                  onClick={() => setSanctuaryOpen(false)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors group"
                >
                  <div className="p-2 rounded-lg bg-red-100 dark:bg-red-950/70 text-red-700 dark:text-red-400 shrink-0 group-hover:scale-105 transition-transform">
                    <Flame className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-slate-900 dark:text-white">
                      II. Tantra
                    </span>
                    <span className="block text-[11px] text-slate-500 dark:text-stone-400">
                      Kundalini Nadis & Sri Yantra
                    </span>
                  </div>
                </Link>

                <Link
                  href="/demonology"
                  onClick={() => setSanctuaryOpen(false)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-stone-100 dark:hover:bg-stone-900/60 transition-colors group"
                >
                  <div className="p-2 rounded-lg bg-stone-200 dark:bg-stone-800 text-stone-800 dark:text-stone-200 shrink-0 group-hover:scale-105 transition-transform">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-slate-900 dark:text-white">
                      III. Demonology
                    </span>
                    <span className="block text-[11px] text-slate-500 dark:text-stone-400">
                      Grimoiric Taxonomy & Shadow Work
                    </span>
                  </div>
                </Link>

                <Link
                  href="/hoodoo"
                  onClick={() => setSanctuaryOpen(false)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-amber-50 dark:hover:bg-amber-950/40 transition-colors group"
                >
                  <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300 shrink-0 group-hover:scale-105 transition-transform">
                    <Feather className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-slate-900 dark:text-white">
                      IV. Hoodoo
                    </span>
                    <span className="block text-[11px] text-slate-500 dark:text-stone-400">
                      Southern Conjure & Rootwork
                    </span>
                  </div>
                </Link>

                <Link
                  href="/spiritual-items"
                  onClick={() => setSanctuaryOpen(false)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-colors group"
                >
                  <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-[#3EA88B] shrink-0 group-hover:scale-105 transition-transform">
                    <Gem className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-slate-900 dark:text-white">
                      V. Spiritual Items
                    </span>
                    <span className="block text-[11px] text-slate-500 dark:text-stone-400">
                      Consecrated Yantras, Rudraksha & Gems
                    </span>
                  </div>
                </Link>

                <Link
                  href="/free-meditations"
                  onClick={() => setSanctuaryOpen(false)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/40 transition-colors group"
                >
                  <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-950/70 text-purple-800 dark:text-[#9D72FF] shrink-0 group-hover:scale-105 transition-transform">
                    <Headphones className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-slate-900 dark:text-white">
                      VI. Free Meditations
                    </span>
                    <span className="block text-[11px] text-slate-500 dark:text-stone-400">
                      432 Hz Sound Bath & Pranayama Timer
                    </span>
                  </div>
                </Link>
              </div>
            )}
          </div>
        </nav>

        {/* Action Buttons, Theme Switcher & Mobile Menu Trigger */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Day / Night Sanctuary Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            title={isDark ? "Switch to Day Mode" : "Switch to Esoteric Sanctuary Night Mode"}
            aria-label={isDark ? "Switch to Day Mode" : "Switch to Esoteric Sanctuary Night Mode"}
            className="p-2 rounded-xl border border-amber-200/80 dark:border-gold/30 bg-amber-50/50 dark:bg-midnight text-slate-700 dark:text-gold hover:bg-amber-100 dark:hover:bg-surface transition-all shadow-xs"
          >
            {isDark ? <Sun className="w-4 h-4 text-gold animate-spin-slow" /> : <Moon className="w-4 h-4 text-amber-700" />}
          </button>

          <Link
            href="/freekundli"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-saffron-500 via-amber-500 to-amber-600 hover:from-saffron-600 hover:to-amber-700 dark:from-[#b89428] dark:to-[#d4af37] dark:text-black dark:font-bold shadow-sm shadow-amber-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Sparkles className="w-4 h-4" />
            <span>Generate Kundli</span>
          </Link>

          {/* Sacred Shop Cart Button */}
          <Link
            href="/cart"
            className="relative p-2 rounded-xl border border-amber-200/80 dark:border-gold/30 bg-amber-50/50 dark:bg-[#13151f] text-slate-700 dark:text-gold hover:bg-amber-100 dark:hover:bg-white/10 transition-all shadow-xs"
            aria-label="View Sacred Cart"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-red-500 ring-2 ring-[#07070a] dark:ring-black"></span>
          </Link>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            className="lg:hidden p-2 rounded-xl border border-amber-200 dark:border-stone-800 text-slate-700 dark:text-stone-300 hover:bg-amber-50 dark:hover:bg-stone-900"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-amber-200/60 dark:border-stone-800 bg-white/95 dark:bg-[#07070a]/95 backdrop-blur-md px-4 py-4 space-y-3 animate-in fade-in duration-150">
          <div className="space-y-1">
            <Link
              href="/freekundli"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-stone-200 hover:bg-amber-50 dark:hover:bg-stone-900"
            >
              <Compass className="w-4 h-4 text-amber-600 dark:text-gold" />
              <span>Free Kundli Calculator</span>
            </Link>
            <Link
              href="/freekundli"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-stone-200 hover:bg-amber-50 dark:hover:bg-stone-900"
            >
              <Moon className="w-4 h-4 text-amber-600 dark:text-gold" />
              <span>Kundli Matching</span>
            </Link>
            <Link
              href="/freekundli"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-stone-200 hover:bg-amber-50 dark:hover:bg-stone-900"
            >
              <Sun className="w-4 h-4 text-amber-600 dark:text-gold" />
              <span>Daily Panchang</span>
            </Link>
            <Link
              href="/freekundli"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-stone-200 hover:bg-amber-50 dark:hover:bg-stone-900"
            >
              <Star className="w-4 h-4 text-amber-600 dark:text-gold" />
              <span>Shadbala & Dasha</span>
            </Link>
          </div>

          <div className="pt-3 border-t border-amber-200/60 dark:border-stone-800">
            <span className="block text-xs font-mono uppercase tracking-widest text-slate-400 dark:text-stone-500 mb-2 px-3">
              Sanctuary Pillars
            </span>
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/astrology"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-xl bg-amber-50 dark:bg-stone-900 border border-amber-200/80 dark:border-stone-800 text-xs font-bold text-slate-800 dark:text-stone-200 flex items-center gap-2"
              >
                <Compass className="w-3.5 h-3.5 text-amber-600 dark:text-[#D4AF37]" />
                <span>Astrology</span>
              </Link>
              <Link
                href="/tantra"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-xl bg-red-50 dark:bg-stone-900 border border-red-200/80 dark:border-stone-800 text-xs font-bold text-slate-800 dark:text-stone-200 flex items-center gap-2"
              >
                <Flame className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />
                <span>Tantra</span>
              </Link>
              <Link
                href="/demonology"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-xl bg-stone-100 dark:bg-stone-900 border border-stone-300 dark:border-stone-800 text-xs font-bold text-slate-800 dark:text-stone-200 flex items-center gap-2"
              >
                <BookOpen className="w-3.5 h-3.5 text-stone-700 dark:text-stone-300" />
                <span>Demonology</span>
              </Link>
              <Link
                href="/hoodoo"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-xl bg-amber-50 dark:bg-stone-900 border border-amber-300/80 dark:border-stone-800 text-xs font-bold text-slate-800 dark:text-stone-200 flex items-center gap-2"
              >
                <Feather className="w-3.5 h-3.5 text-amber-800 dark:text-[#D97706]" />
                <span>Hoodoo</span>
              </Link>
              <Link
                href="/spiritual-items"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-xl bg-emerald-50 dark:bg-stone-900 border border-emerald-300/80 dark:border-stone-800 text-xs font-bold text-slate-800 dark:text-stone-200 flex items-center gap-2"
              >
                <Gem className="w-3.5 h-3.5 text-emerald-700 dark:text-[#3EA88B]" />
                <span>Spiritual Items</span>
              </Link>
              <Link
                href="/free-meditations"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-xl bg-purple-50 dark:bg-stone-900 border border-purple-300/80 dark:border-stone-800 text-xs font-bold text-slate-800 dark:text-stone-200 flex items-center gap-2"
              >
                <Headphones className="w-3.5 h-3.5 text-purple-700 dark:text-[#9D72FF]" />
                <span>Free Meditations</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
