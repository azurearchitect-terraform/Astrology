import React from 'react';
import Link from 'next/link';
import { Headphones, Sparkles, Wind, Moon, ArrowRight } from 'lucide-react';
import Navbar from '../../components/layout/navbar';
import MeditationChamber from './MeditationChamber';

export const metadata = {
  title: 'Free Meditations | 432 Hz Sound Bath, Pranayama & Yoga Nidra — TattvaSangam',
  description: 'Free authentic guided meditations, interactive 432 Hz sound bath, animated pranayama visualizer, and contemplative practices.',
};

export default function FreeMeditationsPage() {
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
            Pillar VI • Sacred Sound & Pranayama
          </span>
          <h1 className="cormorant text-3xl sm:text-5xl lg:text-6xl font-light text-soft tracking-tight leading-tight mb-6">
            Pranic Stillness &amp;<br />
            <span className="italic text-gold-300">The Inner Sanctuary</span>
          </h1>
          <p className="inter text-base sm:text-lg text-slate-400 max-w-2xl mx-auto font-light leading-relaxed mb-10">
            True meditation is not the violent suppression of thought, but the effortless dissolution of the false observer into unconditioned luminous awareness. Access free harmonic 432 Hz sound baths, pranic breathwork visualizers, and classical contemplative lineages.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="#chamber"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-gold-strong bg-transparent text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:text-gold-500 hover:border-gold-strong transition-colors shadow-luxury hover:shadow-luxury-hover"
            >
              Enter Meditation Chamber
              <Headphones className="w-4 h-4" />
            </Link>
            <Link
              href="/learn"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-gold-muted bg-transparent text-slate-400 inter text-xs font-medium uppercase tracking-wider hover:text-gold-300 hover:border-gold-strong transition-colors"
            >
              Explore Neuro-Acoustics
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Meditation Foundations Grid */}
      <section className="px-6 sm:px-8 lg:px-12 py-24 border-y border-gold-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="kicker inline-block mb-4">
              Contemplative Protocols
            </span>
            <h2 className="cormorant text-3xl sm:text-4xl font-light text-soft mb-4 tracking-tight">
              The Meditative Foundations
            </h2>
            <p className="inter text-sm text-slate-500 font-light max-w-2xl mx-auto leading-relaxed">
              432 Hz neuro-acoustics, pranayama bio-hacking, and Yoga Nidra theta healing.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: '432 Hz Neuro-Acoustics',
                tagline: 'Harmonic Geometry in Vibrational Physics',
                description:
                  'Classical acoustic calibration to A=432 Hz stimulates the vagus nerve, prompting a shift from sympathetic fight-or-flight into parasympathetic rest-and-digest. Solfeggio tones calm erratic neural oscillations into alpha and theta rhythms.',
                icon: Sparkles,
              },
              {
                title: 'Pranayama Bio-Hacking',
                tagline: 'Conscious Breath as Master Switch',
                description:
                  'Box breathing (Sama Vritti) stabilizes heart rate variability during crisis. Alternate nostril breathing balances hemisphericity across the left (cooling/receptive) and right (solar/active) autonomic channels.',
                icon: Wind,
              },
              {
                title: 'Yoga Nidra Theta Healing',
                tagline: 'Conscious Sleep at the Borderland',
                description:
                  'Yoga Nidra is an awakened dreamless state where the body sleeps while awareness remains luminously alert. Twenty minutes equals three hours of deep restorative sleep, unraveling deep psychosomatic conditioning.',
                icon: Moon,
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

      {/* Meditation Chamber */}
      <section id="chamber" className="px-6 sm:px-8 lg:px-12 py-24">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="kicker inline-block mb-4">
              Interactive Chamber
            </span>
            <h2 className="cormorant text-3xl sm:text-4xl font-light text-soft mb-4 tracking-tight">
              Meditation Chamber
            </h2>
            <p className="inter text-sm text-slate-500 font-light max-w-2xl mx-auto leading-relaxed">
              Interactive 432 Hz sound bath, animated pranayama visualizer, and contemplative practices freely available to all seekers.
            </p>
          </div>

          <div className="glass-panel rounded-2xl overflow-hidden border-gold-muted flex justify-center py-12">
            <MeditationChamber />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 sm:px-8 lg:px-12 py-24">
        <div className="max-w-3xl mx-auto">
          <div className="glass-panel-strong rounded-2xl p-8 sm:p-12 text-center border-gold-muted">
            <h2 className="cormorant text-2xl sm:text-3xl font-light text-soft mb-4 tracking-tight">
              Join the Silent Circle
            </h2>
            <p className="inter text-sm text-slate-500 font-light mb-8 leading-relaxed">
              Receive weekly guided audio transmissions, live full moon meditation invites, and answers to your personal contemplative practice.
            </p>
            <Link
              href="/learn"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border border-gold-strong bg-transparent text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:text-gold-500 hover:border-gold-strong transition-colors shadow-luxury hover:shadow-luxury-hover"
            >
              Join the Circle
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
