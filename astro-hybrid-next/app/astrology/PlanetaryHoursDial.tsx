'use client';

import React, { useState } from 'react';
import { Clock, Sun, Moon, Sparkles, Compass } from 'lucide-react';

const CHALDEAN_ORDER = [
  { name: 'Saturn', glyph: '♄', metal: 'Lead', color: '#64748B' },
  { name: 'Jupiter', glyph: '♃', metal: 'Tin', color: '#3B82F6' },
  { name: 'Mars', glyph: '♂', metal: 'Iron', color: '#EF4444' },
  { name: 'Sun', glyph: '☉', metal: 'Gold', color: '#F59E0B' },
  { name: 'Venus', glyph: '♀', metal: 'Copper', color: '#10B981' },
  { name: 'Mercury', glyph: '☿', metal: 'Quicksilver', color: '#8B5CF6' },
  { name: 'Moon', glyph: '☽', metal: 'Silver', color: '#94A3B8' },
];

const WEEKDAY_FIRST_HOUR_INDEX: Record<string, number> = {
  sunday: 3, // Sun
  monday: 6, // Moon
  tuesday: 2, // Mars
  wednesday: 5, // Mercury
  thursday: 1, // Jupiter
  friday: 4, // Venus
  saturday: 0, // Saturn
};

const PLANETARY_HOUR_SIGNIFICATIONS: Record<string, { summary: string; auspiciousFor: string[]; inauspiciousFor: string[] }> = {
  Sun: {
    summary: 'The hour of sovereign clarity, vitality, civic honors, and executive command.',
    auspiciousFor: ['Audience with leaders', 'Petitions for promotion', 'Solar talisman consecration', 'Public declarations'],
    inauspiciousFor: ['Covert negotiations', 'Entering seclusion', 'Surgical operations on heart'],
  },
  Moon: {
    summary: 'The hour of instinctual tides, fluid journeys, domestic pacification, and dream incubation.',
    auspiciousFor: ['Maritime voyages', 'Hydraulic works', 'Ancestral remembrance', 'Herbal tinctures'],
    inauspiciousFor: ['Permanent contracts', 'Beginning buildings that must stand for centuries', 'Fixing stubborn habits'],
  },
  Mars: {
    summary: 'The hour of division, surgical severance, defensive fortifications, and martial courage.',
    auspiciousFor: ['Severing parasitic ties', 'Physical exertion', 'Foundry work', 'Legal confrontation'],
    inauspiciousFor: ['Reconciliation', 'Marriage vows', 'Signing delicate treaties', 'Peace treaties'],
  },
  Mercury: {
    summary: 'The hour of intellect, contracts, swift translations, analytical code, and merchants.',
    auspiciousFor: ['Drafting agreements', 'Accounting and calculation', 'Publishing writings', 'Mathematical study'],
    inauspiciousFor: ['Restful contemplation', 'Emotional intimacy without intellectual discussion'],
  },
  Jupiter: {
    summary: 'The hour of expansive grace, philosophical elevation, legal justice, and abundance.',
    auspiciousFor: ['Investment ventures', 'Courtroom petitions', 'Seeking wisdom from teachers', 'Charitable foundations'],
    inauspiciousFor: ['Frugality experiments', 'Severe ascetic fasting', 'Breaking associations'],
  },
  Venus: {
    summary: 'The hour of harmonic balance, aesthetic beauty, erotic attraction, and peace.',
    auspiciousFor: ['Betrothals and unions', 'Artistic composition', 'Wearing fine garments', 'Pacifying disputes'],
    inauspiciousFor: ['Military conflict', 'Initiating lawsuits', 'Surgical amputations'],
  },
  Saturn: {
    summary: 'The hour of boundaries, heavy stone, deep introspection, ancestral soil, and restraint.',
    auspiciousFor: ['Laying permanent stone foundations', 'Mining and agriculture', 'Hermetic study', 'Binding malicious intent'],
    inauspiciousFor: ['New medical treatments', 'Festive celebrations', 'Lending money', 'Starting long sea voyages'],
  },
};

