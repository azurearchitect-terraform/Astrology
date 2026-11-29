import React from 'react';
import Link from 'next/link';
import { Compass, Sun, Moon, Clock, ArrowRight } from 'lucide-react';
import Navbar from '../../components/layout/navbar';
import PlanetaryHoursDial from './PlanetaryHoursDial';

export const metadata = {
  title: 'Astrology | Horoscopes, Kundli & Planetary Hours — TattvaSangam',
  description: 'Classical Vedic astrology, horoscopes, Kundli charts, and planetary hour calculations. Where Ancient Wisdom Meets Cosmic Consciousness.',
};

export default function AstrologyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#080B18] text-[#F1E9D8] font-sans antialiased selection:bg-gold-400 selection:text-ink-950">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 sm:px-8 lg:px-12 py-24 sm:py-32">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-gold-400/10 blur-[128px]" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-purple-400/10 blur-[128px]" />
        </div>

        <div className="max-w-5xl mx-auto text-center">
          <span className="kicker inline-block mb-4">
            Pillar I • Classical Astrology
          </span>
          <h1 className="cormorant text-3xl sm:text-5xl lg:text-6xl font-light text-soft tracking-tight leading-tight mb-6">
            Celestial Geometry &amp;<br />
            <span className="italic text-gold-300">The Architecture of Fate</span>
          </h1>
          <p className="inter text-base sm:text-lg text-slate-400 max-w-2xl mx-auto font-light leading-relaxed mb-10">
            Before astrology became tabloid fortune-telling, it was the supreme mathematical science of antiquity — the Hermetic language through which revolving planetary spheres projected archetype, temperament, and Kairos into the mortal realm.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="#planetary-hours"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-gold-strong bg-transparent text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:text-gold-500 hover:border-gold-strong transition-colors shadow-luxury hover:shadow-luxury-hover"
            >
              Planetary Hour Calculator
              <Compass className="w-4 h-4" />
            </Link>
            <Link
              href="/freekundli"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-gold-muted bg-transparent text-slate-400 inter text-xs font-medium uppercase tracking-wider hover:text-gold-300 hover:border-gold-strong transition-colors"
            >
              Calculate Your Kundli
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Classical Pillars Grid */}
      <section className="px-6 sm:px-8 lg:px-12 py-24 border-y border-gold-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="kicker inline-block mb-4">
              Foundations
            </span>
            <h2 className="cormorant text-3xl sm:text-4xl font-light text-soft mb-4 tracking-tight">
              The Classical Foundations
            </h2>
            <p className="inter text-sm text-slate-500 font-light max-w-2xl mx-auto leading-relaxed">
              Natal blueprints, cardinal angles, electional timing, and synastry — each a complete lineage protocol.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Natal Blueprint & Cardinal Angles',
                tagline: 'The Quadripartite Cross of Incarnation',
                description:
                  'At the precise moment of first independent breath, the eastern horizon severs the celestial vault in two. The Ascendant, Descendant, Midheaven, and Imum Coeli form the foundational tension-cross of human psychological development.',
                icon: Compass,
              },
              {
                title: 'Electional & Talismanic Timing',
                tagline: 'The Science of Seizing Celestial Kairos',
                description:
                  'Every moment possesses an astronomical DNA. By electing an exact moment wherein a target planet resides in its domicile or exaltation, the planetary virtue is captured and affixed into sympathetic metals and stones.',
                icon: Clock,
              },
              {
                title: 'Synastry & Relational Alchemy',
                tagline: 'The Tapestry of Two Destinies',
                description:
                  'When two natal blueprints meet, they create an electromagnetic interference pattern — synastry. Planetary aspects reveal why certain souls ignite instant recognition while others generate friction designed to burn away dross.',
                icon: ArrowRight,
              },
            ].map((item, idx) => (
              <article
                key={item.title}
                className="glass-panel rounded-2xl p-8 border-gold-muted hover:border-gold-strong transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-gold-300/10 flex items-center justify-center mb-6 group-hover:text-gold-500 transition-colors">
                  <item.icon className="w-5 h-5 text-gold-300 group-hover:text-ink-950 transition-colors" />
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
                  Explore
                  <span className="w-3 h-3 group-hover:translate-x-1 transition-transform">{'→'}</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Planetary Hours Calculator */}
      <section id="planetary-hours" className="px-6 sm:px-8 lg:px-12 py-24">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="kicker inline-block mb-4">
              Hermetic Chronos
            </span>
            <h2 className="cormorant text-3xl sm:text-4xl font-light text-soft mb-4 tracking-tight">
              Classical Planetary Hour Calculator
            </h2>
            <p className="inter text-sm text-slate-500 font-light max-w-2xl mx-auto leading-relaxed">
              Calculate the exact classical planetary intelligence governing any temporal window per the Chaldean sequence.
            </p>
          </div>

          <div className="glass-panel rounded-2xl overflow-hidden border-gold-muted">
            <PlanetaryHoursDial />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 sm:px-8 lg:px-12 py-24">
        <div className="max-w-3xl mx-auto">
          <div className="glass-panel-strong rounded-2xl p-8 sm:p-12 text-center border-gold-muted">
            <h2 className="cormorant text-2xl sm:text-3xl font-light text-soft mb-4 tracking-tight">
              Commission an Astrological Synthesis
            </h2>
            <p className="inter text-sm text-slate-500 font-light mb-8 leading-relaxed">
              Submit your natal query, electional timing request, or talismanic blueprint petition to receive an authentic Hermetic reading.
            </p>
            <Link
              href="/consultation?service=kundli-consultation"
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
