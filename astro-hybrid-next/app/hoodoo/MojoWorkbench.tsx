'use client';

import React, { useState } from 'react';
import { Feather, Sparkles, Shield, Heart, CheckCircle2, RefreshCw } from 'lucide-react';

const MOJO_INTENTIONS = [
  {
    id: 'sovereignty',
    title: 'High John Sovereignty & Legal Mastery',
    clothColor: 'Crimson Red Flannel',
    clothClass: 'bg-red-700 text-white',
    psalmRecommended: 'Psalm 35 (Contend with those who contend with me) & Psalm 91',
    curios: ['Whole High John the Conqueror Root', 'Master of the Woods leaves', 'Silver Mercury Dime (head side up)'],
    feedingFluid: 'Bourbon Whiskey or Hoyt’s Cologne',
    assemblyNotes: 'Tied with 7 knots drawn toward the body. Carried on the left hip below the waistline; never touched by another person.',
  },
  {
    id: 'drawing',
    title: 'Magnetic Lodestone Money & Opportunity Drawing',
    clothColor: 'Forest Green Flannel',
    clothClass: 'bg-emerald-800 text-white',
    psalmRecommended: 'Psalm 23 (The Lord is my shepherd; I shall not want)',
    curios: ['Natural Magnetic Lodestone', 'Iron Magnetic Sand (Lodestone Food)', 'Five Finger Grass', 'Green Cash Note folded toward you'],
    feedingFluid: 'Attraction Oil or Florida Water',
    assemblyNotes: 'Fed with a pinch of iron magnetic sand every Friday morning. Breathed upon three times with your warm breath to awaken the living spirit.',
  },
  {
    id: 'love',
    title: 'Queen Elizabeth True Love & Romantic Sweetening',
    clothColor: 'Rose Scarlet Flannel',
    clothClass: 'bg-rose-700 text-white',
    psalmRecommended: 'Song of Songs (Solomon) & Psalm 45',
    curios: ['Queen Elizabeth / Orris Root', 'Paired Male & Female Lodestones', 'Cinnamon Stick & Pink Rose Petals'],
    feedingFluid: 'Hoyt’s Cologne or Sweet Rose Water',
    assemblyNotes: 'Dressed while reciting your petition aloud into the open mouth of the bag before closing and tying with scarlet silk thread.',
  },
  {
    id: 'uncrossing',
    title: 'Fiery Wall of Protection & Hex-Breaking',
    clothColor: 'Unbleached Calico Flannel',
    clothClass: 'bg-amber-900 text-white',
    psalmRecommended: 'Psalm 91 (He who dwells in the secret place of the Most High)',
    curios: ['Sanctified Graveyard Dirt (Ancestral)', 'Red Brick Dust & Sulfur', 'Devil’s Shoe Strings Herb'],
    feedingFluid: 'Holy Water steeped with camphor or Florida Water',
    assemblyNotes: 'Knots tied facing away from the body to cast off crossed conditions. Kept over the bedroom door lintel or in a hidden flannel pocket.',
  },
];

