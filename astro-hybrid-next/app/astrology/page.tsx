import React from 'react';
import Link from 'next/link';
import { Compass, Sparkles, Sun, Moon, Clock, ArrowRight, ShieldCheck, Star } from 'lucide-react';
import Navbar from '../../components/Navbar';
import PillarHero from '../../components/sanctuary/PillarHero';
import SubsectionCard from '../../components/sanctuary/SubsectionCard';
import PillarExplorer from '../../components/sanctuary/PillarExplorer';
import InquiryForm from '../../components/sanctuary/InquiryForm';
import PlanetaryHoursDial from './PlanetaryHoursDial';
import AstrologyHoroscopeKundliHub from '../../components/sanctuary/AstrologyHoroscopeKundliHub';

export const metadata = {
  title: 'Astrology Sanctuary | All Types of Horoscopes & Kundli, Natal Angles & Septenary',
  description: 'Explore all types of Horoscopes (Daily, Love, Career, Spiritual) and Kundli (Janam, Navamsha D9, Chandra, Surya, Shadbala, Dasha), classical Hermetic astrology, and the seven classical spheres.',
};

export default function AstrologyPage() {
  const themeConfig = {
    badgeBg: 'bg-amber-100/90 dark:bg-[#1E3E62]/40',
    badgeText: 'text-amber-900 dark:text-[#F5E7B2]',
    badgeBorder: 'border-amber-300/80 dark:border-[#D4AF37]/30',
    accentGradient: 'from-amber-600 via-[#D4AF37] to-amber-700 dark:from-[#F5E7B2] dark:via-[#D4AF37] dark:to-amber-500',
    quoteBorder: 'border-amber-300 dark:border-[#D4AF37]/30',
    quoteBg: 'bg-white/80 dark:bg-[#0B192C]/70',
    primaryBtnBg: 'bg-amber-600 dark:bg-[#D4AF37]',
    primaryBtnHover: 'hover:bg-amber-700 dark:hover:bg-[#F5E7B2]',
    primaryBtnText: 'text-white dark:text-[#060B12]',
    secondaryBtnBorder: 'border-amber-300 dark:border-[#D4AF37]/40',
    secondaryBtnHover: 'hover:bg-amber-100/60 dark:hover:bg-[#1E3E62]/50',
    ambientGlow: 'bg-amber-400/20 dark:bg-[#1E3E62]/40',
  };

  const cardTheme = {
    accentBorder: 'border-amber-200/80 dark:border-[#1E3E62]/80',
    accentBg: 'bg-white/70 dark:bg-[#0B192C]/50',
    accentText: 'text-amber-800 dark:text-[#F5E7B2]',
    iconBg: 'bg-amber-100/90 dark:bg-[#1E3E62]/50',
    iconColor: 'text-amber-700 dark:text-[#D4AF37]',
  };

  const explorerTheme = {
    activeTabBg: 'bg-amber-600 dark:bg-[#D4AF37]',
    activeTabText: 'text-white dark:text-[#060B12]',
    cardBg: 'bg-white/90 dark:bg-[#0B192C]/80',
    cardBorder: 'border-amber-300/80 dark:border-[#D4AF37]/30',
    badgeBg: 'bg-amber-100 dark:bg-[#1E3E62]/50',
    badgeText: 'text-amber-900 dark:text-[#F5E7B2]',
    highlightBorder: 'border-amber-500 dark:border-[#D4AF37]',
  };

  const formTheme = {
    formBg: 'bg-white/80 dark:bg-[#0B192C]/70',
    formBorder: 'border-amber-300/80 dark:border-[#D4AF37]/30',
    accentBtnBg: 'bg-amber-600 dark:bg-[#D4AF37]',
    accentBtnHover: 'hover:bg-amber-700 dark:hover:bg-[#F5E7B2]',
    accentBtnText: 'text-white dark:text-[#060B12]',
    focusRing: 'focus:ring-amber-500 dark:focus:ring-[#D4AF37]',
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFBF5] dark:bg-[#060B12] text-slate-900 dark:text-[#EBF2F7] transition-colors">
      <Navbar />

      {/* Pillar Hero */}
      <PillarHero
        pillarId="astrology"
        traditionBadge="Pillar I • Classical & Hermetic Celestial Architecture"
        badgeIcon={Compass}
        title="Celestial Geometry &"
        titleAccent="The Architecture of Fate"
        leadParagraph="Before astrology became commercial tabloid fortune-telling, it was the supreme mathematical science of antiquity—the Hermetic language through which the revolving celestial spheres projected archetype, temperament, and Kairos into the mortal realm."
        citationText="The soul is an ethereal circle whose center is everywhere and whose circumference is touched by the planetary spheres. The stars impel; they do not compel."
        citationSource="Claudius Ptolemy, Tetrabiblos & Corpus Hermeticum Lib. XI"
        primaryCtaLabel="Inspect Classical Septenary"
        primaryCtaHref="#explorer"
        secondaryCtaLabel="Schedule Natal Consultation"
        secondaryCtaHref="#inquiry"
        themeConfig={themeConfig}
      />

      {/* Main Architectural Body */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-16 sm:space-y-24">
        {/* Core All-in-One Horoscope & Kundli Hub */}
        <section id="horoscope-kundli-hub" className="scroll-mt-20">
          <AstrologyHoroscopeKundliHub />
        </section>

        {/* Subsection 1: Natal Blueprint & Cardinal Angles */}
        <SubsectionCard
          id="natal-angles"
          title="The Natal Blueprint & Cardinal Angles"
          tagline="The Quadripartite Cross of Incarnation"
          icon={Compass}
          layoutVariant="split"
          paragraphs={[
            "At the precise moment of an individual's first independent breath, the eastern horizon severs the celestial vault in two. This rising degree—the Ascendant or Horoskopos—constitutes the geometric threshold where abstract potential crystallizes into a corporeal vessel.",
            "Across from it lies the Descendant, framing the crucible of the other, while the Midheaven (Medium Coeli) marks the blazing noon of vocational legacy and the Imum Coeli plunges into ancestral root-soil. These four angles do not merely indicate directions; they form the foundational tension-cross of human psychological development.",
            "Planets placed within five degrees of these angular cusps wield disproportionate influence across the lifetime, acting as primary conduits through which the soul’s fundamental script unfolds.",
          ]}
          metadataList={[
            { label: 'Ascendant (ASC)', value: 'Horoskopos • Dawn of Bodily Form' },
            { label: 'Midheaven (MC)', value: 'Medium Coeli • Zenith of Authority' },
            { label: 'Descendant (DSC)', value: 'Dysis • Relational Crucible & Shadow' },
            { label: 'Imum Coeli (IC)', value: 'Subterranean • Ancestral Root & Crypt' },
          ]}
          quote={{
            text: 'The angles are the hinges upon which the door of mortal destiny turns. What touches them cannot remain hidden.',
            source: 'Vettius Valens, Anthologies (Book II)',
          }}
          keyTakeaway="The four angles anchor celestial energy directly into somatic embodiment and social consequence."
          themeConfig={cardTheme}
        />

        {/* Memorable Moment: Classical Planetary Hour Dial */}
        <section className="scroll-mt-20">
          <PlanetaryHoursDial />
        </section>

        {/* Subsection 2: Electional & Talismanic Timing */}
        <SubsectionCard
          id="electional-timing"
          title="Electional & Talismanic Timing"
          tagline="The Science of Seizing Celestial Kairos"
          icon={Clock}
          layoutVariant="specimen"
          paragraphs={[
            "Electional astrology (Katarchic Astrology) operates upon the Hermetic premise that time is qualitative rather than merely quantitative. Every moment possesses an astronomical DNA, populated by planetary dignities, lunar mansions, and angular configurations that either bless or abort an undertaking.",
            "In talismanic consecration, the practitioner does not wait passively for fortune. By electing an exact moment wherein a target planet resides in its domicile or exaltation, situated on the Midheaven and free from the combustible glare of the Sun, the planetary virtue is captured and affixed into sympathetic metals and stones.",
            "The calculation of unequal planetary hours—dividing daylight into twelve solar portions and darkness into twelve nocturnal portions—provides the micro-temporal window required for energetic alignment.",
          ]}
          metadataList={[
            { label: 'Temporal Measure', value: 'Unequal Diurnal / Nocturnal Hours' },
            { label: 'Essential Dignity Check', value: 'Domicile, Exaltation & Triplicity' },
            { label: 'Talismanic Substrate', value: 'Planetary Sympathetic Metals' },
            { label: 'Lunar Factor', value: '28 Mansions of the Moon (Al-Manazil)' },
          ]}
          keyTakeaway="A talisman formed without rigorous astronomical election is mere dead stone; imbued at the celestial zenith, it vibrates with cosmic authority."
          themeConfig={cardTheme}
        />

        {/* Subsection 3: Mundane Cycles & Synastry */}
        <SubsectionCard
          id="mundane-synastry"
          title="Mundane Ingresses & Synastry Cycles"
          tagline="The Tapestry of Civilizational Epochs and Relational Alchemy"
          icon={Star}
          layoutVariant="editorial"
          paragraphs={[
            "History does not unfold in chaotic randomness. Through the lens of mundane astrology, human civilization moves in grand rhythmic pulses orchestrated by the Great Conjunctions of Jupiter and Saturn. Shifting across the elemental triplicities—Fire, Earth, Air, and Water—every two centuries, these celestial congresses inaugurate major cultural, theological, and technological revolutions.",
            "When two individuals encounter one another, their respective natal blueprints create an electromagnetic interference pattern known as synastry. Planetary aspects between charts reveal why certain souls ignite instant recognition, while others generate persistent friction designed to burn away developmental dross.",
            "In composite charts, the midpoints of both partners merge to birth a third, independent organism—the relationship itself—with its own destiny, developmental crisis points, and teleological purpose in the world.",
          ]}
          quote={{
            text: 'When Saturn meets Jupiter in the subtle Air triplicity, the foundations of iron and stone dissolve, giving birth to an era of disembodied knowledge and ethereal communion.',
            source: 'Abu Ma’shar, On the Great Conjunctions',
          }}
          keyTakeaway="Every intimate relationship is an autonomous spiritual entity whose birth chart is the harmonic midpoint of two individual destinies."
          themeConfig={cardTheme}
        />

        {/* Interactive Explorer Widget: Septenary Planetarium */}
        <section id="explorer" className="scroll-mt-20">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-amber-700 dark:text-[#D4AF37]">
              Interactive Celestial Apparatus
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 dark:text-stone-100 mt-1">
              The Seven Classical Spheres
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-stone-300 leading-relaxed">
              Select any of the ancient septenary rulers to inspect its planetary metal, nature, diurnal/nocturnal dignity, and talismanic office in Hermetic cosmology.
            </p>
          </div>

          <PillarExplorer pillar="astrology" themeConfig={explorerTheme} />
        </section>

        {/* Sacred Consultation / Inquiry Form */}
        <InquiryForm
          pillar="astrology"
          title="Commission an Astrological Synthesis"
          subtitle="Submit your natal query, electional timing request, or talismanic blueprint petition to receive an authentic Hermetic reading."
          topicOptions={[
            { label: 'Natal Blueprint & Life Purpose Synthesis', value: 'Natal Blueprint & Cardinal Angles' },
            { label: 'Electional Timing for Marriage / Enterprise', value: 'Electional Timing & Kairos' },
            { label: 'Planetary Talisman Consecration Blueprint', value: 'Talismanic Celestial Consecration' },
            { label: 'Synastry & Interpersonal Aspect Analysis', value: 'Synastry & Composite Analysis' },
          ]}
          themeConfig={formTheme}
        />
      </main>

      {/* Sanctuary Footer Navigation */}
      <footer className="mt-auto border-t border-amber-200/60 dark:border-[#1E3E62]/60 bg-white/60 dark:bg-[#060B12]/80 py-10 px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-4">
          <p className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-stone-400">
            Arcana & Aether Sanctuary Pillars
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-semibold">
            <span className="text-amber-600 dark:text-[#D4AF37] border-b-2 border-current pb-0.5">
              I. Astrology
            </span>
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
            <Link href="/free-meditations" className="text-slate-600 dark:text-stone-300 hover:text-purple-600 transition-colors">
              VI. Free Meditations
            </Link>
          </div>
          <p className="text-xs text-slate-500 dark:text-stone-500 pt-4">
            Vedic & Hermetic Astrological Engine. All calculations strictly aligned with Ptolemaic dignities and Swiss Ephemeris precision.
          </p>
        </div>
      </footer>
    </div>
  );
}
