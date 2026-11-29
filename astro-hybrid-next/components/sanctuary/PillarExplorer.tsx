'use client';

import React, { useState } from 'react';
import {
  Sun,
  Moon,
  Sparkles,
  Compass,
  Flame,
  Shield,
  Eye,
  BookOpen,
  Feather,
  Info,
  CheckCircle2,
} from 'lucide-react';

export type PillarType = 'astrology' | 'tantra' | 'demonology' | 'hoodoo';

interface ClassicalPlanet {
  id: string;
  name: string;
  latinName: string;
  glyph: string;
  metal: string;
  weekday: string;
  nature: string;
  domicile: string;
  exaltation: string;
  sphere: string;
  signification: string;
  magicalOffice: string;
}

interface ChakraData {
  id: string;
  name: string;
  sanskritName: string;
  bijaMantra: string;
  element: string;
  petalCount: number;
  location: string;
  colorName: string;
  colorClass: string;
  tattvaShape: string;
  deities: string;
  somaticFocus: string;
  transmutationNote: string;
}

interface GoeticSpirit {
  id: string;
  name: string;
  orderNumber: number;
  rank: string;
  metal: string;
  direction: string;
  legions: number;
  office: string;
  shadowArchetype: string;
  cautionNotice: string;
}

interface RootCurio {
  id: string;
  folkName: string;
  botanicalName: string;
  curioType: 'Root' | 'Herb' | 'Mineral' | 'Earth Curio';
  traditionalUses: string[];
  folkloreLineage: string;
  conjurePreparation: string;
  altarPairing: string;
}

// 1. Classical Septenary Planets (Astrology)
const CLASSICAL_PLANETS: ClassicalPlanet[] = [
  {
    id: 'sun',
    name: 'Sun',
    latinName: 'Sol',
    glyph: '☉',
    metal: 'Gold',
    weekday: 'Sunday (Dies Solis)',
    nature: 'Hot & Dry, Diurnal, Vital Principle',
    domicile: 'Leo',
    exaltation: 'Aries (19°)',
    sphere: '4th Sphere (Central Cosmological Pivot)',
    signification: 'The sovereign self, solar vitality, heart, gold standard of consciousness, creative illumination.',
    magicalOffice: 'Consecration of solar talismans, civic honor, vitality restoration, clear sight through shadows.',
  },
  {
    id: 'moon',
    name: 'Moon',
    latinName: 'Luna',
    glyph: '☽',
    metal: 'Silver',
    weekday: 'Monday (Dies Lunae)',
    nature: 'Cold & Moist, Nocturnal, Receptive Matrix',
    domicile: 'Cancer',
    exaltation: 'Taurus (3°)',
    sphere: '1st Sphere (Sublunary Threshold)',
    signification: 'Fluctuating mind (Manas), somatic memory, biological tides, nocturnal dreams, ancestral continuity.',
    magicalOffice: 'Talismanic timing, quickening gestation, dream incubation, purification washes, water scrying.',
  },
  {
    id: 'mars',
    name: 'Mars',
    latinName: 'Ares',
    glyph: '♂',
    metal: 'Iron',
    weekday: 'Tuesday (Dies Martis)',
    nature: 'Extremely Hot & Dry, Nocturnal Malefic, Severance',
    domicile: 'Aries & Scorpio',
    exaltation: 'Capricorn (28°)',
    sphere: '5th Sphere',
    signification: 'Kinetic drive, surgical boundary enforcement, defensive wrath, martial courage, heat of division.',
    magicalOffice: 'Severing parasitic psychic ties, protective iron spikes, martial courage, warding hostile intent.',
  },
  {
    id: 'mercury',
    name: 'Mercury',
    latinName: 'Hermes',
    glyph: '☿',
    metal: 'Quicksilver / Hydrargyrum',
    weekday: 'Wednesday (Dies Mercurii)',
    nature: 'Convertible & Variable, Neutral Common, Dialectical',
    domicile: 'Gemini & Virgo',
    exaltation: 'Virgo (15°)',
    sphere: '2nd Sphere',
    signification: 'Psychopomp, cross-boundary translation, syntax, commerce, analytical cognition, nervous network.',
    magicalOffice: 'Parchment inscription, rapid transport of prayers, cryptographic seals, linguistic mastery.',
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    latinName: 'Zeus',
    glyph: '♃',
    metal: 'Tin',
    weekday: 'Thursday (Dies Iovis)',
    nature: 'Moderately Hot & Moist, Diurnal Benefic, Expansive Grace',
    domicile: 'Sagittarius & Pisces',
    exaltation: 'Cancer (15°)',
    sphere: '6th Sphere',
    signification: 'Sovereign jurisprudence, philosophical synthesis, ethical expansion, abundance, benevolence.',
    magicalOffice: 'Acquisition of wealth, legal favor, philosophical elevation, pacification of discord.',
  },
  {
    id: 'venus',
    name: 'Venus',
    latinName: 'Aphrodite',
    glyph: '♀',
    metal: 'Copper',
    weekday: 'Friday (Dies Veneris)',
    nature: 'Moderately Cold & Moist, Nocturnal Benefic, Harmonic Binding',
    domicile: 'Taurus & Libra',
    exaltation: 'Pisces (27°)',
    sphere: '3rd Sphere',
    signification: 'Harmonic proportion, erotic attraction, aesthetic elegance, botanical fertility, relational synthesis.',
    magicalOffice: 'Erotic reconciliations, artistic inspiration, botanical unguents, harmonic talismans.',
  },
  {
    id: 'saturn',
    name: 'Saturn',
    latinName: 'Kronos',
    glyph: '♄',
    metal: 'Lead',
    weekday: 'Saturday (Dies Saturni)',
    nature: 'Extremely Cold & Dry, Diurnal Malefic, Structural Limit',
    domicile: 'Capricorn & Aquarius',
    exaltation: 'Libra (21°)',
    sphere: '7th Sphere (Outermost Classical Sphere)',
    signification: 'Chronos (Time), calcification, monastic solitude, mortality, distillation through decay, boundaries.',
    magicalOffice: 'Binding malicious actions, grounding volatile energies, contemplative stillness, ancestral root anchoring.',
  },
];

