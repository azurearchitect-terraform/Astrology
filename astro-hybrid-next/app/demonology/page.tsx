import React from 'react';
import Link from 'next/link';
import { BookOpen, Shield, Eye, Info, ArrowRight } from 'lucide-react';
import Navbar from '../../components/layout/navbar';
import SigilChalcographyViewer from './SigilChalcographyViewer';

export const metadata = {
  title: 'Demonology | Historical Grimoiric Taxonomy & Shadow Work — TattvaSangam',
  description: 'Scholarly examination of early modern Goetic hierarchies and Jungian psychological shadow integration.',
};

export default function DemonologyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#080B18] text-[#F1E9D8] font-sans antialiased selection:bg-gold-400 selection:text-ink-950">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 sm:px-8 lg:px-12 py-24 sm:py-32">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-slate-700/10 blur-[128px]" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-stone-800/10 blur-[128px]" />
        </div>

        <div className="max-w-5xl mx-auto text-center">
          <span className="kicker inline-block mb-4">
            Pillar III • Grimoiric Taxonomy
          </span>
          <h1 className="cormorant text-3xl sm:text-5xl lg:text-6xl font-light text-soft tracking-tight leading-tight mb-6">
            Noetic Hierarchies &amp;<br />
            <span className="italic text-gold-300">The Architecture of the Shadow</span>
          </h1>
          <p className="inter text-base sm:text-lg text-slate-400 max-w-2xl mx-auto font-light leading-relaxed mb-10">
            Approached through academic historiography and Jungian depth psychology, early modern demonological treatises reveal the Western psyche’s attempt to map, classify, and consciously integrate autonomous instinctual complexes.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="#archive"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-gold-strong bg-transparent text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:text-gold-500 hover:border-gold-strong transition-colors shadow-luxury hover:shadow-luxury-hover"
            >
              Historical Goetic Archive
              <BookOpen className="w-4 h-4" />
            </Link>
            <Link
              href="/learn"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-gold-muted bg-transparent text-slate-400 inter text-xs font-medium uppercase tracking-wider hover:text-gold-300 hover:border-gold-strong transition-colors"
            >
              Archival Research Inquiry
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Academic Curatorial Position */}
      <section className="px-6 sm:px-8 lg:px-12 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="glass-panel-strong rounded-2xl p-8 sm:p-12 border-gold-muted">
            <span className="inter text-[10px] font-bold uppercase tracking-wider text-gold-400 mb-3 block">
              Academic Curatorial Position
            </span>
            <p className="inter text-sm text-slate-400 font-light leading-relaxed mb-6">
              This gallery treats grimoiric literature (including the Pseudomonarchia Daemonum and Ars Goetia) exclusively as historical documents, cognitive maps of early modern anxieties, and archetypes of human subconscious drive — expressly rejecting sensationalism and refusing invitations to practical evocation.
            </p>
          </div>
        </div>
      </section>

      {/* Foundations Grid */}
      <section className="px-6 sm:px-8 lg:px-12 py-24 border-y border-gold-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="kicker inline-block mb-4">
              Foundations
            </span>
            <h2 className="cormorant text-3xl sm:text-4xl font-light text-soft mb-4 tracking-tight">
              The Demonological Foundations
            </h2>
            <p className="inter text-sm text-slate-500 font-light max-w-2xl mx-auto leading-relaxed">
              Goetic hierarchy, talismanic seals, and depth shadow work — each a complete archival protocol.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Goetic Hierarchy & Taxonomy',
                tagline: 'Renaissance Subconscious Commonwealth',
                description:
                  'Late Renaissance taxonomists categorized seventy-two primary spirits with political ranks, planetary metals, cardinal directions, and legion tallies — a feudal mirror of the human subconscious.',
                icon: BookOpen,
              },
              {
                title: 'Talismanic Seals & Consecration',
                tagline: 'The Geometry of the Magic Circle',
                description:
                  'The Solomonic circle and Triangle of Art establish strict ontological boundaries between observer and entity, fortified by planetary metals and astrological timing.',
                icon: Shield,
              },
              {
                title: 'Shadow Work & Depth Integration',
                tagline: 'Jungian Archetypal Synthesis',
                description:
                  'Historical demons are externalized projections of autonomous complexes. Shadow integration names, contains, and reintegrates disowned fragments of the self.',
                icon: Eye,
              },
            ].map((item, idx) => (
              <article
                key={item.title}
                className="glass-panel rounded-2xl p-8 border-gold-muted hover:border-gold-strong transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-slate-700/10 flex items-center justify-center mb-6 group-hover:bg-slate-700 group-hover:text-ink-950 transition-colors">
                  <item.icon className="w-5 h-5 text-slate-400 group-hover:text-ink-950 transition-colors" />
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

      {/* Sigil Chalcography Viewer */}
      <section id="archive" className="px-6 sm:px-8 lg:px-12 py-24">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="kicker inline-block mb-4">
              Archival Taxonomy
            </span>
            <h2 className="cormorant text-3xl sm:text-4xl font-light text-soft mb-4 tracking-tight">
              Historical Goetic Archive
            </h2>
            <p className="inter text-sm text-slate-500 font-light max-w-2xl mx-auto leading-relaxed">
              Examine grimoiric entities, planetary ranks, metal correspondences, and Jungian shadow deconstructions.
            </p>
          </div>

          <div className="glass-panel rounded-2xl overflow-hidden border-gold-muted flex justify-center py-12">
            <SigilChalcographyViewer />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 sm:px-8 lg:px-12 py-24">
        <div className="max-w-3xl mx-auto">
          <div className="glass-panel-strong rounded-2xl p-8 sm:p-12 text-center border-gold-muted">
            <h2 className="cormorant text-2xl sm:text-3xl font-light text-soft mb-4 tracking-tight">
              Submit an Archival Inquiry
            </h2>
            <p className="inter text-sm text-slate-500 font-light mb-8 leading-relaxed">
              Direct inquiries to our historical grimoiric research fellows and depth-psychology integration advisors.
            </p>
            <Link
              href="/learn"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border border-gold-strong bg-transparent text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:text-gold-500 hover:border-gold-strong transition-colors shadow-luxury hover:shadow-luxury-hover"
            >
              Contact Research
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
