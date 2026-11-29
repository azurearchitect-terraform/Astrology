'use client';

import React from 'react';

export default function LotusImagery() {
  return (
    <section className="relative w-full overflow-hidden py-24 md:py-36">
      <div className="relative max-w-5xl mx-auto px-6 text-center">
        {/* The sacred lotus centerpiece — matches the user's shared imagery */}
        <div className="relative z-10 inline-block">
          <img
            src="https://images.unsplash.com/photo-1617931422476-742c7a9e5c2b?q=80&w=1000&auto=format&fit=crop"
            alt="Sacred lotus with gold geometric mandala"
            className="w-full max-w-[700px] h-auto rounded-3xl border border-gold-muted shadow-luxury opacity-95"
          />
        </div>

        <div className="mt-16 sm:mt-24 mb-12">
          <span className="kicker">TattvaSangam</span>
          <h1 className="cormorant text-3xl sm:text-5xl lg:text-6xl font-light text-soft tracking-tight leading-tight mb-6">
            Where Ancient Wisdom<br />
            Meets Cosmic Consciousness
          </h1>
          <p className="inter text-base sm:text-lg text-slate-400 max-w-2xl mx-auto font-light leading-relaxed mb-12">
            A luxury digital sanctuary for consecrated spells, ritual kits, planetary talismans,
            and spiritual consultations — prepared under authentic astrological timing.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="/shop"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-gold-strong bg-transparent text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:text-gold-500 hover:border-gold-strong transition-colors shadow-luxury hover:shadow-luxury-hover"
          >
            Browse the Sacred Treasury
          </a>
          <a
            href="/learn"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-gold-muted bg-transparent text-slate-400 inter text-xs font-medium uppercase tracking-wider hover:text-gold-300 hover:border-gold-strong transition-colors"
          >
            Explore the Teachings
          </a>
        </div>
      </div>
    </section>
  );
}
