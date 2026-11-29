import React from 'react';
import Link from 'next/link';
import { Compass, Sparkles, Shield, ArrowRight } from 'lucide-react';
import Navbar from '../../components/layout/navbar';

export const metadata = {
  title: 'Vastu Shastra | Sacred Spatial Architecture — TattvaSangam',
  description: 'Classical Vastu Shastra consultation, directional alignment, and spatial harmony for homes and sacred spaces.',
};

export default function VastuPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#080B18] text-[#F1E9D8] font-sans antialiased selection:bg-gold-400 selection:text-ink-950">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 sm:px-8 lg:px-12 py-24 sm:py-32">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-gold-400/10 blur-[128px]" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-stone-800/10 blur-[128px]" />
        </div>

        <div className="max-w-5xl mx-auto text-center">
          <span className="kicker inline-block mb-4">
            Pillar • Vastu Shastra
          </span>
          <h1 className="cormorant text-3xl sm:text-5xl lg:text-6xl font-light text-soft tracking-tight leading-tight mb-6">
            Sacred Spatial &amp;<br />
            <span className="italic text-gold-300">Architecture of Harmony</span>
          </h1>
          <p className="inter text-base sm:text-lg text-slate-400 max-w-2xl mx-auto font-light leading-relaxed mb-10">
            Vastu Shastra is the ancient science of spatial alignment — harmonizing your living and working spaces with the
            five elements (Pancha Bhuta) and cardinal directions to attract prosperity, health, and peace.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/learn"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-gold-strong bg-transparent text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:text-gold-500 hover:border-gold-strong transition-colors shadow-luxury hover:shadow-luxury-hover"
            >
              Book Vastu Consultation
              <Compass className="w-4 h-4" />
            </Link>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-gold-muted bg-transparent text-slate-400 inter text-xs font-medium uppercase tracking-wider hover:text-gold-300 hover:border-gold-strong transition-colors"
            >
              Vastu Yantras & Remedies
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Vastu Foundations Grid */}
      <section className="px-6 sm:px-8 lg:px-12 py-24 border-y border-gold-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="kicker inline-block mb-4">
              Directional Science
            </span>
            <h2 className="cormorant text-3xl sm:text-4xl font-light text-soft mb-4 tracking-tight">
              The Vastu Foundations
            </h2>
            <p className="inter text-sm text-slate-500 font-light max-w-2xl mx-auto leading-relaxed">
              Directions, elements, energy zones, and spatial remedies — each a complete Vastu protocol.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Five Elements (Pancha Bhuta)',
                tagline: 'Earth, Water, Fire, Air, Ether',
                description:
                  'Every direction and zone in your space is governed by one of the five elements. Balancing them creates harmony between the built environment and natural forces.',
                icon: Shield,
              },
              {
                title: 'Cardinal Direction Alignment',
                tagline: 'Entrance, Kitchen, Bedroom, Pooja Room',
                description:
                  'The main entrance (Brahmasthana), kitchen in the southeast (Agneya), master bedroom in the southwest (Nairutya), and pooja room in the northeast (Ishanya) each carry specific energetic prescriptions.',
                icon: Compass,
              },
              {
                title: 'Vastu Remedies & Yantras',
                tagline: 'Energetic Corrections Without Demolition',
                description:
                  'When structural changes are not possible, Vastu doshas are corrected using directional yantras, mirrors, crystals, and elemental placements to restore energy flow.',
                icon: Sparkles,
              },
            ].map((item, idx) => (
              <article
                key={item.title}
                className="glass-panel rounded-2xl p-8 border-gold-muted hover:border-gold-strong transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-gold-300/10 flex items-center justify-center mb-6 group-hover:text-gold-500 transition-colors">
                  <item.icon className="w-5 h-5 text-gold-300 group-hover:text-gold-500 transition-colors" />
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
              Align Your Space with Vastu
            </h2>
            <p className="inter text-sm text-slate-500 font-light mb-8 leading-relaxed">
              Receive a personalized Vastu analysis of your home or office with directional remedies and consecrated yantra recommendations.
            </p>
            <Link
              href="/learn"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border border-gold-strong bg-transparent text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:text-gold-500 hover:border-gold-strong transition-colors shadow-luxury hover:shadow-luxury-hover"
            >
              Book Vastu Consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
