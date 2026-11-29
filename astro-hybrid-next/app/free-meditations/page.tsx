import React from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Headphones,
  Wind,
  Heart,
  Moon,
  Sun,
  Shield,
  Compass,
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import PillarHero from '../../components/sanctuary/PillarHero';
import SubsectionCard from '../../components/sanctuary/SubsectionCard';
import InquiryForm from '../../components/sanctuary/InquiryForm';
import MeditationChamber from './MeditationChamber';

export const metadata = {
  title: 'Free Meditations Sanctuary | 432 Hz Sound Bath, Pranayama & Yoga Nidra',
  description:
    'Free authentic guided meditations, interactive 432 Hz browser sound bath, animated pranayama breathwork visualizer, and ancient mindfulness protocols.',
};

export default function FreeMeditationsPage() {
  const themeConfig = {
    badgeBg: 'bg-purple-100/90 dark:bg-[#130C26]/60',
    badgeText: 'text-purple-900 dark:text-[#9D72FF]',
    badgeBorder: 'border-purple-300/80 dark:border-[#9D72FF]/40',
    accentGradient:
      'from-purple-700 via-[#9D72FF] to-cyan-500 dark:from-[#9D72FF] dark:via-[#38BDF8] dark:to-purple-300',
    quoteBorder: 'border-purple-300 dark:border-[#9D72FF]/40',
    quoteBg: 'bg-white/80 dark:bg-[#130C26]/70',
    primaryBtnBg: 'bg-purple-700 dark:bg-[#9D72FF]',
    primaryBtnHover: 'hover:bg-purple-800 dark:hover:bg-purple-400',
    primaryBtnText: 'text-white dark:text-[#080512]',
    secondaryBtnBorder: 'border-purple-300 dark:border-[#9D72FF]/40',
    secondaryBtnHover: 'hover:bg-purple-100/60 dark:hover:bg-[#130C26]/50',
    ambientGlow: 'bg-purple-500/20 dark:bg-[#9D72FF]/20',
  };

  const cardTheme = {
    accentBorder: 'border-purple-200/80 dark:border-[#130C26]/80',
    accentBg: 'bg-white/70 dark:bg-[#080512]/50',
    accentText: 'text-purple-800 dark:text-[#9D72FF]',
    iconBg: 'bg-purple-100/90 dark:bg-[#130C26]/60',
    iconColor: 'text-purple-700 dark:text-[#9D72FF]',
  };

  const formTheme = {
    formBg: 'bg-white/80 dark:bg-[#130C26]/70',
    formBorder: 'border-purple-300/80 dark:border-[#9D72FF]/40',
    accentBtnBg: 'bg-purple-700 dark:bg-[#9D72FF]',
    accentBtnHover: 'hover:bg-purple-800 dark:hover:bg-purple-400',
    accentBtnText: 'text-white dark:text-[#080512]',
    focusRing: 'focus:ring-purple-500 dark:focus:ring-[#9D72FF]',
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8FC] dark:bg-[#080512] text-slate-900 dark:text-[#F0F2FA] transition-colors">
      <Navbar />

      {/* Pillar Hero */}
      <PillarHero
        pillarId="free-meditations"
        traditionBadge="Pillar VI • Sacred Sound, Pranayama & Mind Stillness"
        badgeIcon={Headphones}
        title="Pranic Stillness &"
        titleAccent="The Inner Sanctuary"
        leadParagraph="True meditation is not the violent suppression of thought, but the effortless dissolution of the false observer into unconditioned luminous awareness. Access free harmonic 432 Hz sound baths, pranic breathwork visualizers, and classical contemplative lineages freely available to all seekers."
        citationText="When the five senses cease together with the discursive mind, and the intellect itself does not stir—that state the ancient sages call the supreme transition."
        citationSource="Katha Upanishad II.3.10 & Vijnana Bhairava Tantra"
        primaryCtaLabel="Enter Meditation Chamber"
        primaryCtaHref="#chamber"
        secondaryCtaLabel="Explore Neuro-Acoustics"
        secondaryCtaHref="#neuro-acoustics"
        themeConfig={themeConfig}
      />

      {/* Main Architectural Body */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-16 sm:space-y-24">
        {/* Core Interactive Sound Bath & Breathwork Chamber */}
        <section id="chamber" className="scroll-mt-20">
          <MeditationChamber />
        </section>

        {/* Subsection 1: Neuro-Acoustics of 432 Hz */}
        <SubsectionCard
          id="neuro-acoustics"
          title="The Neuro-Acoustics of 432 Hz and Solfeggio Resonance"
          tagline="Harmonic Geometry in Pure Vibrational Physics"
          icon={Sparkles}
          layoutVariant="split"
          paragraphs={[
            "Modern concert pitch was standardized to A=440 Hz in the mid-20th century, creating an aggressive, brilliant tension designed for large orchestral halls. In contrast, classical acoustic traditions (from Verdi to Himalayan sound healers) calibrated instruments to A=432 Hz.",
            "432 Hz mathematically mirrors the golden ratio (Phi) and the organic frequencies found in natural water molecular clustering. When acoustic waves at 432 Hz reach the cochlea, they stimulate the vagus nerve, prompting a rapid shift from sympathetic fight-or-flight into parasympathetic rest-and-digest.",
            "Solfeggio frequencies—such as 528 Hz (the 'Miracle Tone') and 639 Hz (Interpersonal Coherence)—generate coherent cymatic geometries that calm erratic neural oscillations into steady alpha and theta brainwave rhythms.",
          ]}
          metadataList={[
            { label: 'Fundamental Tuning', value: 'A = 432 Hz (Natural Solfeggio)' },
            { label: 'Brainwave Target', value: 'Theta (4–8 Hz) & Alpha (8–12 Hz)' },
            { label: 'Vagal Activation', value: 'Parasympathetic Heart Coherence' },
            { label: 'Harmonic Relationship', value: 'Pythagorean Just Intonation' },
          ]}
          quote={{
            text: 'If you wish to understand the secrets of the Universe, think in terms of energy, frequency, and vibration.',
            source: 'Nikola Tesla & The Principles of Nada Yoga',
          }}
          keyTakeaway="Sound is acoustic medicine. Choosing coherent harmonic frequencies resets nervous system exhaustion at a cellular level."
          themeConfig={cardTheme}
        />

        {/* Subsection 2: Pranayama Bio-Hacking */}
        <SubsectionCard
          id="pranayama-science"
          title="Pranayama: The Bridge Between Somatic and Subtle"
          tagline="Conscious Breath Regulation as the Master Switch of Consciousness"
          icon={Wind}
          layoutVariant="specimen"
          paragraphs={[
            "The ancient texts of Hatha Yoga proclaim: 'Chale Vate Chalam Chittam'—as the breath wavers, so wavers the mind. Conversely, when breath achieves steady symmetry, mental distraction ceases without struggle.",
            "Box Breathing (Sama Vritti) creates equal-interval pressure cycles across the thoracic diaphragm, instantly stabilizing heart rate variability during acute crisis or mental fatigue.",
            "Alternate Nostril Breathing (Nadi Shodhana) balances hemisphericity in the prefrontal cortex by shifting blood flow across the left (Ida / cooling / receptive) and right (Pingala / solar / active) autonomic channels.",
          ]}
          metadataList={[
            { label: 'Inhalation (Puraka)', value: 'Absorption of Vital Solar Prana' },
            { label: 'Retention (Kumbhaka)', value: 'Stillness at the Axis of Being' },
            { label: 'Exhalation (Rechaka)', value: 'Release of Subconscious Waste & Apana' },
            { label: 'Neurological Impact', value: 'Increased Heart Rate Variability (HRV)' },
          ]}
          keyTakeaway="Control the rhythm of breath, and emotional turbulence can no longer commandeer your physiology."
          themeConfig={cardTheme}
        />

        {/* Subsection 3: Yoga Nidra Conscious Sleep */}
        <SubsectionCard
          id="yoga-nidra-depth"
          title="Yoga Nidra: The Borderland of Theta Healing"
          tagline="Systematic Dissolution of Deep Psychosomatic Conditioning"
          icon={Moon}
          layoutVariant="editorial"
          paragraphs={[
            "Developed from ancient Nyasa rituals by Swami Satyananda Saraswati, Yoga Nidra translates to 'yogic sleep.' It is not passive napping; it is an awakened dreamless state wherein the physical body sleeps while conscious awareness remains luminously alert.",
            "During a 20-minute cycle of Yoga Nidra, brainwaves cycle down into slow delta and theta patterns equivalent to three hours of deep restorative sleep. In this hyper-receptive theta gateway, deep-seated emotional wounds, chronic muscular tension patterns, and traumatic impressions (Samskaras) spontaneously unravel.",
            "The practice centers around planting a Sankalpa—a seed of deep spiritual intention—directly into the fertile subconscious soil, bypassing the cynical analytical defenses of the surface ego.",
          ]}
          quote={{
            text: 'Yoga Nidra is not a relaxation technique; it is a profound journey of self-discovery where you realize you are not the body, nor the turbulent mind, but the witness of both.',
            source: 'Swami Satyananda Saraswati, Yoga Nidra',
          }}
          keyTakeaway="Twenty minutes of conscious surrender in Yoga Nidra restores bio-energetic vitality far more deeply than restless sleep."
          themeConfig={cardTheme}
        />

        {/* Meditation Circle / Guidance Form */}
        <InquiryForm
          pillar="free-meditations"
          title="Join Our Free Silent Meditation Circle"
          subtitle="Receive weekly guided audio transmissions, live full moon meditation invites, and answers to your personal contemplative practice."
          topicOptions={[
            { label: 'Weekly Live Guided Audio Transmissions', value: 'Live Meditation Circle' },
            { label: 'Pranayama & Breathwork Technique Guidance', value: 'Breathwork Practice Consultation' },
            { label: 'Yoga Nidra & Somatic Rest Protocols', value: 'Yoga Nidra Protocols' },
            { label: 'Sound Healing & Solfeggio Frequency Inquiries', value: 'Neuro-Acoustics & Sound Bath' },
          ]}
          themeConfig={formTheme}
        />
      </main>

      {/* Sanctuary Footer Navigation */}
      <footer className="mt-auto border-t border-purple-200/60 dark:border-purple-900/60 bg-white/60 dark:bg-[#080512]/90 py-10 px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-4">
          <p className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-stone-400">
            Arcana & Aether Sanctuary Pillars
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-semibold">
            <Link href="/astrology" className="text-slate-600 dark:text-stone-300 hover:text-amber-600 transition-colors">
              I. Astrology
            </Link>
            <Link href="/tantra" className="text-slate-600 dark:text-stone-300 hover:text-red-600 transition-colors">
              II. Tantra
            </Link>
            <Link href="/demonology" className="text-slate-600 dark:text-stone-300 hover:text-stone-400 transition-colors">
              III. Demonology
            </Link>
            <Link href="/hoodoo" className="text-slate-600 dark:text-stone-300 hover:text-amber-800 transition-colors">
              IV. Hoodoo
            </Link>
            <Link href="/spiritual-items" className="text-slate-600 dark:text-stone-300 hover:text-emerald-600 transition-colors">
              V. Spiritual Items
            </Link>
            <span className="text-purple-700 dark:text-[#9D72FF] border-b-2 border-current pb-0.5">
              VI. Free Meditations
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-stone-500 pt-4">
            Completely free open sanctuary. Zero paywalls, zero advertisements. Dedicated to the cultivation of global peace and mental clarity.
          </p>
        </div>
      </footer>
    </div>
  );
}