// 2. Shat-Chakras (Tantra)
const CHAKRAS: ChakraData[] = [
  {
    id: 'muladhara',
    name: 'Muladhara',
    sanskritName: 'मूलाधार',
    bijaMantra: 'LAM (लं)',
    element: 'Earth (Prithvi)',
    petalCount: 4,
    location: 'Perineum / Base of the Spine (Kanda)',
    colorName: 'Deep Cinnabar & Ochre',
    colorClass: 'text-amber-600 dark:text-amber-500',
    tattvaShape: 'Yellow Square with Inverted Triangle',
    deities: 'Ganesha & Dakini; Kundalini coiled 3.5 times asleep',
    somaticFocus: 'Skeletal gravity, survival instinct, excretory physiology, grounding the physical vessel.',
    transmutationNote: 'Transmutes raw fear of annihilation into unbreakable stability and somatic poise.',
  },
  {
    id: 'svadhisthana',
    name: 'Svadhisthana',
    sanskritName: 'स्वाधिष्ठान',
    bijaMantra: 'VAM (वं)',
    element: 'Water (Apas / Jala)',
    petalCount: 6,
    location: 'Root of Genitals / Sacral Triangle',
    colorName: 'Luminescent Vermilion',
    colorClass: 'text-orange-600 dark:text-orange-400',
    tattvaShape: 'Silver-White Crescent Moon in Water Matrix',
    deities: 'Vishnu & Rakini; Makara (Crocodile creature)',
    somaticFocus: 'Fluid circulation, reproductive currents, subconscious memory repositories (samskaras).',
    transmutationNote: 'Transmutes craving and instinctual clinging into ecstatic creative flow.',
  },
  {
    id: 'manipura',
    name: 'Manipura',
    sanskritName: 'मणिपूर',
    bijaMantra: 'RAM (रां)',
    element: 'Fire (Agni / Tejas)',
    petalCount: 10,
    location: 'Navel Nexus (Nabhi Mandala)',
    colorName: 'Solar Amber & Gold',
    colorClass: 'text-yellow-600 dark:text-yellow-400',
    tattvaShape: 'Inverted Red Triangle with Three Radiant Swastikas',
    deities: 'Rudra & Lakini; Ram (Agni vahana)',
    somaticFocus: 'Gastric fire (Jatharagni), metabolic digestion, willpower, assimilation of food and thought.',
    transmutationNote: 'Transmutes reactive anger and territorial dominance into focused spiritual tapas (heat).',
  },
  {
    id: 'anahata',
    name: 'Anahata',
    sanskritName: 'अनाहत',
    bijaMantra: 'YAM (यां)',
    element: 'Air (Vayu)',
    petalCount: 12,
    location: 'Heart Cavity (Hridaya)',
    colorName: 'Smoky Vermilion & Forest Emerald',
    colorClass: 'text-emerald-600 dark:text-emerald-400',
    tattvaShape: 'Shatkona (Hexagram of Intersecting Shiva-Shakti Triangles)',
    deities: 'Isha & Kakini; Unstruck Primordial Sound',
    somaticFocus: 'Pulmonary respiration, cardiac rhythm, arterial distribution, devotion without attachment.',
    transmutationNote: 'Transmutes grief and conditional affection into luminous, non-possessive compassion.',
  },
  {
    id: 'vishuddha',
    name: 'Vishuddha',
    sanskritName: 'विशुद्ध',
    bijaMantra: 'HAM (हां)',
    element: 'Space / Ether (Akasha)',
    petalCount: 16,
    location: 'Throat Center (Kantha)',
    colorName: 'Smoky Amethyst & Silver',
    colorClass: 'text-sky-600 dark:text-sky-400',
    tattvaShape: 'Pure White Circle inscribed within a Triangle',
    deities: 'Sadashiva & Shakini; Gajasura (Sixteen-Tusked White Elephant)',
    somaticFocus: 'Thyroid harmony, vocal resonance, filtration of poison (Halahala) into nectar (Amrita).',
    transmutationNote: 'Transmutes confusion of speech and shame into the authoritative utterance of Truth (Satya Vak).',
  },
  {
    id: 'ajna',
    name: 'Ajna',
    sanskritName: 'आज्ञा',
    bijaMantra: 'OM (ॐ)',
    element: 'Mahat / Primordial Mind Matrix',
    petalCount: 2,
    location: 'Between Eyebrows (Bhrumadhya)',
    colorName: 'Luminescent Indigo & Moon White',
    colorClass: 'text-indigo-600 dark:text-indigo-400',
    tattvaShape: 'White Lingam in an Inverted Golden Yoni',
    deities: 'Paramashiva & Hakini; Convergence of Ida, Pingala & Sushumna',
    somaticFocus: 'Direct noetic perception, pineal synthesis, cessation of duality, command center of will.',
    transmutationNote: 'Transmutes discursive intellectual doubt into instantaneous gnosis.',
  },
  {
    id: 'sahasrara',
    name: 'Sahasrara',
    sanskritName: 'सहस्रार',
    bijaMantra: 'Silent Visarga / Mahabindu',
    element: 'Supreme Consciousness (Paramatman)',
    petalCount: 1000,
    location: 'Crown Aperture (Brahmarandhra)',
    colorName: 'Infinite Diamond Light',
    colorClass: 'text-purple-600 dark:text-purple-300',
    tattvaShape: 'Thousand-Petaled Radiant Lotus with Full Moon Disc',
    deities: 'Non-Dual Shiva-Shakti Inseparability',
    somaticFocus: 'Transcendence of bodily limitation, total neurological coherence, cosmic immersion.',
    transmutationNote: 'Final dissolution of individual ego into the non-dual ocean of spontaneous awareness.',
  },
];

