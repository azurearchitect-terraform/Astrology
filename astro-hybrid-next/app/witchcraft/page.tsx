import React from 'react';
import Link from 'next/link';
import { Flame, Sparkles, Shield, ArrowRight } from 'lucide-react';
import Navbar from '../../components/layout/navbar';

export const metadata = {
  title: 'Witchcraft | Traditional Craft & Magical Practice — TattvaSangam',
  description: 'Traditional witchcraft, spellwork, herbal magic, and ceremonial practice for spiritual empowerment and manifestation.',
};

export default function WitchcraftPage() {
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
            The Craft
          </span>
          <h1 className="cormorant text-3xl sm:text-5xl lg:text-6xl font-light text-soft tracking-tight leading-tight mb-6">
            Traditional Witchcraft &amp;<br />
            <span className="italic text-gold-300">Sacred Spellcraft</span>
          </h1>
          <p className="inter text-base sm:text-lg text-slate-400 max-w-2xl mx-auto font-light leading-relaxed mb-10">
            The Craft is an ancestral practice of working with natural energies, herbs, candles, and intention to manifest
            change, protection, and spiritual empowerment in alignment with cosmic rhythms.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/learn"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-gold-strong bg-transparent text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:text-gold-500 hover:border-gold-strong transition-colors shadow-luxury hover:shadow-luxury-hover"
            >
              Book Craft Consultation
              <Flame className="w-4 h-4" />
            </Link>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-gold-muted bg-transparent text-slate-400 inter text-xs font-medium uppercase tracking-wider hover:text-gold-300 hover:border-gold-strong transition-colors"
            >
              Spell Kits & Ritual Tools
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Witchcraft Foundations Grid */}
      <section className="px-6 sm:px-8 lg:px-12 py-24 border-y border-gold-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="kicker inline-block mb-4">
              Craft Protocols
            </span>
            <h2 className="cormorant text-3xl sm:text-4xl font-light text-soft mb-4 tracking-tight">
              The Witchcraft Foundations
            </h2>
            <p className="inter text-sm text-slate-500 font-light max-w-2xl mx-auto leading-relaxed">
              Spellwork, herbal magic, candle craft, and ceremonial practice — each a complete magical system.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Spellwork & Manifestation',
                tagline: 'Intentional Magical Practice',
                description:
                  'Working with candle magic, herb bundles, crystal grids, and spoken intention to manifest desired outcomes in alignment with lunar and planetary timing.',
                icon: Flame,
              },
              {
                title: 'Herbal Magic & Botanical Craft',
                tagline: 'Plant Spirit Allies',
                description:
                  'Traditional herbal correspondences for protection, attraction, banishing, and healing — working with the living spirit of roots, leaves, and resins.',
                icon: Sparkles,
              },
              {
                title: 'Ceremonial & Ritual Practice',
                tagline: 'Sacred Circle & Magical Tools',
                description:
                  'Casting sacred circles, conjuring elemental quarters, and working with athames, wands, chalices, and pentacles in formal ritual structure.',
                icon: Shield,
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
              Commission Your Spellwork
            </h2>
            <p className="inter text-sm text-slate-500 font-light mb-8 leading-relaxed">
              Request a custom spell, ritual kit, or craft consultation tailored to your specific intention and astrological timing.
            </p>
            <Link
              href="/learn"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border border-gold-strong bg-transparent text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:text-gold-500 hover:border-gold-strong transition-colors shadow-luxury hover:shadow-luxury-hover"
            >
              Book Craft Consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
