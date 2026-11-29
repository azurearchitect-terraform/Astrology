import React from 'react';
import Link from 'next/link';
import { LucideIcon, ArrowDown, Sparkles } from 'lucide-react';

export interface PillarHeroProps {
  pillarId: 'astrology' | 'tantra' | 'demonology' | 'hoodoo' | 'spiritual-items' | 'free-meditations';
  traditionBadge: string;
  badgeIcon?: LucideIcon;
  title: string;
  titleAccent: string;
  leadParagraph: string;
  citationText: string;
  citationSource: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  themeConfig: {
    badgeBg: string;
    badgeText: string;
    badgeBorder: string;
    accentGradient: string;
    quoteBorder: string;
    quoteBg: string;
    primaryBtnBg: string;
    primaryBtnHover: string;
    primaryBtnText: string;
    secondaryBtnBorder: string;
    secondaryBtnHover: string;
    ambientGlow: string;
  };
}

export default function PillarHero({
  traditionBadge,
  badgeIcon: BadgeIcon = Sparkles,
  title,
  titleAccent,
  leadParagraph,
  citationText,
  citationSource,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  themeConfig,
}: PillarHeroProps) {
  return (
    <section className="relative overflow-hidden pt-12 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 border-b border-amber-200/50 dark:border-stone-800/80">
      {/* Ambient background glow */}
      <div
        className={`absolute top-0 right-1/4 w-[28rem] h-[28rem] rounded-full blur-3xl pointer-events-none -z-10 opacity-30 dark:opacity-20 ${themeConfig.ambientGlow}`}
      />
      <div
        className="absolute top-1/3 left-10 w-72 h-72 rounded-full blur-3xl pointer-events-none -z-10 opacity-20 dark:opacity-10 bg-amber-400/20"
      />

      <div className="max-w-6xl mx-auto">
        {/* Tradition Badge */}
        <div className="flex items-center mb-6">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide border shadow-sm ${themeConfig.badgeBg} ${themeConfig.badgeText} ${themeConfig.badgeBorder}`}
          >
            <BadgeIcon className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{traditionBadge}</span>
          </div>
        </div>

        {/* Asymmetrical Grid: Left Column Hero Typography, Right Column Classical Citation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Main Hero Copy (7 cols) */}
          <div className="lg:col-span-7">
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-extrabold text-slate-900 dark:text-stone-100 tracking-tight leading-[1.15]">
              {title}{' '}
              <span className={`block mt-2 bg-gradient-to-r bg-clip-text text-transparent ${themeConfig.accentGradient}`}>
                {titleAccent}
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-700 dark:text-stone-300 font-normal leading-relaxed max-w-prose">
              {leadParagraph}
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                href={primaryCtaHref}
                className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 ${themeConfig.primaryBtnBg} ${themeConfig.primaryBtnHover} ${themeConfig.primaryBtnText}`}
              >
                <span>{primaryCtaLabel}</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                href={secondaryCtaHref}
                className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-800 dark:text-stone-200 bg-white/80 dark:bg-stone-900/80 border backdrop-blur-sm shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 ${themeConfig.secondaryBtnBorder} ${themeConfig.secondaryBtnHover}`}
              >
                <span>{secondaryCtaLabel}</span>
              </Link>
            </div>
          </div>

          {/* Classical Citation & Axiom Callout (5 cols) */}
          <div className="lg:col-span-5 pt-2">
            <div
              className={`rounded-2xl p-6 sm:p-7 border relative backdrop-blur-sm shadow-sm ${themeConfig.quoteBg} ${themeConfig.quoteBorder}`}
            >
              <div className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-stone-400 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                <span>Canonical Doctrine & Lineage</span>
              </div>
              <blockquote className="font-serif italic text-base sm:text-lg text-slate-800 dark:text-stone-200 leading-relaxed border-l-2 pl-4 border-amber-500/60 dark:border-amber-400/50">
                &ldquo;{citationText}&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-xs font-semibold text-slate-600 dark:text-stone-400 text-right">
                — {citationSource}
              </figcaption>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