// 3. Goetic Spirits (Demonology - Academic & Psychological Shadow Study)
const GOETIC_SPIRITS: GoeticSpirit[] = [
  {
    id: 'bael',
    name: 'Bael (Baell)',
    orderNumber: 1,
    rank: 'King',
    metal: 'Sol / Gold',
    direction: 'East',
    legions: 66,
    office: 'Renders human perception subtle and unnoticeable; teaches the art of walking unseen through hostile terrain.',
    shadowArchetype: 'The Archetype of Invisibility & Social Disappearance: Examines how the psyche uses withdrawal to survive hostile environments while risking total erasure of authentic presence.',
    cautionNotice: 'Archival notice: Studied historically as a symbolic encoding of survival tactics under inquisitorial surveillance.',
  },
  {
    id: 'agares',
    name: 'Agares',
    orderNumber: 2,
    rank: 'Duke',
    metal: 'Venus / Copper',
    direction: 'East',
    legions: 31,
    office: 'Retrieves deserters and wanderers, teaches all languages instantly, overturns spiritual dignities.',
    shadowArchetype: 'The Compulsion of Flight: Represents the unconscious drive to run when intimacy or discipline demands responsibility, and the subsequent recovery of lost psychic fragments.',
    cautionNotice: 'Archival notice: In grimoiric taxonomy, Agares symbolizes the reconciliation of estranged parts of the self.',
  },
  {
    id: 'vassago',
    name: 'Vassago',
    orderNumber: 3,
    rank: 'Prince',
    metal: 'Jupiter / Tin',
    direction: 'North',
    legions: 26,
    office: 'Declares things past and to come, discovers hidden treasures and things concealed from sight.',
    shadowArchetype: 'Cryptomnesia & Buried Memory: The faculty of the unconscious mind to retain forgotten historical data and unearth emotional trauma stored below the threshold of waking awareness.',
    cautionNotice: 'Archival notice: Regarded in Renaissance demonology as one of the few benevolent spirits of the nocturnal hierarchy.',
  },
  {
    id: 'paimon',
    name: 'King Paimon',
    orderNumber: 9,
    rank: 'Great King',
    metal: 'Sol / Gold',
    direction: 'West (Obedient to Lucifer)',
    legions: 200,
    office: 'Teaches all arts and sciences, reveals hidden mysteries of the Earth and the Mind, binds human volition.',
    shadowArchetype: 'Intellectual Hubris & The Faustian Scholar: Reflects the obsessive academic pursuit of comprehensive mastery as a defense mechanism against emotional vulnerability.',
    cautionNotice: 'Archival notice: Paimon is preceded in historical texts by trumpets and cymbals, symbolizing the noisy inflation of the rational ego.',
  },
  {
    id: 'asmoday',
    name: 'Asmoday (Asmodeus)',
    orderNumber: 32,
    rank: 'Great King',
    metal: 'Sol / Gold',
    direction: 'East',
    legions: 72,
    office: 'Bestows the Ring of Virtues, teaches arithmetic, geometry, astronomy, and handicrafts; defends secret wealth.',
    shadowArchetype: 'Erotic Intensity & Libidinal Transmutation: Governs raw desire and passionate obsession, demanding that carnal fire be channeled into rigorous creative and intellectual craft.',
    cautionNotice: 'Archival notice: Historically framed as the custodian of buried creative genius corrupted by unchecked hedonism.',
  },
  {
    id: 'belial',
    name: 'Belial',
    orderNumber: 68,
    rank: 'King',
    metal: 'Sol / Gold',
    direction: 'South',
    legions: 80,
    office: 'Distributes civic dignities and high positions, reconciles friends, bestows reliable familiars.',
    shadowArchetype: 'Radical Lawlessness & Primal Autonomy: The archetype of non-compliance with corrupt social contracts, challenging the psyche to discern genuine internal sovereignty from antisocial rebellion.',
    cautionNotice: 'Archival notice: Described in the Lemegeton as demanding offerings of respect rather than commands.',
  },
];

