import React from 'react';
import { LucideIcon } from 'lucide-react';

export interface SubsectionMetadataItem {
  label: string;
  value: string;
}

export interface SubsectionCardProps {
  id?: string;
  title: string;
  tagline: string;
  paragraphs: string[];
  icon: LucideIcon;
  layoutVariant?: 'split' | 'editorial' | 'specimen';
  metadataList?: SubsectionMetadataItem[];
  quote?: {
    text: string;
    source: string;
  };
  keyTakeaway?: string;
  themeConfig: {
    accentBorder: string;
    accentBg: string;
    accentText: string;
    iconBg: string;
    iconColor: string;
  };
}

export default function SubsectionCard({
  id,
  title,
  tagline,
  paragraphs,
  icon: Icon,
  layoutVariant = 'split',
  metadataList,
  quote,
  keyTakeaway,
  themeConfig,
}: SubsectionCardProps) {
  if (layoutVariant === 'editorial') {
    return (
      <article
        id={id}
        className={`relative rounded-2xl p-6 sm:p-10 border transition-all ${themeConfig.accentBg} ${themeConfig.accentBorder} shadow-sm`}
      >
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center gap-3.5 mb-6">
            <div className={`p-2.5 rounded-xl border ${themeConfig.iconBg} ${themeConfig.iconColor} ${themeConfig.accentBorder}`}>
              <Icon className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <span className={`text-xs font-medium tracking-wide ${themeConfig.accentText}`}>
                {tagline}
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 dark:text-stone-100">
                {title}
              </h2>
            </div>
          </div>

          {/* Deep Editorial Body */}
          <div className="space-y-4 text-base sm:text-lg text-slate-700 dark:text-stone-300 font-normal leading-relaxed">
            {paragraphs.map((p, idx) => (
              <p key={idx} className={idx === 0 ? 'first-letter:text-4xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:leading-none first-letter:text-slate-900 dark:first-letter:text-stone-100' : ''}>
                {p}
              </p>
            ))}
          </div>

          {/* Optional Pull Quote */}
          {quote && (
            <div className="my-8 border-l-2 pl-5 py-1 border-amber-500/70 dark:border-amber-400/60">
              <blockquote className="font-serif italic text-lg sm:text-xl text-slate-800 dark:text-stone-200 leading-snug">
                &ldquo;{quote.text}&rdquo;
              </blockquote>
              <cite className="block mt-2 text-xs font-medium text-slate-500 dark:text-stone-400 not-italic">
                — {quote.source}
              </cite>
            </div>
          )}

          {/* Key Takeaway Banner */}
          {keyTakeaway && (
            <div className="mt-8 pt-6 border-t border-slate-200/60 dark:border-stone-800/80 flex items-baseline gap-3 text-sm">
              <span className="font-semibold text-slate-900 dark:text-stone-100 shrink-0">
                Axiomatic Synthesis:
              </span>
              <span className="text-slate-600 dark:text-stone-400 italic">
                {keyTakeaway}
              </span>
            </div>
          )}
        </div>
      </article>
    );
  }

  if (layoutVariant === 'specimen') {
    return (
      <section
        id={id}
        className={`rounded-2xl border p-6 sm:p-8 transition-all ${themeConfig.accentBg} ${themeConfig.accentBorder} shadow-sm`}
      >
        {/* Specimen Register Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-200/80 dark:border-stone-800 gap-4">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg border ${themeConfig.iconBg} ${themeConfig.iconColor} ${themeConfig.accentBorder}`}>
              <Icon className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 dark:text-stone-100">
                {title}
              </h2>
              <p className={`text-xs font-medium ${themeConfig.accentText}`}>
                {tagline}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-slate-100 dark:bg-stone-900 text-slate-600 dark:text-stone-400 border border-slate-200 dark:border-stone-800">
              Canonical Protocol
            </span>
          </div>
        </div>

        {/* Content & Metadata Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 items-start">
          {/* Analysis Prose (7 cols) */}
          <div className="lg:col-span-7 space-y-4 text-base text-slate-700 dark:text-stone-300 leading-relaxed">
            {paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
            {keyTakeaway && (
              <p className="mt-4 p-4 rounded-xl bg-slate-50/80 dark:bg-stone-900/60 border border-slate-200/60 dark:border-stone-800/80 text-sm italic text-slate-700 dark:text-stone-300">
                <span className="font-semibold not-italic text-slate-900 dark:text-stone-100">Operational Rule: </span>
                {keyTakeaway}
              </p>
            )}
          </div>

          {/* Technical Correspondence Matrix (5 cols) */}
          {metadataList && metadataList.length > 0 && (
            <div className="lg:col-span-5 bg-white/70 dark:bg-stone-900/80 rounded-xl border border-slate-200/80 dark:border-stone-800 p-5 shadow-inner">
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-stone-400 pb-3 mb-3 border-b border-slate-100 dark:border-stone-800">
                System Correspondences
              </h3>
              <dl className="space-y-2.5 text-sm">
                {metadataList.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-baseline gap-4 py-1 border-b border-slate-100/60 dark:border-stone-800/40 last:border-0">
                    <dt className="text-slate-500 dark:text-stone-400 text-xs font-medium">
                      {item.label}
                    </dt>
                    <dd className="font-mono text-xs font-semibold text-slate-800 dark:text-stone-200 text-right">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </section>
    );
  }

  // Default 'split' layout
  return (
    <section
      id={id}
      className={`rounded-2xl border p-6 sm:p-8 transition-all ${themeConfig.accentBg} ${themeConfig.accentBorder} shadow-sm`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (5 cols): Identity & Parameters */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl border ${themeConfig.iconBg} ${themeConfig.iconColor} ${themeConfig.accentBorder}`}>
              <Icon className="w-5 h-5" aria-hidden="true" />
            </div>
            <span className={`text-xs font-semibold tracking-wide ${themeConfig.accentText}`}>
              {tagline}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 dark:text-stone-100 leading-snug">
            {title}
          </h2>

          {metadataList && metadataList.length > 0 && (
            <div className="pt-2">
              <div className="flex flex-wrap gap-2">
                {metadataList.map((meta, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-100/90 dark:bg-stone-800/90 text-slate-700 dark:text-stone-300 border border-slate-200 dark:border-stone-700"
                  >
                    <span className="text-slate-400 dark:text-stone-500">{meta.label}:</span>
                    <span className="font-semibold">{meta.value}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {quote && (
            <div className="pt-3 border-l-2 pl-4 border-amber-500/60 dark:border-amber-400/50">
              <p className="text-sm italic font-serif text-slate-700 dark:text-stone-300">
                &ldquo;{quote.text}&rdquo;
              </p>
              <span className="text-xs text-slate-500 dark:text-stone-400 block mt-1">
                — {quote.source}
              </span>
            </div>
          )}
        </div>

        {/* Right Column (7 cols): Analytical Essay */}
        <div className="lg:col-span-7 space-y-4 text-base text-slate-700 dark:text-stone-300 leading-relaxed pt-1">
          {paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}

          {keyTakeaway && (
            <div className="mt-4 p-4 rounded-xl bg-slate-50/70 dark:bg-stone-900/60 border border-slate-200/80 dark:border-stone-800 text-sm">
              <span className="font-semibold text-slate-900 dark:text-stone-100">Essential Axiom: </span>
              <span className="text-slate-600 dark:text-stone-300">{keyTakeaway}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
