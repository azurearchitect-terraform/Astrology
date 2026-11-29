import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="py-16 px-6 border-t border-gold-soft">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded border border-gold-muted flex items-center justify-center text-gold-300 text-[10px] font-bold brand-wordmark tracking-widest">
            TS
          </div>
          <div className="brand-wordmark text-lg font-bold text-soft tracking-widest">
            Tattva<span className="text-gold-300">Sangam</span>
          </div>
        </div>
        <p className="inter text-xs text-slate-500 font-light">
          TattvaSangam. Luxury spiritual artifacts and consultations. Consecrated under authentic astrological timing.
        </p>
        <div className="flex items-center gap-5 text-xs text-slate-500 font-light uppercase tracking-wider">
          <Link href="#" className="hover:text-gold-300 transition-colors">
            Privacy
          </Link>
          <Link href="#" className="hover:text-gold-300 transition-colors">
            Terms
          </Link>
          <Link href="#" className="hover:text-gold-300 transition-colors">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