// 4. Botanical Materia Medica & Curios (Hoodoo)
const HOODOO_CURIOS: RootCurio[] = [
  {
    id: 'high-john',
    folkName: 'High John the Conqueror Root',
    botanicalName: 'Ipomoea jalapa (Morning Glory family)',
    curioType: 'Root',
    traditionalUses: ['Unconquerable Willpower', 'Legal Dominance', 'Gambling Luck', 'Protection Against Oppression'],
    folkloreLineage: 'Named after the legendary folk ancestor High John, an African prince who could never be broken by enslavers, outsmarting masters through razor-sharp wit and laughter.',
    conjurePreparation: 'Carried whole in a red flannel mojo hand; dressed with whiskey, Florida Water, or Hoyt’s Cologne once weekly to feed the spirit of the root.',
    altarPairing: 'White candle, glass of cool spring water, silver dime, tobacco leaf.',
  },
  {
    id: 'five-finger-grass',
    folkName: 'Five Finger Grass',
    botanicalName: 'Potentilla simplex (Cinquefoil)',
    curioType: 'Herb',
    traditionalUses: ['Fivefold Blessing (Love, Money, Health, Power, Wisdom)', 'Hex-Reversal', 'Averting Malice'],
    folkloreLineage: 'The five serrated leaflets resemble the human hand outstretched in defense. Traditional practitioners hang dried bundles over entry lintels to stop uninvited spirits.',
    conjurePreparation: 'Steeped into floor washes with sea salt to cleanse homes of crossed conditions; dried leaves sewn into red flannel protection sachets.',
    altarPairing: 'Green candle for financial drawing or white candle for psychic cleansing.',
  },
  {
    id: 'master-of-woods',
    folkName: 'Master of the Woods',
    botanicalName: 'Galium odoratum (Sweet Woodruff)',
    curioType: 'Herb',
    traditionalUses: ['Commanding Respect', 'Overcoming Hostile Supervisors', 'Courtroom Pacification'],
    folkloreLineage: 'Harvested from deep shaded forest floors. Revered in Southern and Appalachian rootwork as the master herb that allows a humble worker to command the respect of magistrates.',
    conjurePreparation: 'Blended with High John root chips in Hoyt’s Cologne to dress the hands prior to crucial negotiations or courtroom testimonies.',
    altarPairing: 'Brown candle, High John oil, petition paper with supervisor’s name crossed.',
  },
  {
    id: 'queen-elizabeth',
    folkName: 'Queen Elizabeth Root',
    botanicalName: 'Iris germanica / Iris florentina (Orris Root)',
    curioType: 'Root',
    traditionalUses: ['Commanding Love', 'Female Sovereignty', 'Sweetening Relational Strife', 'Romantic Fidelity'],
    folkloreLineage: 'Known for its delicate violet aroma and pale rhizome. Traditionally held by women to command their households with poise and maintain romantic sway over partners.',
    conjurePreparation: 'Ground into fine sachet powder to dust intimate clothing; whole dried fingers carried with lodestones to bind lovers together.',
    altarPairing: 'Pink and red candles, sweet honey jar, rose petals, vanilla bean.',
  },
  {
    id: 'lodestone',
    folkName: 'Natural Magnetic Lodestone',
    botanicalName: 'Magnetite (Fe3O4 mineral curio)',
    curioType: 'Mineral',
    traditionalUses: ['Drawing Money & Customers', 'Magnetizing Opportunities', 'Binding Soulmates'],
    folkloreLineage: 'Treated not as a dead stone but as a living spirit that thirsts and hungers. Must be fed fine iron magnetic sand (lodestone food) every Friday to maintain its drawing power.',
    conjurePreparation: 'Paired as male (pyramidal) and female (rounded) stones; bathed in magnetic oil and wrapped in green or red flannel with cash currency.',
    altarPairing: 'Green glass plate, magnetic iron sand, silver coin, cinnamon stick.',
  },
  {
    id: 'graveyard-dirt',
    folkName: 'Sanctified Graveyard Dirt',
    botanicalName: 'Terra Sancta (Traditional cemetery earth)',
    curioType: 'Earth Curio',
    traditionalUses: ['Ancestral Guidance', 'Uncrossing Severe Hexes', 'Boundary Security', 'Courthouse Confusion'],
    folkloreLineage: 'Must never be stolen. Traditionally purchased from the grave of a known beloved ancestor or cooperative spirit with an offering of silver dimes, pennies, or sweet liquor.',
    conjurePreparation: 'Dusted along windowsill perimeters to block hostile workings; mixed with red brick dust and sulfur for uncrossable boundary lines.',
    altarPairing: 'Ancestral altar with cup of coffee, cool spring water, white taper candle.',
  },
];

