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

      {/* SVG Sacred Lotus / Mandala behind the words — CSS-generated, no copyright */}
      <div className="relative z-0 w-full max-w-5xl mx-auto px-6">
        <svg
          className="w-full max-w-[700px] h-auto mx-auto opacity-60 sm:opacity-40 pointer-events-none"
          viewBox="0 0 800 800"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="lotusGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#D4B477" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#080B18" stopOpacity="0" />
            </radialGradient>
            <filter id="lotusBlur" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="8" />
            </filter>
          </defs>

          {/* Outer gold circle */}
          <circle cx="400" cy="400" r="320" fill="none" stroke="rgba(212, 180, 119, 0.25)" strokeWidth="2" />

          {/* Inner geometric star triangles */}
          <polygon
            points="400,80 757,620 43,620"
            fill="none"
            stroke="rgba(212, 180, 119, 0.15)"
            strokeWidth="1.5"
          />
          <polygon
            points="400,720 43,180 757,180"
            fill="none"
            stroke="rgba(212, 180, 119, 0.15)"
            strokeWidth="1.5"
          />

          {/* Lotus petals */}
          <g fill="none" stroke="rgba(212, 180, 119, 0.35)" strokeWidth="3">
            <path d="M400,120 Q440,200 400,340 Q360,200 400,120" />
            <path d="M400,680 Q440,600 400,460 Q360,600 400,680" />
            <path d="M120,400 Q200,440 340,400 Q200,360 120,400" />
            <path d="M680,400 Q600,440 460,400 Q600,360 680,400" />
            <path d="M400,120 Q320,180 260,400 Q320,620 400,680" />
            <path d="M400,120 Q480,180 540,400 Q480,620 400,680" />
          </g>

          {/* Central flame / lotus core */}
          <circle cx="400" cy="400" r="40" fill="url(#lotusGlow)" filter="url(#lotusBlur)" />
          <circle cx="400" cy="400" r="20" fill="#F5E7B2" />
          <circle cx="400" cy="400" r="8" fill="#FFFFFF" />
        </svg>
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
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-gold-strong bg-transparent text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:bg-gold-300 hover:text-ink-950 transition-colors shadow-luxury hover:shadow-luxury-hover"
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