export default function MojoWorkbench() {
  const [selectedIntentionId, setSelectedIntentionId] = useState('sovereignty');
  const [isAwakened, setIsAwakened] = useState(false);

  const activeIntention =
    MOJO_INTENTIONS.find((m) => m.id === selectedIntentionId) || MOJO_INTENTIONS[0];

  return (
    <div className="rounded-2xl border p-6 sm:p-8 bg-gradient-to-br from-amber-50/70 via-orange-50/30 to-amber-50/70 dark:from-[#180D05] dark:via-[#0D0804] dark:to-[#180D05] border-amber-300/80 dark:border-amber-900/60 shadow-md">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-amber-200/80 dark:border-stone-800 gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-800/40 mb-2">
            <Feather className="w-3.5 h-3.5" />
            <span>Memorable Apparatus • Conjure Workbench</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 dark:text-stone-100">
            Traditional Mojo Hand & Conjure Bag Assembly Register
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-stone-400 mt-0.5">
            Examine how traditional Southern rootworkers build, breath-awaken, and ritually feed living talismanic hands using odd-numbered curios.
          </p>
        </div>

        {/* Awakening simulation toggle */}
        <button
          type="button"
          onClick={() => setIsAwakened(!isAwakened)}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border flex items-center gap-2 ${
            isAwakened
              ? 'bg-amber-700 text-white border-amber-800 shadow-md ring-2 ring-amber-400'
              : 'bg-white/80 dark:bg-stone-900 text-slate-700 dark:text-stone-300 border-slate-300 dark:border-stone-700 hover:border-amber-600'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{isAwakened ? 'Mojo Spirit Awakened' : 'Ritually Awaken Mojo Hand'}</span>
        </button>
      </div>

      {/* Intention Selectors */}
      <div className="py-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {MOJO_INTENTIONS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setSelectedIntentionId(item.id);
              setIsAwakened(false);
            }}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all border ${
              selectedIntentionId === item.id
                ? 'bg-amber-800 dark:bg-[#78350F] text-white border-amber-900 shadow-xs'
                : 'bg-white/80 dark:bg-stone-900/80 text-slate-700 dark:text-stone-300 border-slate-200 dark:border-stone-800 hover:border-amber-500'
            }`}
          >
            {item.title.split(' ')[0]} {item.title.split(' ')[1] || ''}
          </button>
        ))}
      </div>

      {/* Workbench Blueprint & Curio Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2">
        {/* Visual Bag Representation (5 cols) */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-white/90 dark:bg-stone-900/90 border border-amber-200/80 dark:border-stone-800 flex flex-col items-center justify-center text-center shadow-sm">
          <div
            className={`w-36 h-48 rounded-2xl border-4 border-amber-900/40 dark:border-amber-700/40 flex flex-col items-center justify-between p-4 shadow-xl transition-all duration-500 relative ${
              activeIntention.clothClass
            } ${isAwakened ? 'ring-4 ring-amber-400 scale-105' : ''}`}
          >
            {/* Drawstring tie */}
            <div className="w-12 h-2.5 rounded-full bg-amber-300 shadow-sm -mt-2" />
            <div className="text-center my-auto space-y-1">
              <span className="text-[10px] uppercase font-mono tracking-widest opacity-80">
                {activeIntention.clothColor}
              </span>
              <p className="font-serif font-bold text-sm leading-tight px-1">
                {activeIntention.title}
              </p>
              {isAwakened && (
                <div className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-200 animate-pulse mt-2">
                  <Sparkles className="w-3 h-3" />
                  <span>ALIVE & FED</span>
                </div>
              )}
            </div>
            <div className="text-[10px] font-mono opacity-70">
              Odd Odd Count • {activeIntention.curios.length} Curios
            </div>
          </div>

          <p className="text-xs text-slate-500 dark:text-stone-400 mt-4 text-center">
            {isAwakened
              ? 'Talisman has received the three sacred breaths and weekly spirit feed.'
              : 'Unawakened flannel vessel awaiting curio assembly and feeding ritual.'}
          </p>
        </div>

        {/* Traditional Recipe & Assembly Protocols (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-stone-400">
              Odd-Numbered Curio Inventory ({activeIntention.curios.length} Components)
            </span>
            <ul className="mt-2 space-y-1.5 text-xs sm:text-sm text-slate-800 dark:text-stone-200">
              {activeIntention.curios.map((curio, idx) => (
                <li key={idx} className="flex items-center gap-2 p-2 rounded-lg bg-amber-50/60 dark:bg-stone-900/60 border border-amber-200/60 dark:border-stone-800">
                  <CheckCircle2 className="w-4 h-4 text-amber-700 dark:text-amber-500 shrink-0" />
                  <span>{curio}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-white/80 dark:bg-stone-900/80 border border-slate-200/80 dark:border-stone-800">
              <span className="font-mono text-slate-400 dark:text-stone-500 block mb-0.5">Consecration Psalm</span>
              <p className="font-semibold text-slate-800 dark:text-stone-200">
                {activeIntention.psalmRecommended}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-white/80 dark:bg-stone-900/80 border border-slate-200/80 dark:border-stone-800">
              <span className="font-mono text-slate-400 dark:text-stone-500 block mb-0.5">Weekly Feeding Fluid</span>
              <p className="font-semibold text-slate-800 dark:text-stone-200">
                {activeIntention.feedingFluid}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-stone-900/70 border border-amber-200 dark:border-stone-800 text-xs sm:text-sm text-slate-700 dark:text-stone-300">
            <span className="font-semibold text-slate-900 dark:text-stone-100">Traditional Protocol: </span>
            {activeIntention.assemblyNotes}
          </div>
        </div>
      </div>
    </div>
  );
}
