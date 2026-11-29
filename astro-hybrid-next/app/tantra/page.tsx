import React from 'react';
import Link from 'next/link';
import { Flame, Sparkles, Eye, ArrowRight } from 'lucide-react';
import Navbar from '../../components/layout/navbar';
import SriYantraViewer from './SriYantraViewer';

export const metadata = {
  title: 'Tantra | Kundalini, Sri Yantra & Non-Dual Shakta — TattvaSangam',
  description: 'Authentic Shakta Tantra, Kundalini physiology, Sri Yantra sacred geometry, and non-dual Kaula wisdom.',
};

export default function TantraPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#080B18] text-[#F1E9D8] font-sans antialiased selection:bg-gold-400 selection:text-ink-950">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 sm:px-8 lg:px-12 py-24 sm:py-32">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-purple-400/10 blur-[128px]" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-red-400/10 blur-[128px]" />
        </div>

        <div className="max-w-5xl mx-auto text-center">
          <span className="kicker inline-block mb-4">
            Pillar II • Shakta Tantra
          </span>
          <h1 className="cormorant text-3xl sm:text-5xl lg:text-6xl font-light text-soft tracking-tight leading-tight mb-6">
            Somatic Alchemy &amp;<br />
            <span className="italic text-gold-300">The Coiled Serpent Fire</span>
          </h1>
          <p className="inter text-base sm:text-lg text-slate-400 max-w-2xl mx-auto font-light leading-relaxed mb-10">
            Far from modern distortions, traditional Tantra is an uncompromising technology of consciousness — uniting the physical body, the subtle nadi nervous matrix, and geometric acoustics to transmute dense material reality into luminous Shiva-Shakti awareness.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="#chakras"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-gold-strong bg-transparent text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:text-gold-500 hover:border-gold-strong transition-colors shadow-luxury hover:shadow-luxury-hover"
            >
              Shat-Chakra System
              <Sparkles className="w-4 h-4" />
            </Link>
            <Link
              href="/learn"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-gold-muted bg-transparent text-slate-400 inter text-xs font-medium uppercase tracking-wider hover:text-gold-300 hover:border-gold-strong transition-colors"
            >
              Apply for Sadhana Guidance
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Tantra Foundations Grid */}
      <section className="px-6 sm:px-8 lg:px-12 py-24 border-y border-gold-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="kicker inline-block mb-4">
              Lineage Protocols
            </span>
            <h2 className="cormorant text-3xl sm:text-4xl font-light text-soft mb-4 tracking-tight">
              The Tantric Foundations
            </h2>
            <p className="inter text-sm text-slate-500 font-light max-w-2xl mx-auto leading-relaxed">
              Kundalini nadis, Sri Yantra geometry, bija sounds, and non-dual Kaula wisdom.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Kundalini & Nadi Networks',
                tagline: 'Somatic Neuro-Energetic Architecture',
                description:
                  'Seventy-two thousand nadis permeate the physical organism. Sushumna Nadi ascends the spinal axis flanked by Ida (lunar cooling) and Pingala (solar heating). Kundalini Shakti uncoils and ascends through the central axis.',
                icon: Flame,
              },
              {
                title: 'Yantra Geometry & Bija Sounds',
                tagline: 'Sonic Crystallization of Sacred Form',
                description:
                  'Yantra and mantra are strictly identical — mantra is auditory vibration crystallized into geometric form. The Bindu is the dimensionless source; triangles signify Shakti and Shiva; the Bhupura grounds current into earth.',
                icon: Sparkles,
              },
              {
                title: 'Vamachara & Non-Dual Transmutation',
                tagline: 'The Left-Hand Path',
                description:
                  'The Left-Hand Path turns orthodoxy on its head — because supreme Shiva is omnipresent, nothing in creation is intrinsically impure. Poison is transmuted into nectar through non-dual integration.',
                icon: Eye,
              },
            ].map((item, idx) => (
              <article
                key={item.title}
                className="glass-panel rounded-2xl p-8 border-gold-muted hover:border-gold-strong transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-purple-400/10 flex items-center justify-center mb-6 group-hover:bg-purple-400 group-hover:text-ink-950 transition-colors">
                  <item.icon className="w-5 h-5 text-purple-400 group-hover:text-ink-950 transition-colors" />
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

      {/* Sri Yantra Viewer */}
      <section className="px-6 sm:px-8 lg:px-12 py-24">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="kicker inline-block mb-4">
              Sacred Geometry
            </span>
            <h2 className="cormorant text-3xl sm:text-4xl font-light text-soft mb-4 tracking-tight">
              Sri Yantra Contemplative Chamber
            </h2>
            <p className="inter text-sm text-slate-500 font-light max-w-2xl mx-auto leading-relaxed">
              Contemplative exploration of the supreme Sri Yantra — nine interlocking triangles radiating from the Maha Bindu.
            </p>
          </div>

          <div className="glass-panel rounded-2xl overflow-hidden border-gold-muted flex justify-center py-12">
            <SriYantraViewer />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 sm:px-8 lg:px-12 py-24">
        <div className="max-w-3xl mx-auto">
          <div className="glass-panel-strong rounded-2xl p-8 sm:p-12 text-center border-gold-muted">
            <h2 className="cormorant text-2xl sm:text-3xl font-light text-soft mb-4 tracking-tight">
              Initiate a Tantric Consultation
            </h2>
            <p className="inter text-sm text-slate-500 font-light mb-8 leading-relaxed">
              Submit your sadhana inquiry, nadi evaluation petition, or non-dual guidance request to the authentic lineage circle.
            </p>
            <Link
              href="/consultation?service=tantra-guidance"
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
