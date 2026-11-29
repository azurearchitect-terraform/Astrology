'use client';

import React from 'react';

interface InsightItem {
  title: string;
  body: string;
  time: string;
  color: string;
}

const INSIGHTS: InsightItem[] = [
  {
    title: 'Waxing Moon Prosperity',
    body: 'Ideal window for wealth-attraction workings. Consecrate citrine and gold-dusted items now.',
    time: 'Dawn',
    color: 'text-gold-400',
  },
  {
    title: 'Saturn Retrograde Caution',
    body: 'Postpone new initiations. Focus on review, repair, and karmic settlement instead.',
    time: 'Midday',
    color: 'text-slate-500',
  },
  {
    title: 'Venus Hour Love Working',
    body: 'Favorable for romantic attraction rituals and heart-opening ceremonies.',
    time: 'Sunset',
    color: 'text-purple-400',
  },
];

export default function DailyInsightsSection() {
  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="kicker">Cosmic Timing</span>
          <h2 className="cormorant text-3xl sm:text-4xl font-light text-soft mb-4 tracking-tight">
            Today's Celestial Insights
          </h2>
          <p className="inter text-sm text-slate-500 font-light max-w-2xl mx-auto leading-relaxed">
            Align your rituals with the current planetary hour and lunar phase.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {INSIGHTS.map((insight) => (
            <div
              key={insight.title}
              className="glass-panel rounded-2xl p-8 border-gold-muted"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-2 h-2 rounded-full bg-current" style={{ color: insight.color === 'text-gold-400' ? '#D4B477' : insight.color === 'text-purple-400' ? '#8C80B7' : '#A8A9B3' }} />
                <span className={`inter text-xs font-bold uppercase tracking-wider ${insight.color}`}>
                  {insight.time}
                </span>
              </div>
              <h3 className="cormorant text-lg font-light text-soft mb-3 tracking-tight">
                {insight.title}
              </h3>
              <p className="inter text-sm text-slate-500 font-light leading-relaxed">
                {insight.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
