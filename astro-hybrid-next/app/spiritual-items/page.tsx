import React from 'react';
import Link from 'next/link';
import { Gem, Flame, Shield, Sparkles, ArrowRight } from 'lucide-react';
import Navbar from '../../components/layout/navbar';
import ApothecaryExplorer from './ApothecaryExplorer';

export const metadata = {
  title: 'Spiritual Items | Consecrated Relics, Yantras & Navaratna — TattvaSangam',
  description: 'Authentic consecrated esoteric relics: Meru Sri Yantras, certified Nepal Rudraksha, untreated Navaratna gemstones, and ceremonial smudges.',
};

export default function SpiritualItemsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#080B18] text-[#F1E9D8] font-sans antialiased selection:bg-gold-400 selection:text-ink-950">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 sm:px-8 lg:px-12 py-24 sm:py-32">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-emerald-400/10 blur-[128px]" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-stone-800/10 blur-[128px]" />
        </div>

        <div className="max-w-5xl mx-auto text-center">
          <span className="kicker inline-block mb-4">
            Pillar V • Consecrated Relics
          </span>
          <h1 className="cormorant text-3xl sm:text-5xl lg:text-6xl font-light text-soft tracking-tight leading-tight mb-6">
            Living Talismans &amp;<br />
            <span className="italic text-gold-300">Sacred Consecrated Relics</span>
          </h1>
          <p className="inter text-base sm:text-lg text-slate-400 max-w-2xl mx-auto font-light leading-relaxed mb-10">
            A physical object becomes a spiritual instrument only when awakened through genuine consecration. We curate certified untreated gemstones, hand-cast sacred geometry yantras, wildcrafted Himalayan rudraksha, and ritual botanicals infused with authentic lineage shakti.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-gold-strong bg-transparent text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:text-gold-500 hover:border-gold-strong transition-colors shadow-luxury hover:shadow-luxury-hover"
            >
              Explore Consecrated Treasury
              <Gem className="w-4 h-4" />
            </Link>
            <Link
              href="/learn"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-gold-muted bg-transparent text-slate-400 inter text-xs font-medium uppercase tracking-wider hover:text-gold-300 hover:border-gold-strong transition-colors"
            >
              Commission Custom Consecration
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Spiritual Items Foundations Grid */}
      <section className="px-6 sm:px-8 lg:px-12 py-24 border-y border-gold-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="kicker inline-block mb-4">
              Sacred Categories
            </span>
            <h2 className="cormorant text-3xl sm:text-4xl font-light text-soft mb-4 tracking-tight">
              The Relic Foundations
            </h2>
            <p className="inter text-sm text-slate-500 font-light max-w-2xl mx-auto leading-relaxed">
              Consecrated yantras, rudraksha malas, planetary gemstones, and sacred botanicals.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Consecrated Yantras',
                tagline: 'Sacred Geometry & Divine Architecture',
                description:
                  'Hand-cast Meru Sri Yantras and talismanic geometric forms, awakened through Prana Pratishtha — the establishment of cosmic life-breath within material vessels.',
                icon: Sparkles,
              },
              {
                title: 'Certified Rudraksha Malas',
                tagline: 'Nepalese Sacred Beads',
                description:
                  'Authentic 5-mukhi and multi-faced rudraksha from Nepal, consecrated with Guru mantra before shipping. Each bead corresponds to a specific planetary deity and spiritual office.',
                icon: Gem,
              },
              {
                title: 'Planetary Gemstones',
                tagline: 'Ratna Shastra Prescription',
                description:
                  '100% unheated, certified natural Navaratna gemstones mounted in planetary metals. Open-back mounting for direct skin contact at the corresponding finger meridian.',
                icon: Shield,
              },
            ].map((item, idx) => (
              <article
                key={item.title}
                className="glass-panel rounded-2xl p-8 border-gold-muted hover:border-gold-strong transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-emerald-400/10 flex items-center justify-center mb-6 group-hover:bg-emerald-400 group-hover:text-ink-950 transition-colors">
                  <item.icon className="w-5 h-5 text-emerald-400 group-hover:text-ink-950 transition-colors" />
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
                  href="/shop"
                  className="inter text-[10px] font-bold uppercase tracking-wider text-gold-400 hover:text-gold-300 inline-flex items-center gap-1 transition-colors"
                >
                  Explore
                  <span className="w-3 h-3 group-hover:translate-x-1 transition-transform">{'→'}</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Apothecary Explorer */}
      <section className="px-6 sm:px-8 lg:px-12 py-24">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="kicker inline-block mb-4">
              Sacred Treasury
            </span>
            <h2 className="cormorant text-3xl sm:text-4xl font-light text-soft mb-4 tracking-tight">
              Consecrated Relics & Materia Magica
            </h2>
            <p className="inter text-sm text-slate-500 font-light max-w-2xl mx-auto leading-relaxed">
              Filter through our certified collection of Yantras, Rudraksha, Navaratna gems, wildcrafted smudges, and ceremonial bowls — each with origin verification.
            </p>
          </div>

          <div className="glass-panel rounded-2xl overflow-hidden border-gold-muted py-12">
            <ApothecaryExplorer />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 sm:px-8 lg:px-12 py-24">
        <div className="max-w-3xl mx-auto">
          <div className="glass-panel-strong rounded-2xl p-8 sm:p-12 text-center border-gold-muted">
            <h2 className="cormorant text-2xl sm:text-3xl font-light text-soft mb-4 tracking-tight">
              Commission an Energized Relic
            </h2>
            <p className="inter text-sm text-slate-500 font-light mb-8 leading-relaxed">
              Submit your astrological birth data or specific spiritual intention to receive a personalized consecration prescription.
            </p>
            <Link
              href="/consultation?service=custom-consecration"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border border-gold-strong bg-transparent text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:text-gold-500 hover:border-gold-strong transition-colors shadow-luxury hover:shadow-luxury-hover"
            >
              Book a Consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
