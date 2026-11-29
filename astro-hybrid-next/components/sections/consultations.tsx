'use client';

import React from 'react';
import Link from 'next/link';

interface ConsultationItem {
  title: string;
  subtitle: string;
  priceInr: number;
  priceUsd: number;
  duration: string;
  description: string;
}

const CONSULTATIONS: ConsultationItem[] = [
  {
    title: 'Vedic Kundli Consultation',
    subtitle: 'Birth chart analysis & dasha timing',
    priceInr: 11000,
    priceUsd: 132,
    duration: '60 min',
    description: 'One-on-one Vedic astrology reading covering Janam Kundli (D1), Vimshottari Dasha, shadbala strengths, doshas, and prescribed remedies.',
  },
  {
    title: 'Tantric Initiation Guidance',
    subtitle: 'Mantra sadhana & tantric protocol',
    priceInr: 15000,
    priceUsd: 180,
    duration: '90 min',
    description: 'Guidance on mantra initiation, deity work, and non-dual Shakta sadhana protocols under authentic lineage.',
  },
  {
    title: 'Horary Astrology Reading',
    subtitle: 'Prashna chart for specific questions',
    priceInr: 8000,
    priceUsd: 96,
    duration: '45 min',
    description: 'Precision horary astrology for time-sensitive questions — career, relationships, travel, and legal matters.',
  },
];

export default function ConsultationsSection() {
  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="kicker">Guidance</span>
          <h2 className="cormorant text-3xl sm:text-4xl font-light text-soft mb-4 tracking-tight">
            Spiritual Consultations
          </h2>
          <p className="inter text-sm text-slate-500 font-light max-w-2xl mx-auto leading-relaxed">
            Book a live consultation with a practitioner versed in Vedic astrology, Tantra, and sacred protocol.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {CONSULTATIONS.map((consult) => (
            <div key={consult.title} className="glass-panel rounded-2xl p-8 border-gold-muted hover:border-gold-strong transition-colors">
              <h3 className="cormorant text-xl font-light text-soft mb-2 tracking-tight">
                {consult.title}
              </h3>
              <span className="inter text-xs text-slate-500 font-light uppercase tracking-wider mb-4 block">
                {consult.subtitle}
              </span>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="cormorant text-xl font-medium text-gold-300">
                  ₹{consult.priceInr.toLocaleString('en-IN')}
                </span>
                <span className="inter text-xs text-slate-500 font-light">
                  / {consult.duration}
                </span>
              </div>
              <p className="inter text-sm text-slate-500 font-light leading-relaxed mb-6">
                {consult.description}
              </p>
              <Link
                href="/consultation?service=kundli-consultation"
                className="inter text-xs font-medium text-gold-400 uppercase tracking-wider hover:text-gold-300 inline-flex items-center gap-1 transition-colors"
              >
                Book Consultation
                <span>→</span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
