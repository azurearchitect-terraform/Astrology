import React from 'react';
import Link from 'next/link';
import { Feather, Heart, Shield, ArrowRight } from 'lucide-react';
import Navbar from '../../components/layout/navbar';
import MojoWorkbench from './MojoWorkbench';

export const metadata = {
  title: 'Hoodoo | Southern Conjure, Rootwork & Ancestor Veneration — TattvaSangam',
  description: 'Traditional Southern conjure, botanical materia medica, ancestor altar protocols, and living mojo hand construction.',
};

export default function HoodooPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#080B18] text-[#F1E9D8] font-sans antialiased selection:bg-gold-400 selection:text-ink-950">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 sm:px-8 lg:px-12 py-24 sm:py-32">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-amber-400/10 blur-[128px]" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-stone-800/10 blur-[128px]" />
        </div>

        <div className="max-w-5xl mx-auto text-center">
          <span className="kicker inline-block mb-4">
            Pillar IV • Southern Conjure
          </span>
          <h1 className="cormorant text-3xl sm:text-5xl lg:text-6xl font-light text-soft tracking-tight leading-tight mb-6">
            Botanical Allies &amp;<br />
            <span className="italic text-gold-300">The Wisdom of the Crossroads</span>
          </h1>
          <p className="inter text-base sm:text-lg text-slate-400 max-w-2xl mx-auto font-light leading-relaxed mb-10">
            Born of African spiritual survival, Indigenous botanical kinship, and European folk grimoiric cross-pollination, Hoodoo is a grounded, pragmatic tradition of working directly with the living spirit in roots, graveyard dirt, waters, and ancestors.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="#curios"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-gold-strong bg-transparent text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:text-gold-500 hover:border-gold-strong transition-colors shadow-luxury hover:shadow-luxury-hover"
            >
              Curio Dictionary
              <Feather className="w-4 h-4" />
            </Link>
            <Link
              href="/learn"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-gold-muted bg-transparent text-slate-400 inter text-xs font-medium uppercase tracking-wider hover:text-gold-300 hover:border-gold-strong transition-colors"
            >
              Request Rootwork Consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Hoodoo Foundations Grid */}
      <section className="px-6 sm:px-8 lg:px-12 py-24 border-y border-gold-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="kicker inline-block mb-4">
              Lineage Protocols
            </span>
            <h2 className="cormorant text-3xl sm:text-4xl font-light text-soft mb-4 tracking-tight">
              The Conjure Foundations
            </h2>
            <p className="inter text-sm text-slate-500 font-light max-w-2xl mx-auto leading-relaxed">
              Botanical materia medica, ancestor altars, and living mojo hands — each a complete rootwork protocol.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Botanical Materia Medica',
                tagline: 'The Living Root & Herbal Kinship',
                description:
                  'Plants and roots are living persons endowed with spiritual temperaments. High John bestows unconquerable fortitude; Five Finger Grass shields five arenas; Master of the Woods compels magistrates to yield.',
                icon: Feather,
              },
              {
                title: 'Ancestor Veneration',
                tagline: 'Cool Water & the Unbroken Line',
                description:
                  'The ancestral altar — clean white cloth, glass of spring water changed every Monday, white candle, and offerings of tobacco or black coffee — is the foundation of all authentic Hoodoo practice.',
                icon: Heart,
              },
              {
                title: 'Mojo Hands & Conjure Bags',
                tagline: 'The Portable Living Spirit',
                description:
                  'A mojo hand — sewn from wool flannel housing roots, lodestones, and personal links — is an ensouled spiritual entity sustained through devotion, secret carriage, and weekly feeding.',
                icon: Shield,
              },
            ].map((item, idx) => (
              <article
                key={item.title}
                className="glass-panel rounded-2xl p-8 border-gold-muted hover:border-gold-strong transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-amber-400/10 flex items-center justify-center mb-6 group-hover:bg-amber-400 group-hover:text-ink-950 transition-colors">
                  <item.icon className="w-5 h-5 text-amber-400 group-hover:text-ink-950 transition-colors" />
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

      {/* Mojo Workbench */}
      <section className="px-6 sm:px-8 lg:px-12 py-24">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="kicker inline-block mb-4">
              Conjure Apparatus
            </span>
            <h2 className="cormorant text-3xl sm:text-4xl font-light text-soft mb-4 tracking-tight">
              Mojo Hand Workbench
            </h2>
            <p className="inter text-sm text-slate-500 font-light max-w-2xl mx-auto leading-relaxed">
              Interactive construction of traditional living mojo hands with curio selection, flannel color, and dressing rituals.
            </p>
          </div>

          <div className="glass-panel rounded-2xl overflow-hidden border-gold-muted flex justify-center py-12">
            <MojoWorkbench />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 sm:px-8 lg:px-12 py-24">
        <div className="max-w-3xl mx-auto">
          <div className="glass-panel-strong rounded-2xl p-8 sm:p-12 text-center border-gold-muted">
            <h2 className="cormorant text-2xl sm:text-3xl font-light text-soft mb-4 tracking-tight">
              Request a Rootwork Consultation
            </h2>
            <p className="inter text-sm text-slate-500 font-light mb-8 leading-relaxed">
              Submit your spiritual inquiry, custom mojo hand request, or ancestral reading petition to an experienced conjure practitioner.
            </p>
            <Link
              href="/consultation?service=hoodoo-consultation"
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
