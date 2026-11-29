import React from 'react';
import Link from 'next/link';
import { Feather, Sparkles, Compass, Heart, Shield, ArrowRight } from 'lucide-react';
import Navbar from '../../components/Navbar';
import PillarHero from '../../components/sanctuary/PillarHero';
import SubsectionCard from '../../components/sanctuary/SubsectionCard';
import PillarExplorer from '../../components/sanctuary/PillarExplorer';
import InquiryForm from '../../components/sanctuary/InquiryForm';
import MojoWorkbench from './MojoWorkbench';

export const metadata = {
  title: 'Hoodoo Sanctuary | Southern Rootwork, Ancestor Veneration & Traditional Conjure',
  description: 'Explore authentic African American folk conjure, botanical materia medica, ancestral altar protocols, and living mojo hand construction.',
};

export default function HoodooPage() {
  const themeConfig = {
    badgeBg: 'bg-amber-100/90 dark:bg-[#451A03]/60',
    badgeText: 'text-amber-950 dark:text-[#F7F2EA]',
    badgeBorder: 'border-amber-300/80 dark:border-amber-800/50',
    accentGradient: 'from-amber-800 via-[#92400E] to-amber-600 dark:from-[#F7F2EA] dark:via-[#D97706] dark:to-amber-500',
    quoteBorder: 'border-amber-400 dark:border-amber-800/60',
    quoteBg: 'bg-white/80 dark:bg-[#180D05]/70',
    primaryBtnBg: 'bg-amber-800 dark:bg-[#D97706]',
    primaryBtnHover: 'hover:bg-amber-900 dark:hover:bg-[#F7F2EA]',
    primaryBtnText: 'text-white dark:text-[#180D05]',
    secondaryBtnBorder: 'border-amber-300 dark:border-amber-800/50',
    secondaryBtnHover: 'hover:bg-amber-100/60 dark:hover:bg-[#451A03]/40',
    ambientGlow: 'bg-amber-500/20 dark:bg-[#78350F]/40',
  };

  const cardTheme = {
    accentBorder: 'border-amber-200/80 dark:border-[#451A03]/80',
    accentBg: 'bg-white/70 dark:bg-[#180D05]/50',
    accentText: 'text-amber-900 dark:text-[#D97706]',
    iconBg: 'bg-amber-100/90 dark:bg-[#451A03]/70',
    iconColor: 'text-amber-800 dark:text-[#D97706]',
  };

  const explorerTheme = {
    activeTabBg: 'bg-amber-800 dark:bg-[#D97706]',
    activeTabText: 'text-white dark:text-[#180D05]',
    cardBg: 'bg-white/90 dark:bg-[#180D05]/80',
    cardBorder: 'border-amber-300/80 dark:border-amber-800/50',
    badgeBg: 'bg-amber-100 dark:bg-[#451A03]/70',
    badgeText: 'text-amber-950 dark:text-[#F7F2EA]',
    highlightBorder: 'border-amber-700 dark:border-[#D97706]',
  };

  const formTheme = {
    formBg: 'bg-white/80 dark:bg-[#180D05]/70',
    formBorder: 'border-amber-300/80 dark:border-amber-800/50',
    accentBtnBg: 'bg-amber-800 dark:bg-[#D97706]',
    accentBtnHover: 'hover:bg-amber-900 dark:hover:bg-[#F7F2EA]',
    accentBtnText: 'text-white dark:text-[#180D05]',
    focusRing: 'focus:ring-amber-700 dark:focus:ring-amber-500',
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFBF5] dark:bg-[#0D0804] text-slate-900 dark:text-[#F7F2EA] transition-colors">
      <Navbar />

      {/* Pillar Hero */}
      <PillarHero
        pillarId="hoodoo"
        traditionBadge="Pillar IV • Traditional Southern Conjure & Rootwork"
        badgeIcon={Feather}
        title="Botanical Allies &"
        titleAccent="The Wisdom of the Crossroads"
        leadParagraph="Born of African spiritual survival, Indigenous botanical kinship, and European folk grimoiric cross-pollination, Hoodoo is a grounded, pragmatic tradition of working directly with the living spirit in roots, graveyard dirt, waters, and ancestors."
        citationText="Every root has a tongue and every stone has an ear. Speak respectfully to the ground before you take, leave silver for the spirit, and remember that blood calls to blood across the veil."
        citationSource="Zora Neale Hurston, Mules and Men (1935) & Traditional Conjure Elder Oral Lineage"
        primaryCtaLabel="Inspect Curio Dictionary"
        primaryCtaHref="#explorer"
        secondaryCtaLabel="Request Rootwork Consultation"
        secondaryCtaHref="#inquiry"
        themeConfig={themeConfig}
      />

      {/* Main Architectural Body */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-16 sm:space-y-24">
        {/* Subsection 1: Botanical Materia Medica */}
        <SubsectionCard
          id="botanical-materia"
          title="Botanical Materia Medica & The Living Root"
          tagline="Herbal Kinship and Chthonic Sympathy in Southern Soil"
          icon={Feather}
          layoutVariant="split"
          paragraphs={[
            "In Hoodoo, plants and roots are not inanimate chemical compounds; they are living persons endowed by the Creator with distinct spiritual temperaments, virtues, and alliances. The rootworker does not command nature with arrogant pride; rather, they form respectful treaties with the spirits of the forest floor.",
            "Roots such as High John the Conqueror, Five Finger Grass, Master of the Woods, and Queen Elizabeth carry precise spiritual offices: High John bestows unconquerable masculine fortitude; Five Finger Grass shields five arenas of life; and Master of the Woods compels magistrates and hostile overseers to yield.",
            "Before digging any root, the traditional worker knocks three times upon the soil, prays an offering psalm, and drops three copper pennies or silver coins into the earth as payment to the plant spirit for its cooperative labor.",
          ]}
          metadataList={[
            { label: 'Primary Botanical', value: 'High John the Conqueror (Ipomoea jalapa)' },
            { label: 'Harvest Protocol', value: 'Silver / Copper Payment to the Soil' },
            { label: 'Axiom of Kinship', value: 'Treaties with Living Plant Spirits' },
            { label: 'Herbal Offices', value: 'Mastery, Protection, Uncrossing & Draw' },
          ]}
          quote={{
            text: 'You cannot buy conjure in a glass bottle off a shelf. You have to walk into the woods before sunrise, talk to the root like your brother, and leave your coin in the hole.',
            source: 'Harry Middleton Hyatt, Hoodoo - Conjuration - Witchcraft - Rootwork (Vol. II)',
          }}
          keyTakeaway="Roots are spiritual allies whose potency depends upon honorable payment and living relationship, not mechanical usage."
          themeConfig={cardTheme}
        />

        {/* Memorable Moment: Mojo Hand Workbench */}
        <section className="scroll-mt-20">
          <MojoWorkbench />
        </section>

        {/* Subsection 2: Ancestor Veneration & Altar Protocols */}
        <SubsectionCard
          id="ancestor-altars"
          title="Ancestor Veneration & Altar Protocols"
          tagline="Cool Water, Headstones, and the Unbroken Line of Blood"
          icon={Heart}
          layoutVariant="specimen"
          paragraphs={[
            "At the heart of all authentic Hoodoo practice lies the ancestral altar. The ancestors (those who walked the hard road before us and whose blood runs in our veins) are our primary protectors, advocates, and intercessors before the divine.",
            "An ancestral altar is founded upon simplicity and purity: a clean white cotton cloth, a clear glass of fresh cool spring water changed every Monday morning, a white candle, and a small offering of tobacco, black coffee, or sweet cornbread. The water acts as a mirror through which ancestral voices cross from the cool realm of the dead into waking consciousness.",
            "When working in cemeteries, strict sacred etiquette is mandatory: dirt must only be gathered from the grave of an ancestor who loved you, paid for with a silver coin or sweet whiskey poured at the headstone, and the cemetery gate must be exited backward without looking over the left shoulder.",
          ]}
          metadataList={[
            { label: 'Altar Foundations', value: 'Clear Glass of Spring Water & White Taper' },
            { label: 'Offering Day', value: 'Every Monday Morning (Lunar Day of Souls)' },
            { label: 'Cemetery Currency', value: 'Silver Mercury Dimes & Kentucky Bourbon' },
            { label: 'Boundary Ward', value: 'Red Brick Dust & Sulfur Across Thresholds' },
          ]}
          keyTakeaway="Without the living favor of the ancestors, rootwork is merely empty superstition; fed with water and light, the lineage becomes an impenetrable shield."
          themeConfig={cardTheme}
        />

        {/* Subsection 3: Mojo Hands & Conjure Bags */}
        <SubsectionCard
          id="mojo-hands"
          title="Mojo Hands, Tobies & Conjure Bags"
          tagline="The Genesis of the Portable Living Spirit"
          icon={Shield}
          layoutVariant="editorial"
          paragraphs={[
            "A Mojo hand—variously called a toby, conjure bag, nation sack, or flannel jack—is a portable spirit dwelling crafted to protect, draw wealth, or command victory. Sewn from pure wool flannel (red for vitality and passion, green for financial increase, or unbleached calico for boundary defense), it houses an odd number of sympathetic curios: typically three, five, or seven botanical roots, mineral lodestones, animal curios, and personal links.",
            "The assembly of a mojo bag is an intimate ritual of birth. The worker places each curio into the flannel while naming its specific task, recites the appropriate Psalms of King David, and breathes three warm breaths into the open mouth of the bag—imparting vital life-force (Prana/Pneuma) into the assembled curios.",
            "Once tied with an odd number of knots and dressed with whiskey or cologne, the mojo bag is considered alive. It must never be seen or touched by another human being, and it must be 'fed' weekly with a splash of cologne or liquor to maintain its vitality and protective power.",
          ]}
          quote={{
            text: 'A mojo hand is not a dead charm you buy; it is a little person you raise and feed. Treat it like a faithful hound, and it will bite any hand that rises against you.',
            source: 'Traditional Georgia Sea Island Conjure Elder',
          }}
          keyTakeaway="A mojo hand is an ensouled spiritual entity whose power is sustained through devotion, secret carriage, and weekly feeding."
          themeConfig={cardTheme}
        />

        {/* Interactive Explorer Widget: Root & Curio Dictionary */}
        <section id="explorer" className="scroll-mt-20">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-amber-800 dark:text-[#D97706]">
              Interactive Materia Medica
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 dark:text-stone-100 mt-1">
              Southern Conjure Botanical & Curio Dictionary
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-stone-300 leading-relaxed">
              Explore traditional folk roots, botanical taxonomy, ancestral lineage, and the time-honored dressing procedures of traditional Hoodoo rootwork.
            </p>
          </div>

          <PillarExplorer pillar="hoodoo" themeConfig={explorerTheme} />
        </section>

        {/* Sacred Consultation / Inquiry Form */}
        <InquiryForm
          pillar="hoodoo"
          title="Request a Traditional Rootwork Consultation"
          subtitle="Submit your spiritual inquiry, custom mojo hand request, or ancestral reading petition to an experienced conjure practitioner."
          topicOptions={[
            { label: 'Custom Mojo Hand Consultation & Prescription', value: 'Custom Mojo Hand Assembly' },
            { label: 'Ancestor Altar Rectification & Guidance', value: 'Ancestor Altar Rectification' },
            { label: 'Uncrossing & Spiritual Cleansing Protocol', value: 'Uncrossing & Floor Wash Protocol' },
            { label: 'Courtroom Mastery & Legal Protection Reading', value: 'Courtroom & Legal Rootwork' },
          ]}
          themeConfig={formTheme}
        />
      </main>

      {/* Sanctuary Footer Navigation */}
      <footer className="mt-auto border-t border-amber-300/60 dark:border-amber-900/60 bg-white/60 dark:bg-[#0D0804]/80 py-10 px-4 text-center">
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
            <span className="text-amber-800 dark:text-[#D97706] border-b-2 border-current pb-0.5">
              IV. Hoodoo
            </span>
            <Link href="/spiritual-items" className="text-slate-600 dark:text-stone-300 hover:text-emerald-600 transition-colors">
              V. Spiritual Items
            </Link>
            <Link href="/free-meditations" className="text-slate-600 dark:text-stone-300 hover:text-purple-600 transition-colors">
              VI. Free Meditations
            </Link>
          </div>
          <p className="text-xs text-slate-500 dark:text-stone-500 pt-4">
            Traditional Southern Conjure & Rootwork. Dedicated to the preservation of African American folk spirituality, herbal medicine, and ancestral veneration.
          </p>
        </div>
      </footer>
    </div>
  );
}
