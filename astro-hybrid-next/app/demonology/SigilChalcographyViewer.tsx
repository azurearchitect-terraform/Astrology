'use client';

import React, { useState } from 'react';
import { BookOpen, Shield, Eye, Info, Sparkles } from 'lucide-react';

const HISTORICAL_SEALS = [
  {
    id: 'bael',
    name: 'Seal of King Bael (№ 1)',
    rank: 'King under Orient',
    metal: 'Sun / Gold Lamen',
    incense: 'Frankincense & Lignum Aloes',
    angelicGovernor: 'Michael (Archangel of the Sun)',
    woodcutDesc: 'A triple-headed sovereign bearing the faces of a toad, a man, and a cat, speaking with a hoarse voice.',
    psychologicalCorrespondence: 'Shadow of Invisibility & Concealment: The human defense mechanism of social masking, withdrawal, and deliberate obscuration of creative voice to avoid predatory observation.',
    consecrationWarning: 'Historical Protocol Note: Early modern grimoires required the Lamen to be worn as a chest ornament upon white linen to protect against psychic inflation.',
  },
  {
    id: 'paimon',
    name: 'Seal of King Paimon (№ 9)',
    rank: 'Great King under West',
    metal: 'Sun / Pure Gold',
    incense: 'Frankincense & Storax',
    angelicGovernor: 'Gabriel (Archangel of the West)',
    woodcutDesc: 'A crowned sovereign riding a dromedary camel, preceded by a multitude of spirits playing trumpets and cymbals.',
    psychologicalCorrespondence: 'The Faustian Complex & Academic Pride: The obsession with intellectual dominance and acquiring all arts and sciences as an armor against existential helplessness.',
    consecrationWarning: 'Historical Protocol Note: Texts note that Paimon speaks with a roaring voice until compelled to speak clearly, symbolizing noisy ego defense mechanisms.',
  },
  {
    id: 'vassago',
    name: 'Seal of Prince Vassago (№ 3)',
    rank: 'Mighty Prince under North',
    metal: 'Jupiter / Tin',
    incense: 'Cedarwood & Saffron',
    angelicGovernor: 'Uriel (Archangel of the North)',
    woodcutDesc: 'Depicted as a contemplative entity possessing identical nature to Agares, moving across hidden temporal currents.',
    psychologicalCorrespondence: 'Cryptomnesia & Forgotten Trauma: The retrieval of buried personal memory and suppressed historical realities that secretly direct conscious choices.',
    consecrationWarning: 'Historical Protocol Note: Regarded by Johann Weyer as a spirit of gentle disposition used historically in scrying crystal bowls.',
  },
];

export default function SigilChalcographyViewer() {
  const [activeSealId, setActiveSealId] = useState('bael');
  const activeSeal = HISTORICAL_SEALS.find((s) => s.id === activeSealId) || HISTORICAL_SEALS[0];

  return (
    <div className="rounded-2xl border p-6 sm:p-8 bg-gradient-to-br from-stone-100 via-stone-50 to-stone-100 dark:from-[#0B0C0E] dark:via-[#040405] dark:to-[#0B0C0E] border-stone-300 dark:border-stone-800 shadow-md">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-stone-300 dark:border-stone-800 gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-stone-200 dark:bg-stone-900 text-stone-800 dark:text-stone-300 border border-stone-300 dark:border-stone-700 mb-2">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Memorable Apparatus • Grimoiric Chalcography</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 dark:text-stone-100">
            Historical Lamen & Chalcography Inspection Chamber
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-stone-400 mt-0.5">
            Examine Renaissance talismanic seal typography, planetary metals, and psychological shadow correspondences from the 17th-century <em>Ars Goetia</em>.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 text-xs font-mono text-stone-500 border border-stone-300 dark:border-stone-700 px-3 py-1.5 rounded-lg bg-white/70 dark:bg-stone-900/60">
          <Shield className="w-3.5 h-3.5 text-stone-600 dark:text-stone-400" />
          <span>Curatorial Shadow Analysis</span>
        </div>
      </div>

      {/* Seal Selector Tabs */}
      <div className="py-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {HISTORICAL_SEALS.map((seal) => (
          <button
            key={seal.id}
            type="button"
            onClick={() => setActiveSealId(seal.id)}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all border ${
              activeSealId === seal.id
                ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-black border-stone-900 dark:border-white shadow-xs'
                : 'bg-white/80 dark:bg-stone-900/80 text-stone-700 dark:text-stone-300 border-stone-300 dark:border-stone-800 hover:border-stone-500'
            }`}
          >
            {seal.name}
          </button>
        ))}
      </div>

      {/* Chalcography Plate & Scholarly Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2">
        {/* Visual Woodcut Engraving Plate (5 cols) */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-stone-200/60 dark:bg-black border border-stone-300 dark:border-stone-800 flex flex-col items-center justify-center text-center shadow-inner">
          <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full border-2 border-stone-400 dark:border-stone-700 flex items-center justify-center p-4 relative bg-stone-100 dark:bg-[#07070a] shadow-md mb-4">
            {/* Concentric protective perimeter lines */}
            <div className="absolute inset-2 rounded-full border border-dashed border-stone-400 dark:border-stone-700 pointer-events-none" />
            <div className="absolute inset-6 rounded-full border border-stone-300 dark:border-stone-800 pointer-events-none" />

            {/* Geometric Seal Representation */}
            <div className="text-center font-mono space-y-1">
              <span className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400 block">
                [SIGIL ENGRAVING]
              </span>
              <p className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100">
                {activeSeal.name.split(' (')[0]}
              </p>
              <span className="text-[10px] text-stone-500 dark:text-stone-500 block">
                Woodcut Plate Chalcography
              </span>
            </div>
          </div>

          <p className="text-xs font-serif italic text-stone-600 dark:text-stone-400 max-w-xs">
            &ldquo;{activeSeal.woodcutDesc}&rdquo;
          </p>
        </div>

        {/* Technical Archetype Parameters (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-white/80 dark:bg-stone-900/80 border border-stone-300 dark:border-stone-800">
              <span className="text-xs font-mono text-stone-500 dark:text-stone-400">Planetary Metal</span>
              <p className="text-sm font-semibold text-stone-900 dark:text-stone-100 mt-0.5">
                {activeSeal.metal}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-white/80 dark:bg-stone-900/80 border border-stone-300 dark:border-stone-800">
              <span className="text-xs font-mono text-stone-500 dark:text-stone-400">Angelic Governor</span>
              <p className="text-sm font-semibold text-stone-900 dark:text-stone-100 mt-0.5">
                {activeSeal.angelicGovernor}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/80 dark:bg-stone-900/80 border border-stone-300 dark:border-stone-800">
            <h4 className="text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1">
              Jungian Psychological Shadow Correspondence
            </h4>
            <p className="text-xs sm:text-sm text-stone-800 dark:text-stone-200 leading-relaxed">
              {activeSeal.psychologicalCorrespondence}
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-stone-200/60 dark:bg-stone-900/50 border border-stone-300 dark:border-stone-800 text-xs text-stone-600 dark:text-stone-400">
            <span className="font-semibold text-stone-900 dark:text-stone-200">Historical Curatorial Note: </span>
            {activeSeal.consecrationWarning}
          </div>
        </div>
      </div>
    </div>
  );
}
