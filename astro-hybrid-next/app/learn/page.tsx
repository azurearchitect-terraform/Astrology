import React from 'react';
import Link from 'next/link';
import { Compass, Sparkles, Shield, Flame, Moon, ArrowRight } from 'lucide-react';
import Navbar from '../../components/layout/navbar';

export const metadata = {
  title: 'Learn & Consultations | Sacred Teachings & Spiritual Guidance — TattvaSangam',
  description: 'Book consultations, explore teachings, and deepen your spiritual practice with TattvaSangam\'s authentic lineage protocols.',
};

export default function LearnPage() {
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
            Sacred Teachings • Guidance
          </span>
          <h1 className="cormorant text-3xl sm:text-5xl lg:text-6xl font-light text-soft tracking-tight leading-tight mb-6">
            Learn the Craft &amp;<br />
            <span className="italic text-gold-300">Book Your Consultation</span>
          </h1>
          <p className="inter text-base sm:text-lg text-slate-400 max-w-2xl mx-auto font-light leading-relaxed mb-10">
            From Vedic astrology to Tantric sadhana, from Hoodoo rootwork to Tarot divination — book a live consultation
            with a practitioner versed in authentic lineage protocol and sacred timing.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/consultation?service=kundli-consultation"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-gold-strong bg-transparent text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:text-gold-500 hover:border-gold-strong transition-colors shadow-luxury hover:shadow-luxury-hover"
            >
              Book a Consultation
              <Compass className="w-4 h-4" />
            </Link>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-gold-muted bg-transparent text-slate-400 inter text-xs font-medium uppercase tracking-wider hover:text-gold-300 hover:border-gold-strong transition-colors"
            >
              Browse Sacred Treasury
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Consultation Services Grid */}
      <section className="px-6 sm:px-8 lg:px-12 py-24 border-y border-gold-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="kicker inline-block mb-4">
              Consultation Offerings
            </span>
            <h2 className="cormorant text-3xl sm:text-4xl font-light text-soft mb-4 tracking-tight">
              Spiritual Consultations
            </h2>
            <p className="inter text-sm text-slate-500 font-light max-w-2xl mx-auto leading-relaxed">
              Live guidance across all six pillars — each session prepared under authentic astrological timing.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Vedic Kundli Consultation (60 min)',
                tagline: 'Birth Chart & Dasha Timing',
                description:
                  'One-on-one Vedic astrology reading covering Janam Kundli (D1), Vimshottari Dasha, shadbala strengths, doshas, and prescribed remedies. Birth date, time, and place required.',
                icon: Compass,
                price: '₹11,000 / $132',
                serviceId: 'kundli-consultation',
              },
              {
                title: 'Tarot Reading (45 min)',
                tagline: 'Divination & Life Guidance',
                description:
                  'Clarity on love, career, and life path through authentic Tarot card reading — revealing hidden patterns and karmic cycles.',
                icon: Moon,
                price: '₹5,500 / $66',
                serviceId: 'tarot-reading',
              },
              {
                title: 'Vastu Shastra Consultation',
                tagline: 'Spatial Harmony & Direction',
                description:
                  'Harmonize your living and working spaces with the five elements and cardinal directions to attract prosperity, health, and peace.',
                icon: Sparkles,
                price: '₹8,000 / $96',
                serviceId: 'vastu-consultation',
              },
              {
                title: 'Tantric Sadhana Guidance',
                tagline: 'Kundalini & Non-Dual Path',
                description:
                  'Guidance on mantra initiation, deity work, chakra alignment, and non-dual Shakta sadhana protocols under authentic lineage.',
                icon: Flame,
                price: '₹15,000 / $180',
                serviceId: 'tantra-guidance',
              },
              {
                title: 'Hoodoo Rootwork Consultation',
                tagline: 'Southern Conjure Practice',
                description:
                  'Custom mojo hand prescription, ancestor altar rectification, uncrossing, and spiritual cleansing protocols.',
                icon: Shield,
                price: '₹7,000 / $84',
                serviceId: 'hoodoo-consultation',
              },
              {
                title: 'Custom Consecration Commission',
                tagline: 'Energized Relics & Talismans',
                description:
                  'Submit your birth data or spiritual intention for a personalized consecration prescription — yantras, gemstones, rudraksha, and ritual kits.',
                icon: ArrowRight,
                price: 'By quotation',
                serviceId: 'custom-consecration',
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
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="cormorant text-lg font-medium text-gold-300">
                    {item.price}
                  </span>
                </div>
                <Link
                  href={`/consultation?service=${item.serviceId}`}
                  className="inter text-[10px] font-bold uppercase tracking-wider text-gold-400 hover:text-gold-300 inline-flex items-center gap-1 transition-colors"
                >
                  Book Session
                  <span className="w-3 h-3 group-hover:translate-x-1 transition-transform">{'→'}</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="px-6 sm:px-8 lg:px-12 py-24">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="kicker inline-block mb-4">
              Sacred Process
            </span>
            <h2 className="cormorant text-2xl sm:text-3xl font-light text-soft mb-6 tracking-tight">
              How Consultations Work
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                title: 'Choose Your Service',
                body: 'Select from Vedic astrology, Tarot, Vastu, Tantra, Hoodoo, or custom consecration.',
              },
              {
                step: '02',
                title: 'Provide Your Details',
                body: 'Share birth data, intention, or questions for your personalized consultation.',
              },
              {
                step: '03',
                title: 'Receive Your Reading',
                body: 'Live session under authentic astrological timing with recording and remedies.',
              },
            ].map((item, idx) => (
              <div
                key={item.step}
                className="glass-panel rounded-2xl p-6 text-center border-gold-muted"
              >
                <span className="cormorant text-xl font-light text-gold-300 mb-3 block">
                  {item.step}
                </span>
                <h4 className="cormorant text-lg font-light text-soft mb-2 tracking-tight">
                  {item.title}
                </h4>
                <p className="inter text-xs text-slate-500 font-light leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
