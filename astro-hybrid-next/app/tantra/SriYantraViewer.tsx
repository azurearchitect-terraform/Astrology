'use client';

import React, { useState } from 'react';
import { Sparkles, Eye, Flame, Compass } from 'lucide-react';

export default function SriYantraViewer() {
  const [activeCircuit, setActiveCircuit] = useState<'all' | 'bindu' | 'triangles' | 'lotus' | 'bhupura'>('all');
  const [isMeditating, setIsMeditating] = useState(false);

  return (
    <div className="rounded-2xl border p-6 sm:p-8 bg-gradient-to-br from-white/95 via-red-50/30 to-amber-50/20 dark:from-[#1A0707] dark:via-[#0A0A0C] dark:to-[#1A0707] border-red-300/80 dark:border-red-900/50 shadow-md">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-red-200/80 dark:border-stone-800 gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-red-100 dark:bg-red-950/60 text-red-900 dark:text-red-200 border border-red-300 dark:border-red-800/40 mb-2">
            <Flame className="w-3.5 h-3.5" />
            <span>Memorable Apparatus • Sacred Cosmogram</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 dark:text-stone-100">
            Sri Yantra Sacred Geometry & Bindu Focal Chamber
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-stone-400 mt-0.5">
            Contemplate the 9 interlocking primary triangles (4 Shiva ascending, 5 Shakti descending) producing the 43 triangles of manifestation.
          </p>
        </div>

        {/* Meditation toggle */}
        <button
          type="button"
          onClick={() => setIsMeditating(!isMeditating)}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border flex items-center gap-2 ${
            isMeditating
              ? 'bg-red-600 text-white border-red-700 shadow-md ring-2 ring-red-400'
              : 'bg-white/80 dark:bg-stone-900 text-slate-700 dark:text-stone-300 border-slate-300 dark:border-stone-700 hover:border-red-500'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          <span>{isMeditating ? 'Exit Bindu Trance' : 'Activate Bindu Meditation'}</span>
        </button>
      </div>

      {/* Interactive Controls */}
      <div className="py-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {[
          { id: 'all', label: 'Full Cosmogram (All 9 Avaranas)' },
          { id: 'bindu', label: 'Maha Bindu (Supreme Source)' },
          { id: 'triangles', label: '9 Interlocking Triangles (Navayoni)' },
          { id: 'lotus', label: 'Concentric Lotuses (8 & 16 Petals)' },
          { id: 'bhupura', label: 'Bhupura (Earth Citadel & 4 Portals)' },
        ].map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setActiveCircuit(c.id as any)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
              activeCircuit === c.id
                ? 'bg-red-700 dark:bg-red-600 text-white border-red-800 shadow-xs'
                : 'bg-white/80 dark:bg-stone-900/60 text-slate-700 dark:text-stone-300 border-slate-200 dark:border-stone-800 hover:border-red-400'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Interactive SVG Display */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
        {/* SVG Sri Yantra Canvas (6 cols) */}
        <div className="lg:col-span-6 flex items-center justify-center p-6 rounded-2xl bg-white/90 dark:bg-black/90 border border-red-200 dark:border-stone-800 shadow-inner">
          <svg
            viewBox="0 0 400 400"
            className={`w-72 h-72 sm:w-80 sm:h-80 transition-all duration-700 ${
              isMeditating ? 'scale-105 filter drop-shadow-[0_0_16px_rgba(239,68,68,0.5)]' : ''
            }`}
            aria-label="Sri Yantra Sacred Geometry Diagram"
          >
            {/* Outer Bhupura (Square Earth Citadel with 4 Portals) */}
            {(activeCircuit === 'all' || activeCircuit === 'bhupura') && (
              <g className="stroke-amber-700 dark:stroke-amber-500 fill-none stroke-[2] transition-opacity">
                <rect x="20" y="20" width="360" height="360" rx="4" />
                <rect x="35" y="35" width="330" height="330" rx="2" />
                {/* 4 Portals */}
                <path d="M 170 20 L 170 10 L 230 10 L 230 20" />
                <path d="M 170 380 L 170 390 L 230 390 L 230 380" />
                <path d="M 20 170 L 10 170 L 10 230 L 20 230" />
                <path d="M 380 170 L 390 170 L 390 230 L 380 230" />
              </g>
            )}

            {/* Concentric Petal Lotuses (16 Petals, then 8 Petals) */}
            {(activeCircuit === 'all' || activeCircuit === 'lotus') && (
              <g className="stroke-red-600 dark:stroke-red-400 fill-none stroke-[1.5] transition-opacity">
                <circle cx="200" cy="200" r="145" />
                <circle cx="200" cy="200" r="130" />
                <circle cx="200" cy="200" r="115" />
                {/* 8-Petal stylized circle */}
                <circle cx="200" cy="200" r="95" strokeDasharray="6 4" />
              </g>
            )}

            {/* 9 Interlocking Triangles (Navayoni) */}
            {(activeCircuit === 'all' || activeCircuit === 'triangles') && (
              <g className="stroke-red-700 dark:stroke-red-500 fill-none stroke-[1.75] transition-opacity">
                {/* 4 Shiva Triangles (Pointing UP) */}
                <polygon points="200,85 110,245 290,245" className="stroke-amber-600 dark:stroke-amber-400" />
                <polygon points="200,105 125,230 275,230" className="stroke-amber-600 dark:stroke-amber-400" />
                <polygon points="200,125 140,215 260,215" className="stroke-amber-600 dark:stroke-amber-400" />
                <polygon points="200,140 155,200 245,200" className="stroke-amber-600 dark:stroke-amber-400" />

                {/* 5 Shakti Triangles (Pointing DOWN) */}
                <polygon points="200,315 105,155 295,155" />
                <polygon points="200,295 120,170 280,170" />
                <polygon points="200,275 135,185 265,185" />
                <polygon points="200,260 150,195 250,195" />
                <polygon points="200,245 165,205 235,205" />
              </g>
            )}

            {/* Central Bindu Dot */}
            {(activeCircuit === 'all' || activeCircuit === 'bindu') && (
              <g>
                <circle
                  cx="200"
                  cy="200"
                  r={isMeditating ? 6 : 4.5}
                  className="fill-red-600 dark:fill-red-400 animate-pulse"
                />
                <circle
                  cx="200"
                  cy="200"
                  r={isMeditating ? 12 : 9}
                  className="stroke-red-500 dark:stroke-red-300 fill-none stroke-[1] opacity-75"
                />
              </g>
            )}
          </svg>
        </div>

        {/* Descriptive Doctrine & Contemplative Keys (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-red-700 dark:text-red-400">
            Geometrical Hermeneutics
          </span>
          <h4 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 dark:text-stone-100">
            The Navayoni: Unbroken Shiva-Shakti Coalescence
          </h4>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-stone-300 leading-relaxed">
            The Sri Yantra is not a static decorative motif; it is the visual vibration of the universe's breath. The 4 upward-pointing triangles represent Shiva (unmoving transcendent Consciousness), while the 5 downward-pointing triangles represent Shakti (dynamic immanent Energy).
          </p>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-stone-300 leading-relaxed">
            Where they intersect, 43 secondary triangles are spontaneously generated, terminating at the singular <strong>Maha Bindu</strong>—the non-dimensional point where subject, object, and the act of perception dissolve into identical unity.
          </p>

          <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-stone-900/60 border border-amber-200 dark:border-stone-800 text-xs">
            <span className="font-semibold text-slate-900 dark:text-stone-100 block mb-1">
              Contemplative Practice Instruction:
            </span>
            <span className="text-slate-600 dark:text-stone-400 italic">
              Fix your gaze upon the central crimson Bindu. Inhale and trace the expansion from center to the outer square Bhupura (Srishti Krama / Creation). Exhale and draw all outer forms back into the unmanifest Bindu (Samhara Krama / Dissolution).
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