export default function PlanetaryHoursDial() {
  const [selectedDay, setSelectedDay] = useState('sunday');
  const [isDiurnal, setIsDiurnal] = useState(true);
  const [hourNumber, setHourNumber] = useState(1); // 1-12

  // Compute planetary ruler
  const dayStartIndex = WEEKDAY_FIRST_HOUR_INDEX[selectedDay];
  // Diurnal hours 1..12 are offsets 0..11
  // Nocturnal hours 1..12 are offsets 12..23
  const totalOffset = (isDiurnal ? 0 : 12) + (hourNumber - 1);
  const chaldeanIndex = (dayStartIndex + totalOffset) % 7;
  const activePlanet = CHALDEAN_ORDER[chaldeanIndex];
  const planetInfo = PLANETARY_HOUR_SIGNIFICATIONS[activePlanet.name];

  return (
    <div className="rounded-2xl border p-6 sm:p-8 bg-gradient-to-br from-white/90 via-amber-50/40 to-white/90 dark:from-[#0B192C]/90 dark:via-[#060B12] dark:to-[#0B192C]/90 border-amber-300/80 dark:border-[#D4AF37]/30 shadow-md">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-amber-200/80 dark:border-stone-800 gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-amber-100 dark:bg-[#1E3E62]/60 text-amber-900 dark:text-[#F5E7B2] border border-amber-300 dark:border-[#D4AF37]/30 mb-2">
            <Compass className="w-3.5 h-3.5" />
            <span>Memorable Apparatus • Hermetic Chronos</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 dark:text-stone-100">
            Classical Planetary Hour Calculator & Armillary Dial
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-stone-400 mt-0.5">
            Calculate the exact classical planetary intelligence governing any temporal window per the Chaldean sequence.
          </p>
        </div>

        {/* Day / Night Switcher */}
        <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-stone-900 border border-slate-200 dark:border-stone-800 shrink-0">
          <button
            type="button"
            onClick={() => setIsDiurnal(true)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              isDiurnal
                ? 'bg-amber-500 text-white shadow-xs'
                : 'text-slate-600 dark:text-stone-400 hover:text-slate-900'
            }`}
          >
            <Sun className="w-3.5 h-3.5" />
            <span>Diurnal (Sun)</span>
          </button>
          <button
            type="button"
            onClick={() => setIsDiurnal(false)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              !isDiurnal
                ? 'bg-[#1E3E62] text-white shadow-xs'
                : 'text-slate-600 dark:text-stone-400 hover:text-slate-900'
            }`}
          >
            <Moon className="w-3.5 h-3.5" />
            <span>Nocturnal (Night)</span>
          </button>
        </div>
      </div>

      {/* Control Bars: Weekday and Hour Selector */}
      <div className="py-6 space-y-4">
        {/* Weekday Selector */}
        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-stone-400 mb-2">
            Ruler of the Day (Solar Sunrise Daybreak)
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
            {[
              { id: 'sunday', label: 'Sun • Dies Solis' },
              { id: 'monday', label: 'Mon • Dies Lunae' },
              { id: 'tuesday', label: 'Tue • Dies Martis' },
              { id: 'wednesday', label: 'Wed • Dies Mercurii' },
              { id: 'thursday', label: 'Thu • Dies Iovis' },
              { id: 'friday', label: 'Fri • Dies Veneris' },
              { id: 'saturday', label: 'Sat • Dies Saturni' },
            ].map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelectedDay(d.id)}
                className={`px-2.5 py-2 rounded-xl text-xs font-semibold transition-all border text-center ${
                  selectedDay === d.id
                    ? 'bg-amber-600 dark:bg-[#D4AF37] text-white dark:text-[#060B12] border-amber-700 dark:border-[#D4AF37] shadow-xs'
                    : 'bg-white/80 dark:bg-stone-900/60 text-slate-700 dark:text-stone-300 border-slate-200 dark:border-stone-800 hover:border-amber-400'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {/* 12 Unequal Hours Slider / Selector */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-stone-400">
              Unequal Hour from {isDiurnal ? 'Sunrise' : 'Sunset'}: Hour {hourNumber} of 12
            </label>
            <span className="text-xs font-mono text-amber-700 dark:text-[#D4AF37] font-bold">
              {isDiurnal ? `Day Hour ${hourNumber}` : `Night Hour ${hourNumber}`}
            </span>
          </div>

          <div className="grid grid-cols-6 sm:grid-cols-12 gap-1.5">
            {Array.from({ length: 12 }, (_, i) => i + 1).map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => setHourNumber(h)}
                className={`py-2 rounded-lg text-xs font-mono font-bold transition-all border ${
                  hourNumber === h
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-black border-slate-900 shadow-xs'
                    : 'bg-white dark:bg-stone-900 text-slate-600 dark:text-stone-400 border-slate-200 dark:border-stone-800 hover:bg-amber-50'
                }`}
              >
                {h}h
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Calculated Planetary Result Matrix */}
      <div className="pt-4 border-t border-amber-200/60 dark:border-stone-800 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Visual Planetary Stamp (4 cols) */}
        <div className="lg:col-span-4 p-5 rounded-xl bg-white/90 dark:bg-[#060B12]/80 border border-amber-300/80 dark:border-[#D4AF37]/40 flex items-center gap-4 shadow-sm">
          <div className="w-16 h-16 rounded-xl bg-amber-100/90 dark:bg-[#1E3E62]/40 border border-amber-300 dark:border-[#D4AF37]/40 flex items-center justify-center text-3xl font-serif text-amber-800 dark:text-[#D4AF37] shrink-0">
            {activePlanet.glyph}
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 dark:text-stone-500">
              Planetary Governor
            </span>
            <h4 className="text-xl font-serif font-bold text-slate-900 dark:text-stone-100">
              Hour of {activePlanet.name}
            </h4>
            <p className="text-xs text-slate-500 dark:text-stone-400 font-mono">
              Sympathetic Metal: <span className="font-semibold text-slate-800 dark:text-stone-200">{activePlanet.metal}</span>
            </p>
          </div>
        </div>

        {/* Practical Application & Tabulations (8 cols) */}
        <div className="lg:col-span-8 space-y-3">
          <p className="text-xs sm:text-sm text-slate-700 dark:text-stone-300 leading-relaxed font-medium">
            {planetInfo.summary}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-lg bg-emerald-50/80 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/40">
              <span className="font-bold text-emerald-800 dark:text-emerald-400 block mb-1">
                ✓ Auspicious Operations:
              </span>
              <ul className="list-disc list-inside space-y-0.5 text-slate-600 dark:text-stone-400">
                {planetInfo.auspiciousFor.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="p-3 rounded-lg bg-rose-50/80 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800/40">
              <span className="font-bold text-rose-800 dark:text-rose-400 block mb-1">
                ✕ Inauspicious / Avoid:
              </span>
              <ul className="list-disc list-inside space-y-0.5 text-slate-600 dark:text-stone-400">
                {planetInfo.inauspiciousFor.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
