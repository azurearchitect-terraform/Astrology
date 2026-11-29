'use client';

import React from 'react';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden py-20 md:py-32">
      {/* Background gradient glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-gold-400/10 blur-[128px]" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-purple-400/10 blur-[128px]" />
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-gold-300/15 blur-[96px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <span className="kicker inline-block mb-4">
          TattvaSangam
        </span>
        <h1 className="cormorant text-3xl sm:text-5xl lg:text-6xl font-light text-soft tracking-tight leading-tight mb-6">
          Where Ancient Wisdom<br />
          Meets Cosmic Consciousness
        </h1>
        <p className="inter text-base sm:text-lg text-slate-400 max-w-2xl mx-auto font-light leading-relaxed mb-12">
          A luxury digital sanctuary for consecrated spells, ritual kits, planetary talismans,
          and spiritual consultations — prepared under authentic astrological timing and lineage protocol.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-gold-strong bg-transparent text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:text-gold-500 hover:border-gold-strong transition-colors shadow-luxury hover:shadow-luxury-hover"
          >
            Browse the Sacred Treasury
          </Link>
          <Link
            href="/learn"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-gold-muted bg-transparent text-slate-400 inter text-xs font-medium uppercase tracking-wider hover:text-gold-300 hover:border-gold-strong transition-colors"
          >
            Explore the Teachings
          </Link>
        </div>
      </div>

      {/* Divider hairline */}
      <div className="absolute bottom-0 left-0 right-0 -z-10">
        <div className="w-full h-[1px] bg-gold-soft/40 mx-auto max-w-5xl" />
      </div>
    </section>
  );
}