interface PillarExplorerProps {
  pillar: PillarType;
  themeConfig: {
    activeTabBg: string;
    activeTabText: string;
    cardBg: string;
    cardBorder: string;
    badgeBg: string;
    badgeText: string;
    highlightBorder: string;
  };
}

export default function PillarExplorer({ pillar, themeConfig }: PillarExplorerProps) {
  // State for active item in each pillar
  const [selectedPlanetId, setSelectedPlanetId] = useState<string>('sun');
  const [selectedChakraId, setSelectedChakraId] = useState<string>('muladhara');
  const [selectedSpiritId, setSelectedSpiritId] = useState<string>('bael');
  const [selectedCurioId, setSelectedCurioId] = useState<string>('high-john');

  // Render Astrology: Classical Septenary Planetarium
  if (pillar === 'astrology') {
    const selectedPlanet =
      CLASSICAL_PLANETS.find((p) => p.id === selectedPlanetId) || CLASSICAL_PLANETS[0];

    return (
      <div className="space-y-8">
        {/* Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3" role="tablist" aria-label="Classical Septenary Planets">
          {CLASSICAL_PLANETS.map((planet) => {
            const isActive = planet.id === selectedPlanetId;
            return (
              <button
                key={planet.id}
                role="tab"
                aria-selected={isActive}
                aria-controls={`planet-panel-${planet.id}`}
                onClick={() => setSelectedPlanetId(planet.id)}
                className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                  isActive
                    ? `${themeConfig.activeTabBg} ${themeConfig.activeTabText} shadow-sm border ${themeConfig.highlightBorder}`
                    : 'bg-white/80 dark:bg-stone-900/80 text-slate-700 dark:text-stone-300 border border-slate-200 dark:border-stone-800 hover:border-amber-400'
                }`}
              >
                <span className="font-serif text-base sm:text-lg leading-none">{planet.glyph}</span>
                <span>{planet.name}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Planet Specimen Card */}
        <div
          id={`planet-panel-${selectedPlanet.id}`}
          role="tabpanel"
          className={`rounded-2xl border p-6 sm:p-8 backdrop-blur-sm ${themeConfig.cardBg} ${themeConfig.cardBorder} shadow-sm`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Visual Glyphic Anchor (4 cols) */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 rounded-xl bg-slate-50/80 dark:bg-stone-900/70 border border-slate-200/80 dark:border-stone-800 text-center">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-amber-100/80 dark:bg-amber-950/40 border border-amber-300/80 dark:border-amber-500/30 flex items-center justify-center text-4xl sm:text-5xl font-serif text-amber-700 dark:text-amber-400 shadow-inner mb-4">
                {selectedPlanet.glyph}
              </div>
              <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-stone-100">
                {selectedPlanet.name}
              </h3>
              <p className="text-xs font-mono text-slate-500 dark:text-stone-400 uppercase tracking-widest mt-0.5">
                {selectedPlanet.latinName} • {selectedPlanet.sphere}
              </p>
              <div className="mt-4 w-full pt-4 border-t border-slate-200 dark:border-stone-800 flex justify-between items-center text-xs">
                <span className="text-slate-500 dark:text-stone-400">Metal of Sphere:</span>
                <span className="font-mono font-bold text-slate-800 dark:text-stone-200">
                  {selectedPlanet.metal}
                </span>
              </div>
              <div className="mt-2 w-full flex justify-between items-center text-xs">
                <span className="text-slate-500 dark:text-stone-400">Weekday Ruler:</span>
                <span className="font-mono font-bold text-slate-800 dark:text-stone-200">
                  {selectedPlanet.weekday}
                </span>
              </div>
            </div>

            {/* In-Depth Classical Properties & Significations (8 cols) */}
            <div className="lg:col-span-8 space-y-5">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-stone-400">
                  Essential Quality & Temperament
                </span>
                <p className="text-base sm:text-lg font-medium text-slate-900 dark:text-stone-100 mt-1">
                  {selectedPlanet.nature}
                </p>
              </div>

              {/* Dignity Matrix */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3.5 rounded-xl bg-white/70 dark:bg-stone-900/60 border border-slate-200/80 dark:border-stone-800">
                  <span className="text-xs font-mono text-slate-400 dark:text-stone-500">Domicile / Rulership</span>
                  <p className="text-sm font-semibold text-slate-800 dark:text-stone-200 mt-0.5">
                    {selectedPlanet.domicile}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-white/70 dark:bg-stone-900/60 border border-slate-200/80 dark:border-stone-800">
                  <span className="text-xs font-mono text-slate-400 dark:text-stone-500">Exaltation Degree</span>
                  <p className="text-sm font-semibold text-slate-800 dark:text-stone-200 mt-0.5">
                    {selectedPlanet.exaltation}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-stone-400 mb-1">
                  Psychological & Cosmic Signification
                </h4>
                <p className="text-sm sm:text-base text-slate-700 dark:text-stone-300 leading-relaxed">
                  {selectedPlanet.signification}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-stone-900/70 border border-amber-200/60 dark:border-amber-500/20 text-xs sm:text-sm text-slate-700 dark:text-stone-300">
                <span className="font-semibold text-slate-900 dark:text-stone-100">Talismanic & Practical Office: </span>
                {selectedPlanet.magicalOffice}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render Tantra: Shat-Chakra System Explorer
  if (pillar === 'tantra') {
    const selectedChakra =
      CHAKRAS.find((c) => c.id === selectedChakraId) || CHAKRAS[0];

    return (
      <div className="space-y-8">
        {/* Chakra Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3" role="tablist" aria-label="Shat-Chakra System">
          {CHAKRAS.map((chakra, idx) => {
            const isActive = chakra.id === selectedChakraId;
            return (
              <button
                key={chakra.id}
                role="tab"
                aria-selected={isActive}
                aria-controls={`chakra-panel-${chakra.id}`}
                onClick={() => setSelectedChakraId(chakra.id)}
                className={`flex items-center gap-2 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-red-500 ${
                  isActive
                    ? `${themeConfig.activeTabBg} ${themeConfig.activeTabText} shadow-sm border ${themeConfig.highlightBorder}`
                    : 'bg-white/80 dark:bg-stone-900/80 text-slate-700 dark:text-stone-300 border border-slate-200 dark:border-stone-800 hover:border-red-400'
                }`}
              >
                <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-black/5 dark:bg-white/10">
                  {idx + 1}
                </span>
                <span>{chakra.name}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Chakra Specimen Display */}
        <div
          id={`chakra-panel-${selectedChakra.id}`}
          role="tabpanel"
          className={`rounded-2xl border p-6 sm:p-8 backdrop-blur-sm ${themeConfig.cardBg} ${themeConfig.cardBorder} shadow-sm`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Somatic Yantra Display (4 cols) */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 rounded-xl bg-slate-50/80 dark:bg-stone-900/70 border border-slate-200/80 dark:border-stone-800 text-center">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-red-100/80 dark:bg-red-950/40 border border-red-300/80 dark:border-red-500/30 flex items-center justify-center shadow-inner mb-4">
                <span className="text-2xl sm:text-3xl font-serif font-bold text-red-700 dark:text-red-400">
                  {selectedChakra.bijaMantra.split(' ')[0]}
                </span>
              </div>
              <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-stone-100">
                {selectedChakra.name}
              </h3>
              <p className="text-sm font-serif text-slate-500 dark:text-stone-400 mt-0.5">
                {selectedChakra.sanskritName}
              </p>
              <div className="mt-4 w-full pt-4 border-t border-slate-200 dark:border-stone-800 space-y-2 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 dark:text-stone-400">Bija Mantra:</span>
                  <span className="font-mono font-bold text-slate-800 dark:text-stone-200">
                    {selectedChakra.bijaMantra}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 dark:text-stone-400">Lotus Petals:</span>
                  <span className="font-mono font-bold text-slate-800 dark:text-stone-200">
                    {selectedChakra.petalCount} Petals
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 dark:text-stone-400">Tattva Element:</span>
                  <span className="font-mono font-bold text-slate-800 dark:text-stone-200">
                    {selectedChakra.element}
                  </span>
                </div>
              </div>
            </div>

            {/* Chakra Anatomy & Sadhana Application (8 cols) */}
            <div className="lg:col-span-8 space-y-5">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-stone-400">
                  Anatomical & Nadi Location
                </span>
                <p className="text-base sm:text-lg font-medium text-slate-900 dark:text-stone-100 mt-1">
                  {selectedChakra.location}
                </p>
              </div>

              {/* Geometry & Deities Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3.5 rounded-xl bg-white/70 dark:bg-stone-900/60 border border-slate-200/80 dark:border-stone-800">
                  <span className="text-xs font-mono text-slate-400 dark:text-stone-500">Tattva Geometric Shape</span>
                  <p className="text-sm font-semibold text-slate-800 dark:text-stone-200 mt-0.5">
                    {selectedChakra.tattvaShape}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-white/70 dark:bg-stone-900/60 border border-slate-200/80 dark:border-stone-800">
                  <span className="text-xs font-mono text-slate-400 dark:text-stone-500">Residing Shaktis & Deities</span>
                  <p className="text-sm font-semibold text-slate-800 dark:text-stone-200 mt-0.5">
                    {selectedChakra.deities}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-stone-400 mb-1">
                  Somatic Physiology & Breath Convergence
                </h4>
                <p className="text-sm sm:text-base text-slate-700 dark:text-stone-300 leading-relaxed">
                  {selectedChakra.somaticFocus}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-red-50/70 dark:bg-stone-900/70 border border-red-200/60 dark:border-red-500/20 text-xs sm:text-sm text-slate-700 dark:text-stone-300">
                <span className="font-semibold text-slate-900 dark:text-stone-100">Alchemical Transmutation: </span>
                {selectedChakra.transmutationNote}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render Demonology: Historical & Psychological Goetic Archive
  if (pillar === 'demonology') {
    const selectedSpirit =
      GOETIC_SPIRITS.find((s) => s.id === selectedSpiritId) || GOETIC_SPIRITS[0];

    return (
      <div className="space-y-8">
        {/* Archival Framework Notice */}
        <div className="p-4 rounded-xl bg-slate-100 dark:bg-stone-900 border border-slate-300 dark:border-stone-800 flex items-start gap-3 text-xs sm:text-sm text-slate-700 dark:text-stone-300">
          <Info className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
          <p>
            <strong>Critical Curatorial Framing:</strong> This registry presents grimoiric taxonomy from the <em>Lemegeton Clavicula Salomonis</em> (17th c.) strictly as a historical, literary, and Jungian psychological artifact of early modern shadow projection—never as a manual or invitation for spiritual evocation.
          </p>
        </div>

        {/* Spirit Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3" role="tablist" aria-label="Goetic Spirits Registry">
          {GOETIC_SPIRITS.map((spirit) => {
            const isActive = spirit.id === selectedSpiritId;
            return (
              <button
                key={spirit.id}
                role="tab"
                aria-selected={isActive}
                aria-controls={`spirit-panel-${spirit.id}`}
                onClick={() => setSelectedSpiritId(spirit.id)}
                className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-stone-500 ${
                  isActive
                    ? `${themeConfig.activeTabBg} ${themeConfig.activeTabText} shadow-sm border ${themeConfig.highlightBorder}`
                    : 'bg-white/80 dark:bg-stone-900/80 text-slate-700 dark:text-stone-300 border border-slate-200 dark:border-stone-800 hover:border-slate-400'
                }`}
              >
                <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-black/5 dark:bg-white/10">
                  № {spirit.orderNumber}
                </span>
                <span>{spirit.name}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Spirit Archive Record */}
        <div
          id={`spirit-panel-${selectedSpirit.id}`}
          role="tabpanel"
          className={`rounded-2xl border p-6 sm:p-8 backdrop-blur-sm ${themeConfig.cardBg} ${themeConfig.cardBorder} shadow-sm`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Chalcography Seal Anchor (4 cols) */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 rounded-xl bg-slate-100/90 dark:bg-stone-900/90 border border-slate-300 dark:border-stone-800 text-center">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-stone-900 dark:bg-black border border-stone-700 flex items-center justify-center text-stone-200 font-mono text-xs shadow-inner mb-4 p-2 text-center">
                <span>[GRIMOIRE SEAL ARCHIVE]</span>
              </div>
              <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-stone-100">
                {selectedSpirit.name}
              </h3>
              <p className="text-xs font-mono text-slate-500 dark:text-stone-400 uppercase tracking-widest mt-0.5">
                {selectedSpirit.rank} • Order № {selectedSpirit.orderNumber}
              </p>
              <div className="mt-4 w-full pt-4 border-t border-slate-300 dark:border-stone-800 space-y-2 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 dark:text-stone-400">Planetary Metal:</span>
                  <span className="font-mono font-bold text-slate-800 dark:text-stone-200">
                    {selectedSpirit.metal}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 dark:text-stone-400">Cardinal Direction:</span>
                  <span className="font-mono font-bold text-slate-800 dark:text-stone-200">
                    {selectedSpirit.direction}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 dark:text-stone-400">Legions Commanded:</span>
                  <span className="font-mono font-bold text-slate-800 dark:text-stone-200">
                    {selectedSpirit.legions} Legions
                  </span>
                </div>
              </div>
            </div>

            {/* Historical Office & Psychological Deconstruction (8 cols) */}
            <div className="lg:col-span-8 space-y-5">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-stone-400">
                  Historical Office per Weyer / Lemegeton
                </span>
                <p className="text-sm sm:text-base text-slate-800 dark:text-stone-200 leading-relaxed mt-1">
                  {selectedSpirit.office}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/80 dark:bg-stone-900/80 border border-slate-300 dark:border-stone-800">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-stone-400 block mb-1">
                  Jungian Shadow Work Deconstruction
                </span>
                <p className="text-sm sm:text-base text-slate-700 dark:text-stone-300 leading-relaxed">
                  {selectedSpirit.shadowArchetype}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-100/90 dark:bg-stone-900/60 border border-slate-200 dark:border-stone-800 text-xs italic text-slate-600 dark:text-stone-400">
                {selectedSpirit.cautionNotice}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render Hoodoo: Southern Conjure Botanical & Curio Dictionary
  if (pillar === 'hoodoo') {
    const selectedCurio =
      HOODOO_CURIOS.find((c) => c.id === selectedCurioId) || HOODOO_CURIOS[0];

    return (
      <div className="space-y-8">
        {/* Curio Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3" role="tablist" aria-label="Materia Medica Curio Dictionary">
          {HOODOO_CURIOS.map((curio) => {
            const isActive = curio.id === selectedCurioId;
            return (
              <button
                key={curio.id}
                role="tab"
                aria-selected={isActive}
                aria-controls={`curio-panel-${curio.id}`}
                onClick={() => setSelectedCurioId(curio.id)}
                className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-amber-700 ${
                  isActive
                    ? `${themeConfig.activeTabBg} ${themeConfig.activeTabText} shadow-sm border ${themeConfig.highlightBorder}`
                    : 'bg-white/80 dark:bg-stone-900/80 text-slate-700 dark:text-stone-300 border border-slate-200 dark:border-stone-800 hover:border-amber-600'
                }`}
              >
                <span className="text-xs px-1.5 py-0.5 rounded bg-amber-900/10 dark:bg-amber-100/10 font-mono">
                  {curio.curioType}
                </span>
                <span>{curio.folkName.split(' ')[0]} {curio.folkName.split(' ')[1] || ''}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Curio Record Display */}
        <div
          id={`curio-panel-${selectedCurio.id}`}
          role="tabpanel"
          className={`rounded-2xl border p-6 sm:p-8 backdrop-blur-sm ${themeConfig.cardBg} ${themeConfig.cardBorder} shadow-sm`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Curio Specimen Card (4 cols) */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 rounded-xl bg-amber-50/70 dark:bg-stone-900/70 border border-amber-200/80 dark:border-stone-800 text-center">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-amber-200/60 dark:bg-amber-950/40 border border-amber-400/60 dark:border-amber-600/30 flex items-center justify-center text-3xl text-amber-900 dark:text-amber-400 shadow-inner mb-4">
                <Feather className="w-10 h-10" />
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 dark:text-stone-100">
                {selectedCurio.folkName}
              </h3>
              <p className="text-xs font-mono text-slate-500 dark:text-stone-400 italic mt-0.5">
                {selectedCurio.botanicalName}
              </p>
              <div className="mt-4 w-full pt-4 border-t border-amber-200/60 dark:border-stone-800 space-y-2 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 dark:text-stone-400">Materia Classification:</span>
                  <span className="font-mono font-bold text-slate-800 dark:text-stone-200">
                    {selectedCurio.curioType}
                  </span>
                </div>
                <div className="text-left pt-2">
                  <span className="text-slate-500 dark:text-stone-400 block mb-1.5 font-medium">Traditional Uses:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCurio.traditionalUses.map((use, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100/90 dark:bg-amber-950/80 text-amber-900 dark:text-amber-200 border border-amber-200 dark:border-amber-900"
                      >
                        {use}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Folk Lineage & Conjure Dressing Procedure (8 cols) */}
            <div className="lg:col-span-8 space-y-5">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-stone-400">
                  Folklore & Ancestral Lineage
                </span>
                <p className="text-sm sm:text-base text-slate-800 dark:text-stone-200 leading-relaxed mt-1">
                  {selectedCurio.folkloreLineage}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/70 dark:bg-stone-900/60 border border-slate-200/80 dark:border-stone-800">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-stone-400 mb-1">
                  Mojo Hand Preparation & Feeding Ritual
                </h4>
                <p className="text-sm sm:text-base text-slate-700 dark:text-stone-300 leading-relaxed">
                  {selectedCurio.conjurePreparation}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-stone-900/70 border border-amber-200/60 dark:border-amber-700/30 text-xs sm:text-sm text-slate-700 dark:text-stone-300">
                <span className="font-semibold text-slate-900 dark:text-stone-100">Altar Offerings & Elemental Sympathy: </span>
                {selectedCurio.altarPairing}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
