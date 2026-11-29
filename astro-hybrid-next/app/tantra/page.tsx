import React from 'react';
import Link from 'next/link';
import { Flame, Sparkles, Compass, Shield, Eye, Heart, ArrowRight } from 'lucide-react';
import Navbar from '../../components/Navbar';
import PillarHero from '../../components/sanctuary/PillarHero';
import SubsectionCard from '../../components/sanctuary/SubsectionCard';
import PillarExplorer from '../../components/sanctuary/PillarExplorer';
import InquiryForm from '../../components/sanctuary/InquiryForm';
import SriYantraViewer from './SriYantraViewer';

export const metadata = {
  title: 'Tantra Sanctuary | Kundalini Nadis, Sacred Yantra & Vamachara Non-Duality',
  description: 'Explore authentic Shakta Tantra, somatic Kundalini physiology, yantra sacred geometry, bija matrikas, and non-dual Kaula wisdom.',
};

export default function TantraPage() {
  const themeConfig = {
    badgeBg: 'bg-red-100/90 dark:bg-[#6B1414]/40',
    badgeText: 'text-red-950 dark:text-[#FDF4E7]',
    badgeBorder: 'border-red-300/80 dark:border-red-700/40',
    accentGradient: 'from-red-600 via-[#B91C1C] to-amber-600 dark:from-[#FBBF24] dark:via-[#B91C1C] dark:to-orange-500',
    quoteBorder: 'border-red-300 dark:border-red-700/40',
    quoteBg: 'bg-white/80 dark:bg-[#1A0707]/70',
    primaryBtnBg: 'bg-red-700 dark:bg-[#B91C1C]',
    primaryBtnHover: 'hover:bg-red-800 dark:hover:bg-[#D97706]',
    primaryBtnText: 'text-white dark:text-[#FDF4E7]',
    secondaryBtnBorder: 'border-red-300 dark:border-red-700/40',
    secondaryBtnHover: 'hover:bg-red-50 dark:hover:bg-[#6B1414]/40',
    ambientGlow: 'bg-red-500/20 dark:bg-[#6B1414]/40',
  };

  const cardTheme = {
    accentBorder: 'border-red-200/80 dark:border-red-900/60',
    accentBg: 'bg-white/70 dark:bg-[#1A0707]/50',
    accentText: 'text-red-800 dark:text-[#FBBF24]',
    iconBg: 'bg-red-100/90 dark:bg-[#6B1414]/50',
    iconColor: 'text-red-700 dark:text-[#FBBF24]',
  };

  const explorerTheme = {
    activeTabBg: 'bg-red-700 dark:bg-[#B91C1C]',
    activeTabText: 'text-white dark:text-[#FDF4E7]',
    cardBg: 'bg-white/90 dark:bg-[#1A0707]/80',
    cardBorder: 'border-red-300/80 dark:border-red-800/40',
    badgeBg: 'bg-red-100 dark:bg-[#6B1414]/50',
    badgeText: 'text-red-900 dark:text-[#FDF4E7]',
    highlightBorder: 'border-red-600 dark:border-[#B91C1C]',
  };

  const formTheme = {
    formBg: 'bg-white/80 dark:bg-[#1A0707]/70',
    formBorder: 'border-red-300/80 dark:border-red-800/40',
    accentBtnBg: 'bg-red-700 dark:bg-[#B91C1C]',
    accentBtnHover: 'hover:bg-red-800 dark:hover:bg-[#D97706]',
    accentBtnText: 'text-white dark:text-[#FDF4E7]',
    focusRing: 'focus:ring-red-500 dark:focus:ring-red-500',
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFBF5] dark:bg-[#0E0404] text-slate-900 dark:text-[#FDF4E7] transition-colors">
      <Navbar />

      {/* Pillar Hero */}
      <PillarHero
        pillarId="tantra"
        traditionBadge="Pillar II • Shakta Agamas & Kaula Non-Duality"
        badgeIcon={Flame}
        title="Somatic Alchemy &"
        titleAccent="The Coiled Serpent Fire"
        leadParagraph="Far from modern distortions, traditional Tantra is an uncompromising technology of consciousness—uniting the physical body, the subtle nadi nervous matrix, and geometric acoustics to transmute dense material reality into luminous Shiva-Shakti awareness."
        citationText="The body itself is the temple of the Goddess. The sixty-four million nadis are the sacred rivers; the breath is the perpetual oblation. Nothing in existence is separate from the Divine Pulse."
        citationSource="Kularnava Tantra & Abhinavagupta, Tantraloka"
        primaryCtaLabel="Inspect Shat-Chakra System"
        primaryCtaHref="#explorer"
        secondaryCtaLabel="Apply for Sadhana Guidance"
        secondaryCtaHref="#inquiry"
        themeConfig={themeConfig}
      />

      {/* Main Architectural Body */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-16 sm:space-y-24">
        {/* Subsection 1: Kundalini & Nadi Networks */}
        <SubsectionCard
          id="kundalini-nadis"
          title="Kundalini & The Nadi Networks"
          tagline="Somatic Neuro-Energetic Architecture"
          icon={Flame}
          layoutVariant="split"
          paragraphs={[
            "In authentic Shakta physiological doctrine, the human physical organism is permeated by an intricate luminous matrix of seventy-two thousand nadis (subtle energy conduits). At the core of this network ascends Sushumna Nadi—the central channel aligned with the spinal axis—flanked by the lunar cooling Ida on the left and the solar heating Pingala on the right.",
            "Coiled three and a half times around the Svayambhu Lingam at the base of the perineum resides Kundalini Shakti—the primordial, unmanifest creative power asleep in dense matter. When awakened through pranayama, bandhas, and mantric vibration, she uncoils and ascends through the central axis.",
            "As Kundalini ascends, she pierces the three knots of ignorance (Brahma Granthi, Vishnu Granthi, and Rudra Granthi), dissolving unconscious identification with the biological ego until merging with transcendent Shiva at the crown.",
          ]}
          metadataList={[
            { label: 'Sushumna Nadi', value: 'Central Channel • Fire & Equilibrium' },
            { label: 'Ida Nadi', value: 'Left Channel • Moon, Nectar, Parasympathetic' },
            { label: 'Pingala Nadi', value: 'Right Channel • Sun, Digestion, Sympathetic' },
            { label: 'The Three Granthis', value: 'Brahma (Matter), Vishnu (Emotion), Rudra (Mind)' },
          ]}
          quote={{
            text: 'When Prana flows neither through Ida nor Pingala, but directly through the royal road of Sushumna, the mind becomes still and death itself is dissolved.',
            source: 'Hatha Yoga Pradipika (Chapter IV)',
          }}
          keyTakeaway="Kundalini awakening is not an emotional fantasy but a somatic rewiring of the nervous system to handle non-dual voltage."
          themeConfig={cardTheme}
        />

        {/* Memorable Moment: Sri Yantra Contemplative Chamber */}
        <section className="scroll-mt-20">
          <SriYantraViewer />
        </section>

        {/* Subsection 2: Yantra Geometry & Bija Sounds */}
        <SubsectionCard
          id="yantra-geometry"
          title="Yantra Geometry & Bija Sound Vibrations"
          tagline="The Sonic Crystallization of Sacred Form"
          icon={Sparkles}
          layoutVariant="specimen"
          paragraphs={[
            "In Kashmir Shaivism and Sri Vidya, yantra and mantra are strictly identical: a mantra is the auditory vibration of a cosmic deity, while a yantra is that very same sound crystallized into geometric form. Neither is symbolic in the modern sense; both are operational acoustic machinery.",
            "Every geometric element possesses a direct neurological correspondence: the point (Bindu) indicates dimensionless unmanifest source; the downward triangle signifies feminine Shakti and dynamic emergence; the upward triangle embodies masculine Shiva and stabilizing witness; concentric circles symbolize cyclical time; and the square Bhupura grounds the transcendent current into the four cardinal directions of physical earth.",
            "By vocalizing the fifty Sanskrit letters (Matrika Shakti)—the cosmic phonemes inscribed upon the chakra petals—the practitioner retunes the vibrational state of the physical cells to resonance with the primordial Nada.",
          ]}
          metadataList={[
            { label: 'Maha Bindu', value: 'Primordial Singularity • Seed of All Form' },
            { label: 'Matrika Shakti', value: '50 Sanskrit Acoustic Phonemes' },
            { label: 'Kamakala Triangle', value: 'The Triad of Knower, Known & Knowing' },
            { label: 'Anahata Nada', value: 'Unstruck Vibrational Pulse of Reality' },
          ]}
          keyTakeaway="Geometry in Tantra is frozen acoustic resonance; by chanting the Bija seeds, the practitioner dissolves mental distortion into sacred order."
          themeConfig={cardTheme}
        />

        {/* Subsection 3: Left-Hand Path & Non-Duality */}
        <SubsectionCard
          id="vamachara-nonduality"
          title="The Left-Hand Path & Non-Dual Transmutation"
          tagline="Vamachara and the Alchemy of Poison into Nectar"
          icon={Eye}
          layoutVariant="editorial"
          paragraphs={[
            "Mainstream religious orthodoxy proceeds through renunciation, declaring the world of matter, sex, and death to be impure and dangerous. The Left-Hand Path (Vamachara) of the Kaula lineage turns this paradigm on its head: because supreme Shiva is omnipresent, nothing in the universe can be intrinsically impure or profane.",
            "In the classic Panchamakara rite, the adept deliberately engages what conventional society shuns—not for vulgar hedonism or rebellion, but to confront the boundary where the ego’s disgust, fear, and moral prejudice terminate. By entering the cremation ground (Smashana) literally or psychologically, the adept recognizes that the terrifying aspect of Kali is identical to the unconditional love of the Mother.",
            "Through non-dual integration (Advaita Samavesha), poison (Visha) is transmuted into nectar (Amrita). The practitioner realizes that the mundane world (Samsara) does not need to be escaped; when perceived with the eye of non-dual awareness, Samsara is itself Nirvana.",
          ]}
          quote={{
            text: 'That very poison which destroys ordinary men becomes the elixir of immortality in the hands of the adept who knows the art of transmutation.',
            source: 'Hevajra Tantra & Abhinavagupta, Bodhapancadasika',
          }}
          keyTakeaway="Vamachara does not reject the world; it incinerates the illusion that anything in creation is outside the Divine Source."
          themeConfig={cardTheme}
        />

        {/* Interactive Explorer Widget: Shat-Chakra System */}
        <section id="explorer" className="scroll-mt-20">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-red-700 dark:text-red-400">
              Interactive Somatic Apparatus
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 dark:text-stone-100 mt-1">
              The Seven Shat-Chakras
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-stone-300 leading-relaxed">
              Examine each vital center of the subtle physiology, its Sanskrit bija seed mantra, petal count, residing deities, and somatic transmutation principle.
            </p>
          </div>

          <PillarExplorer pillar="tantra" themeConfig={explorerTheme} />
        </section>

        {/* Sacred Consultation / Inquiry Form */}
        <InquiryForm
          pillar="tantra"
          title="Initiate a Tantric Consultation"
          subtitle="Submit your sadhana inquiry, nadi evaluation petition, or non-dual guidance request to the authentic lineage circle."
          topicOptions={[
            { label: 'Kundalini Awakening & Somatic Nadi Evaluation', value: 'Kundalini & Nadi Assessment' },
            { label: 'Sri Yantra Sadhana & Bija Mantra Transmission', value: 'Yantra & Bija Transmission' },
            { label: 'Left-Hand Path (Vamachara) Philosophical Guidance', value: 'Vamachara & Kaula Doctrine' },
            { label: 'Prana Vayu Regulation & Breathwork Diagnosis', value: 'Pranayama & Energetic Alignment' },
          ]}
          themeConfig={formTheme}
        />
      </main>

      {/* Sanctuary Footer Navigation */}
      <footer className="mt-auto border-t border-red-200/60 dark:border-red-900/60 bg-white/60 dark:bg-[#0E0404]/80 py-10 px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-4">
          <p className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-stone-400">
            Arcana & Aether Sanctuary Pillars
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-semibold">
            <Link href="/astrology" className="text-slate-600 dark:text-stone-300 hover:text-amber-600 transition-colors">
              I. Astrology
            </Link>
            <span className="text-red-600 dark:text-red-400 border-b-2 border-current pb-0.5">
              II. Tantra
            </span>
            <Link href="/demonology" className="text-slate-600 dark:text-stone-300 hover:text-stone-400 transition-colors">
              III. Demonology
            </Link>
            <Link href="/hoodoo" className="text-slate-600 dark:text-stone-300 hover:text-amber-800 transition-colors">
              IV. Hoodoo
            </Link>
            <Link href="/spiritual-items" className="text-slate-600 dark:text-stone-300 hover:text-emerald-600 transition-colors">
              V. Spiritual Items
            </Link>
            <Link href="/free-meditations" className="text-slate-600 dark:text-stone-300 hover:text-purple-600 transition-colors">
              VI. Free Meditations
            </Link>
          </div>
          <p className="text-xs text-slate-500 dark:text-stone-500 pt-4">
            Shakta Agama & Kashmir Shaiva Lineage. Rooted in traditional sadhana texts, non-dual Kaula transmissions, and somatic neuro-physiology.
          </p>
        </div>
      </footer>
    </div>
  );
}
