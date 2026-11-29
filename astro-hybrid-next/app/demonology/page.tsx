import React from 'react';
import Link from 'next/link';
import { BookOpen, Shield, Eye, Info, Sparkles, Compass, AlertCircle } from 'lucide-react';
import Navbar from '../../components/Navbar';
import PillarHero from '../../components/sanctuary/PillarHero';
import SubsectionCard from '../../components/sanctuary/SubsectionCard';
import PillarExplorer from '../../components/sanctuary/PillarExplorer';
import InquiryForm from '../../components/sanctuary/InquiryForm';
import SigilChalcographyViewer from './SigilChalcographyViewer';

export const metadata = {
  title: 'Demonology Sanctuary | Historical Grimoiric Taxonomy & Jungian Shadow Work',
  description: 'Scholarly examination of early modern Goetic hierarchies, talismanic lamen chalcography, and the psychological integration of autonomous complexes.',
};

export default function DemonologyPage() {
  const themeConfig = {
    badgeBg: 'bg-stone-200/90 dark:bg-[#1C1D24]/70',
    badgeText: 'text-stone-900 dark:text-[#F1F3F5]',
    badgeBorder: 'border-stone-400/80 dark:border-stone-700',
    accentGradient: 'from-stone-900 via-stone-700 to-stone-500 dark:from-[#F1F3F5] dark:via-[#94A3B8] dark:to-stone-400',
    quoteBorder: 'border-stone-400 dark:border-stone-700',
    quoteBg: 'bg-white/80 dark:bg-[#0A0A0C]/70',
    primaryBtnBg: 'bg-stone-900 dark:bg-stone-100',
    primaryBtnHover: 'hover:bg-stone-800 dark:hover:bg-white',
    primaryBtnText: 'text-white dark:text-black',
    secondaryBtnBorder: 'border-stone-400 dark:border-stone-700',
    secondaryBtnHover: 'hover:bg-stone-200/60 dark:hover:bg-stone-900/60',
    ambientGlow: 'bg-stone-500/20 dark:bg-stone-800/40',
  };

  const cardTheme = {
    accentBorder: 'border-stone-300 dark:border-stone-800',
    accentBg: 'bg-white/70 dark:bg-[#0A0A0C]/50',
    accentText: 'text-stone-700 dark:text-[#94A3B8]',
    iconBg: 'bg-stone-200/80 dark:bg-[#1C1D24]/70',
    iconColor: 'text-stone-900 dark:text-[#F1F3F5]',
  };

  const explorerTheme = {
    activeTabBg: 'bg-stone-900 dark:bg-stone-100',
    activeTabText: 'text-white dark:text-black',
    cardBg: 'bg-white/90 dark:bg-[#0A0A0C]/80',
    cardBorder: 'border-stone-300 dark:border-stone-800',
    badgeBg: 'bg-stone-200 dark:bg-[#1C1D24]/70',
    badgeText: 'text-stone-900 dark:text-[#F1F3F5]',
    highlightBorder: 'border-stone-900 dark:border-stone-100',
  };

  const formTheme = {
    formBg: 'bg-white/80 dark:bg-[#0A0A0C]/70',
    formBorder: 'border-stone-300 dark:border-stone-800',
    accentBtnBg: 'bg-stone-900 dark:bg-stone-100',
    accentBtnHover: 'hover:bg-stone-800 dark:hover:bg-white',
    accentBtnText: 'text-white dark:text-black',
    focusRing: 'focus:ring-stone-500 dark:focus:ring-stone-400',
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F8] dark:bg-[#040405] text-stone-900 dark:text-[#F1F3F5] transition-colors">
      <Navbar />

      {/* Pillar Hero */}
      <PillarHero
        pillarId="demonology"
        traditionBadge="Pillar III • Grimoiric Taxonomy & Archetypal Shadow Work"
        badgeIcon={BookOpen}
        title="Noetic Hierarchies &"
        titleAccent="The Architecture of the Shadow"
        leadParagraph="Approached through academic historiography and Jungian depth psychology, early modern demonological treatises reveal the Western psyche’s rigorous attempt to map, classify, and consciously integrate autonomous instinctual complexes."
        citationText="One does not become enlightened by imagining figures of light, but by making the darkness conscious. The shadow that is denied becomes one’s demon; the shadow that is named becomes one’s strength."
        citationSource="C.G. Jung, Psychology and Alchemy & Johann Weyer, Pseudomonarchia Daemonum (1577)"
        primaryCtaLabel="Inspect Historical Spirits"
        primaryCtaHref="#explorer"
        secondaryCtaLabel="Submit Archival Research Inquiry"
        secondaryCtaHref="#inquiry"
        themeConfig={themeConfig}
      />

      {/* Main Architectural Body */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-16 sm:space-y-24">
        {/* Curatorial Disclaimer Callout */}
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 dark:bg-stone-900/90 border border-amber-300 dark:border-stone-700 flex items-start gap-3.5 text-xs sm:text-sm text-stone-800 dark:text-stone-300">
          <Info className="w-5 h-5 text-amber-700 dark:text-amber-500 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-bold text-slate-900 dark:text-stone-100 block">
              Academic Curatorial Position:
            </span>
            <p className="leading-relaxed">
              This gallery treats grimoiric literature (including the <em>Pseudomonarchia Daemonum</em> and <em>Ars Goetia</em>) exclusively as historical documents, cognitive maps of early modern anxieties, and archetypes of human subconscious drive—expressly rejecting sensationalism and refusing invitations to practical evocation.
            </p>
          </div>
        </div>

        {/* Subsection 1: The Goetic Hierarchy & Grimoiric Taxonomy */}
        <SubsectionCard
          id="goetic-taxonomy"
          title="The Goetic Hierarchy & Grimoiric Taxonomy"
          tagline="Renaissance Categorization of the Subconscious Commonwealth"
          icon={BookOpen}
          layoutVariant="split"
          paragraphs={[
            "During the late Renaissance, European intellectuals produced exhaustive taxonomic registers of the infernal hierarchy. Far from being rogue folk magic, texts like Johann Weyer’s 1577 Pseudomonarchia Daemonum and the later Clavicula Salomonis adapted the bureaucratic structures of feudal courts to categorize seventy-two primary spirits.",
            "Each spirit was assigned an exact political rank (King, Duke, Prince, Marquis, Count, President, or Knight), an associated planetary metal (Gold, Copper, Tin, Silver, Iron, Quicksilver, or Lead), a cardinal directional king (Amaymon, Corson, Zimimar, or Gaap), and a specific legion tally.",
            "This meticulous taxonomic rigor reveals a deep psychological necessity: early modern humanity sought to subdue chaos through categorical nomenclature, establishing that even the most subterranean, terrifying instinctual drives operate under universal laws.",
          ]}
          metadataList={[
            { label: 'Foundational Text', value: 'Pseudomonarchia Daemonum (Weyer, 1577)' },
            { label: 'Seven Planetary Ranks', value: 'King (Gold) through Knight (Lead)' },
            { label: 'Four Cardinal Kings', value: 'Amaymon (E), Corson (W), Zimimar (N), Gaap (S)' },
            { label: 'Angelic Counterparts', value: '72 Angels of the Shem ha-Mephorash' },
          ]}
          quote={{
            text: 'To name a thing accurately is to establish the first perimeter of its containment. What is unnamed commands the mind; what is classified serves the intellect.',
            source: 'Johannes Trithemius, Steganographia (Book I)',
          }}
          keyTakeaway="The Goetic hierarchy is a feudal mirror of the human subconscious, mapping volatile instinctual forces into orderly ranks."
          themeConfig={cardTheme}
        />

        {/* Memorable Moment: Grimoiric Chalcography & Lamen Viewer */}
        <section className="scroll-mt-20">
          <SigilChalcographyViewer />
        </section>

        {/* Subsection 2: Talismanic Seals & Consecration */}
        <SubsectionCard
          id="talismanic-seals"
          title="Talismanic Seals & Consecration Mechanics"
          tagline="The Geometric Boundary of the Magic Circle and the Lamen"
          icon={Shield}
          layoutVariant="specimen"
          paragraphs={[
            "In classical grimoire architecture, evocation was never conducted in an open, undefended psychological state. The practitioner stood firmly within a doubly inscribed nine-foot Magic Circle, bearing the names of divine power and the seals of the four archangels.",
            "The spirit’s seal was engraved upon a metallic Lamen matching its planetary rank—pure beaten gold for Kings, virgin silver for Marquises, and copper for Dukes—or inscribed with virgin ink upon clean parchment. The Lamen was bound by the Triangle of Art placed outside the circle, ensuring a strict ontological boundary between the conscious observer and the evoked entity.",
            "Rigorous astrological timing—requiring the moon to be waxing and the planetary hour free from malefic corruption—ensured that the operator was fortified by cosmological authority rather than relying upon personal ego strength.",
          ]}
          metadataList={[
            { label: 'Protective Perimeter', value: 'Nine-Foot Solomonic Magic Circle' },
            { label: 'Focal Containment', value: 'Triangle of Art (Externalized Vessel)' },
            { label: 'Substrate Criteria', value: 'Planetary Metal Lamen / Virgin Parchment' },
            { label: 'Archangelic Governors', value: 'Michael, Gabriel, Uriel & Raphael' },
          ]}
          keyTakeaway="The Solomonic circle and triangle represent the psychological boundary between the observing conscious ego and the projected subconscious complex."
          themeConfig={cardTheme}
        />

        {/* Subsection 3: Psychological Evocation & Shadow Work */}
        <SubsectionCard
          id="psychological-shadow"
          title="Psychological Evocation & Depth Shadow Work"
          tagline="From Medieval Terrors to Jungian Archetypal Integration"
          icon={Eye}
          layoutVariant="editorial"
          paragraphs={[
            "In the twentieth century, Carl Gustav Jung’s exploration of the Red Book and depth psychology revolutionized our understanding of historical demonology. Jung demonstrated that the 'demons' of historical grimoires were externalized projections of autonomous complexes—splinter-psyches carrying intense emotional charges that had been banished from conscious identification.",
            "When instinctual desires, aggressive survival drives, or profound creative ambitions are violently repressed by cultural conditioning, they do not evaporate. Instead, they gather subterranean energy in the personal and collective unconscious, taking on the grotesque, monstrous forms recorded in medieval woodcuts.",
            "Authentic shadow work consists of confronting these autonomous complexes within the safe, bounded vessel of analytical consciousness. By discovering what office each 'spirit' holds—what neglected talent, boundary-setting capacity, or truth it guards—the individual reclaims their disowned power, transmuting debilitating neurosis into whole personality integration.",
          ]}
          quote={{
            text: 'The psychological rule says that when an inner situation is not made conscious, it happens outside as fate. The gods and demons have not vanished; they have merely become modern neurotic symptoms.',
            source: 'C.G. Jung, Aion: Researches into the Phenomenology of the Self',
          }}
          keyTakeaway="Shadow integration is the modern evolution of evocation: naming, containing, and integrating the disowned fragments of the self."
          themeConfig={cardTheme}
        />

        {/* Interactive Explorer Widget: Goetic Archive */}
        <section id="explorer" className="scroll-mt-20">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-stone-600 dark:text-stone-400">
              Archival Taxonomy Registry
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 dark:text-stone-100 mt-1">
              Historical Goetic Archive
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-stone-300 leading-relaxed">
              Examine selected grimoiric entities, their historical planetary ranks, metal correspondences, traditional offices, and Jungian psychological shadow deconstructions.
            </p>
          </div>

          <PillarExplorer pillar="demonology" themeConfig={explorerTheme} />
        </section>

        {/* Sacred Consultation / Inquiry Form */}
        <InquiryForm
          pillar="demonology"
          title="Submit an Archival or Shadow Work Inquiry"
          subtitle="Direct inquiries to our historical grimoiric research fellows and depth-psychology integration advisors."
          topicOptions={[
            { label: 'Archival Grimoire Analysis & Manuscript Provenance', value: 'Archival Grimoire Analysis' },
            { label: 'Jungian Shadow Complex Identification & Integration', value: 'Jungian Shadow Integration' },
            { label: 'Historical Talismanic Lamen Geometry & Metals', value: 'Lamen Geometry & Sympathetic Metals' },
            { label: 'Comparative Renaissance Demonology Research', value: 'Comparative Academic Research' },
          ]}
          themeConfig={formTheme}
        />
      </main>

      {/* Sanctuary Footer Navigation */}
      <footer className="mt-auto border-t border-stone-300 dark:border-stone-800 bg-white/60 dark:bg-[#040405]/80 py-10 px-4 text-center">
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
            <span className="text-stone-900 dark:text-white border-b-2 border-current pb-0.5">
              III. Demonology
            </span>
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
            Curatorial & Archival Department. All grimoiric materials presented strictly for historical, literary, and psychological study.
          </p>
        </div>
      </footer>
    </div>
  );
}
