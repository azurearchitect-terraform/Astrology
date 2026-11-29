import React from 'react';
import Link from 'next/link';
import { Sparkles, Shield, Moon, ArrowRight } from 'lucide-react';
import Navbar from '../../components/layout/navbar';

export const metadata = {
  title: 'Tarot | Divination & Spiritual Guidance — TattvaSangam',
  description: 'Authentic Tarot card readings, divination guidance, and spiritual insight for clarity on love, career, and life path.',
};

export default function TarotPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#080B18] text-[#F1E9D8] font-sans antialiased selection:bg-gold-400 selection:text-ink-950">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 sm:px-8 lg:px-12 py-24 sm:py-32">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-purple-400/10 blur-[128px]" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-stone-800/10 blur-[128px]" />
        </div>

        <div className="max-w-5xl mx-auto text-center">
          <span className="kicker inline-block mb-4">
            Sacred Divination
          </span>
          <h1 className="cormorant text-3xl sm:text-5xl lg:text-6xl font-light text-soft tracking-tight leading-tight mb-6">
            Tarot Readings &amp;<br />
            <span className="italic text-gold-300">The Cards of Fate</span>
          </h1>
          <p className="inter text-base sm:text-lg text-slate-400 max-w-2xl mx-auto font-light leading-relaxed mb-10">
            Tarot is a sacred mirror of the soul — revealing hidden patterns, karmic cycles, and the unseen forces shaping
            your journey. Each reading brings clarity, guidance, and spiritual insight.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/learn"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-gold-strong bg-transparent text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:text-gold-500 hover:border-gold-strong transition-colors shadow-luxury hover:shadow-luxury-hover"
            >
              Book Tarot Reading
              <Moon className="w-4 h-4" />
            </Link>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-gold-muted bg-transparent text-slate-400 inter text-xs font-medium uppercase tracking-wider hover:text-gold-300 hover:border-gold-strong transition-colors"
            >
              Tarot Decks & Tools
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Tarot Foundations Grid */}
      <section className="px-6 sm:px-8 lg:px-12 py-24 border-y border-gold-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="kicker inline-block mb-4">
              Cartomancy Protocols
            </span>
            <h2 className="cormorant text-3xl sm:text-4xl font-light text-soft mb-4 tracking-tight">
              The Tarot Foundations
            </h2>
            <p className="inter text-sm text-slate-500 font-light max-w-2xl mx-auto leading-relaxed">
              Major Arcana, Minor Arcana, spreads, and divination protocols — each a complete reading system.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Major Arcana',
                tagline: '22 Cards of Spiritual Evolution',
                description:
                  'The Fool through The World — archetypal cards representing life\'s great spiritual journey, karmic lessons, and soul evolution.',
                icon: Sparkles,
              },
              {
                title: 'Minor Arcana',
                tagline: '56 Cards of Daily Life',
                description:
                  'Cups, Pentacles, Swords, and Wands — the four suits representing emotions, material matters, intellect, and action in everyday experience.',
                icon: Shield,
              },
              {
                title: 'Sacred Spreads & Readings',
                tagline: 'Celtic Cross, Three-Card, Relationship',
                description:
                  'Structured layouts that reveal past influences, present circumstances, and future possibilities — providing clarity on love, career, health, and destiny.',
                icon: Moon,
              },
            ].map((item, idx) => (
              <article
                key={item.title}
                className="glass-panel rounded-2xl p-8 border-gold-muted hover:border-gold-strong transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-purple-400/10 flex items-center justify-center mb-6 group-hover:text-purple-400 transition-colors">
                  <item.icon className="w-5 h-5 text-purple-400 group-hover:text-purple-400 transition-colors" />
                </div>
                <h3 className="cormorant text-xl font-light text-soft mb-3 tracking-tight">
                  {item.title}
                </h3>
                <p className="inter text-xs text-slate-500 font-light uppercase tracking-wider mb-6">
                  {item.tagline}
                </p>
                <p className="inter text-sm text-slate-500 font-light leading-relaxed mb-6">
                  {item.description}
                </p>
                <Link
                  href="/learn"
                  className="inter text-[10px] font-bold uppercase tracking-wider text-gold-400 hover:text-gold-300 inline-flex items-center gap-1 transition-colors"
                >
                  Learn More
                  <span className="w-3 h-3 group-hover:translate-x-1 transition-transform">{'→'}</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 sm:px-8 lg:px-12 py-24">
        <div className="max-w-3xl mx-auto">
          <div className="glass-panel-strong rounded-2xl p-8 sm:p-12 text-center border-gold-muted">
            <h2 className="cormorant text-2xl sm:text-3xl font-light text-soft mb-4 tracking-tight">
              Receive Your Tarot Reading
            </h2>
            <p className="inter text-sm text-slate-500 font-light mb-8 leading-relaxed">
              Book a live Tarot consultation for personalized guidance on your life path, relationships, and spiritual journey.
            </p>
            <Link
              href="/learn"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border border-gold-strong bg-transparent text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:text-gold-500 hover:border-gold-strong transition-colors shadow-luxury hover:shadow-luxury-hover"
            >
              Book Tarot Reading
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
