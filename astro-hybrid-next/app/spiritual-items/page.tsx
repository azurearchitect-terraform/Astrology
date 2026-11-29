import React from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Shield,
  Gem,
  Flame,
  CheckCircle2,
  Compass,
  ArrowRight,
  Award,
  Layers,
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import PillarHero from '../../components/sanctuary/PillarHero';
import SubsectionCard from '../../components/sanctuary/SubsectionCard';
import InquiryForm from '../../components/sanctuary/InquiryForm';
import ApothecaryExplorer from './ApothecaryExplorer';

export const metadata = {
  title: 'Spiritual Items Sanctuary | Consecrated Relics, Yantras, Rudraksha & Navaratna',
  description:
    'Authentic consecrated esoteric relics: Meru Sri Yantras, certified Nepal Rudraksha, untreated Navaratna gemstones, ceremonial smudges, and 7-metal Tibetan sound bowls.',
};

export default function SpiritualItemsPage() {
  const themeConfig = {
    badgeBg: 'bg-emerald-100/90 dark:bg-[#0B1F17]/60',
    badgeText: 'text-emerald-900 dark:text-[#3EA88B]',
    badgeBorder: 'border-emerald-300/80 dark:border-[#3EA88B]/40',
    accentGradient:
      'from-emerald-700 via-[#3EA88B] to-amber-600 dark:from-[#3EA88B] dark:via-[#E5B869] dark:to-emerald-400',
    quoteBorder: 'border-emerald-300 dark:border-[#3EA88B]/40',
    quoteBg: 'bg-white/80 dark:bg-[#0B1F17]/70',
    primaryBtnBg: 'bg-emerald-700 dark:bg-[#3EA88B]',
    primaryBtnHover: 'hover:bg-emerald-800 dark:hover:bg-emerald-400',
    primaryBtnText: 'text-white dark:text-[#050E0A]',
    secondaryBtnBorder: 'border-emerald-300 dark:border-[#3EA88B]/40',
    secondaryBtnHover: 'hover:bg-emerald-100/60 dark:hover:bg-[#0B1F17]/50',
    ambientGlow: 'bg-emerald-500/20 dark:bg-[#3EA88B]/20',
  };

  const cardTheme = {
    accentBorder: 'border-emerald-200/80 dark:border-[#0B1F17]/80',
    accentBg: 'bg-white/70 dark:bg-[#050E0A]/50',
    accentText: 'text-emerald-800 dark:text-[#3EA88B]',
    iconBg: 'bg-emerald-100/90 dark:bg-[#0B1F17]/60',
    iconColor: 'text-emerald-700 dark:text-[#3EA88B]',
  };

  const formTheme = {
    formBg: 'bg-white/80 dark:bg-[#0B1F17]/70',
    formBorder: 'border-emerald-300/80 dark:border-[#3EA88B]/40',
    accentBtnBg: 'bg-emerald-700 dark:bg-[#3EA88B]',
    accentBtnHover: 'hover:bg-emerald-800 dark:hover:bg-emerald-400',
    accentBtnText: 'text-white dark:text-[#050E0A]',
    focusRing: 'focus:ring-emerald-500 dark:focus:ring-[#3EA88B]',
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7FAF8] dark:bg-[#050E0A] text-slate-900 dark:text-[#F4EFE6] transition-colors">
      <Navbar />

      {/* Pillar Hero */}
      <PillarHero
        pillarId="spiritual-items"
        traditionBadge="Pillar V • Consecrated Relics & Vedic-Hermetic Materia Magica"
        badgeIcon={Gem}
        title="Living Talismans &"
        titleAccent="Sacred Consecrated Relics"
        leadParagraph="A physical object becomes a spiritual instrument only when awakened through genuine consecration. We curate certified untreated gemstones, hand-cast sacred geometry yantras, wildcrafted Himalayan rudraksha, and ritual botanicals infused with authentic lineage shakti."
        citationText="Matter is the dense condensation of consciousness; when purified and inscribed with the sacred cipher, the inert stone becomes a mirror reflecting the celestial realm."
        citationSource="Agama Shastra & Picatrix Lib. II"
        primaryCtaLabel="Explore Consecrated Treasury"
        primaryCtaHref="#apothecary"
        secondaryCtaLabel="Commission Custom Consecration"
        secondaryCtaHref="#inquiry"
        themeConfig={themeConfig}
      />

      {/* Main Architectural Body */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-16 sm:space-y-24">
        {/* Subsection 1: Prana Pratishtha Science */}
        <SubsectionCard
          id="prana-pratishtha"
          title="The Science of Prana Pratishtha"
          tagline="Awakening Dormant Substrates into Vibrant Energetic Sanctuaries"
          icon={Sparkles}
          layoutVariant="split"
          paragraphs={[
            "In both classical Vedic Agamas and Western theurgy, raw matter cannot radiate spiritual authority without formal awakening. 'Prana Pratishtha' literally translates to the establishment of the cosmic life-breath within a material vessel.",
            "The ritual begins with rigorous purification (Shuddhi) using panchamrita, sacred ash, and saline washes to dissolve lingering industrial and human handling debris. Following purification, the master practitioner conducts Nyasa—placing seed mantras into specific coordinates of the substrate.",
            "Once invoked, the item ceases to be mere metal, wood, or crystal; it functions as a localized vortex anchor continually transmuting environmental discordance into coherent harmonic resonance.",
          ]}
          metadataList={[
            { label: 'Purification Stage', value: 'Shuddhi • Element Bathing' },
            { label: 'Infusion Protocol', value: 'Nyasa & Beej Mantra Japa' },
            { label: 'Cosmic Synchronization', value: 'Muhurta Astrological Timing' },
            { label: 'Sustained Longevity', value: 'Daily Incense & Ghee Lamp Arati' },
          ]}
          quote={{
            text: 'As fire resides latent within dry wood waiting for the spark, so divine grace slumbers within sacred geometry until awakened by mantric fire.',
            source: 'Sharda Tilaka Tantram, Patala IV',
          }}
          keyTakeaway="Unconsecrated relics are ornamental museum pieces; an awakened relic is an active spiritual battery on your altar."
          themeConfig={cardTheme}
        />

        {/* Core Interactive Apothecary Treasury */}
        <section id="apothecary" className="scroll-mt-20">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-mono uppercase tracking-widest text-emerald-700 dark:text-[#3EA88B]">
              Sacred Treasury & Relic Dispensary
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 dark:text-stone-100 mt-1">
              Consecrated Relics & Materia Magica
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-stone-300 leading-relaxed">
              Filter through our certified collection of Yantras, Rudraksha, Navaratna gems, wildcrafted smudges, and 7-metal Tibetan bowls. Each relic includes origin verification and altar placement protocol.
            </p>
          </div>

          <ApothecaryExplorer />
        </section>

        {/* Subsection 2: Ratna Shastra (Astrological Gemology) */}
        <SubsectionCard
          id="ratna-shastra"
          title="Ratna Shastra: Planetary Gem Prescription"
          tagline="Unheated Crystals as Cosmic Frequency Optical Filters"
          icon={Gem}
          layoutVariant="specimen"
          paragraphs={[
            "According to the classical texts Garuda Purana and Brihat Samhita, natural precious gemstones act as crystalline prisms capturing the invisible cosmic rays radiating from the nine Grahas (Sun through Ketu).",
            "A flawed, heat-treated, or glass-filled stone creates discordant refracted frequencies that can exacerbate karmic affliction rather than resolve it. We strictly curate 100% unheated, non-irradiated gemstones of uncompromised clarity.",
            "Proper mounting is equally paramount: the gem must make direct contact with the skin at the finger corresponding to the planetary meridian, mounted in a metal that harmonizes with the planet's elemental temperature.",
          ]}
          metadataList={[
            { label: 'Purity Standard', value: '100% Unheated & Certified Natural' },
            { label: 'Mounting Requirement', value: 'Open-Back Direct Skin Contact' },
            { label: 'Testing Period', value: '3-Day Resonance Pillow Trial' },
            { label: 'Planetary metals', value: 'Gold (Sun/Jupiter), Silver (Moon/Venus)' },
          ]}
          keyTakeaway="A true gem is an optical instrument for your energetic body; clarity, origin, and non-treatment dictate its spiritual potency."
          themeConfig={cardTheme}
        />

        {/* Subsection 3: Altar Sanctification & Maintenance */}
        <SubsectionCard
          id="altar-care"
          title="Altar Sanctification & Energetic Hygiene"
          tagline="Preserving the High-Vibrational Integrity of Your Sacred Space"
          icon={Shield}
          layoutVariant="editorial"
          paragraphs={[
            "Maintaining an esoteric altar is a practice of ongoing spiritual hospitality. Over time, household emotional turbulence, psychic dust, and mundane stress can accumulate around sensitive consecrated substrates.",
            "Weekly maintenance requires waving purifying white copal or natural camphor smoke clockwise around all yantras and deities. Never place consecrated items directly on the floor or near synthetic electromagnetic sources.",
            "During lunar eclipses and planetary retrogrades, sacred relics should be shielded with pure red or black raw silk to protect their infused pranic charge from chaotic celestial interference.",
          ]}
          quote={{
            text: 'A clean altar is the landing ground of angels; a neglected shrine attracts the restless shadows of the lower ether.',
            source: 'The Magus of Strovolos & Agamic Sanctuary Protocols',
          }}
          keyTakeaway="Regular smoke cleansing and reverent posture maintain the energetic field of your consecrated items for generations."
          themeConfig={cardTheme}
        />

        {/* Relic Commission & Inquiry Form */}
        <InquiryForm
          pillar="spiritual-items"
          title="Commission an Energized Relic or Gemstone"
          subtitle="Submit your astrological birth data or specific spiritual intention to receive a personalized consecration prescription."
          topicOptions={[
            { label: 'Meru Sri Yantra / Wealth Yantra Commission', value: 'Consecrated Yantras' },
            { label: 'Authentic Nepali Rudraksha Mala Selection', value: 'Rudraksha Prescription' },
            { label: 'Certified Navaratna Planetary Gemstone', value: 'Ratna Shastra Gemstones' },
            { label: 'Ceremonial Smudge Resins & Holy Anointing Oil', value: 'Smudges and Sacred Oils' },
            { label: '7-Metal Hand-Hammered Himalayan Singing Bowl', value: 'Tibetan Sound Relics' },
          ]}
          themeConfig={formTheme}
        />
      </main>

      {/* Sanctuary Footer Navigation */}
      <footer className="mt-auto border-t border-emerald-200/60 dark:border-emerald-900/60 bg-white/60 dark:bg-[#050E0A]/90 py-10 px-4 text-center">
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
            <span className="text-emerald-700 dark:text-[#3EA88B] border-b-2 border-current pb-0.5">
              V. Spiritual Items
            </span>
            <Link href="/free-meditations" className="text-slate-600 dark:text-stone-300 hover:text-purple-600 transition-colors">
              VI. Free Meditations
            </Link>
          </div>
          <p className="text-xs text-slate-500 dark:text-stone-500 pt-4">
            Certified authentic sacred items. Consecration conducted strictly adhering to classical Agamic and Theurgic protocols.
          </p>
        </div>
      </footer>
    </div>
  );
}
