'use client';

import React from 'react';
import Link from 'next/link';

interface CategoryItem {
  label: string;
  slug: string;
  count: number;
  icon: React.ReactNode;
  color: string;
}

const CATEGORIES: CategoryItem[] = [
  {
    label: 'Spells',
    slug: '/shop?category=spell',
    count: 12,
    icon: '✦',
    color: 'text-gold-400',
  },
  {
    label: 'Ritual Kits',
    slug: '/shop?category=ritual',
    count: 8,
    icon: '✧',
    color: 'text-purple-400',
  },
  {
    label: 'Talismans',
    slug: '/shop?category=item',
    count: 15,
    icon: '◆',
    color: 'text-emerald-400',
  },
  {
    label: 'Consultations',
    slug: '/shop?category=consultation',
    count: 6,
    icon: '☉',
    color: 'text-amber-400',
  },
];

export default function ExploreCategoriesSection() {
  return (
    <section className="py-24 border-y border-gold-muted/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="kicker">Verticals</span>
          <h2 className="cormorant text-3xl sm:text-4xl font-light text-soft mb-4 tracking-tight">
            Explore the Sacred Verticals
          </h2>
          <p className="inter text-sm text-slate-500 font-light max-w-2xl mx-auto leading-relaxed">
            Each vertical is a complete lineage protocol — from consecration to delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={cat.slug}
              className="group relative block"
            >
              <div className="glass-panel rounded-2xl p-8 text-center border-gold-muted hover:border-gold-strong transition-colors cursor-pointer">
                <div className="w-12 h-12 rounded-full bg-gold-300/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-gold-300 group-hover:text-ink-950 transition-colors">
                  <span className={`${cat.color} text-lg font-bold`}>
                    {cat.icon}
                  </span>
                </div>
                <h3 className="cormorant text-xl font-light text-soft mb-2 tracking-tight">
                  {cat.label}
                </h3>
                <span className="inter text-xs text-slate-500 font-light uppercase tracking-wider">
                  {cat.count} offerings
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
