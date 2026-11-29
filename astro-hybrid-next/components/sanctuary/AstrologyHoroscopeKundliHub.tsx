'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Compass,
  Star,
  Sun,
  Moon,
  Heart,
  Briefcase,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Flame,
  Award,
  Zap,
} from 'lucide-react';

interface ZodiacForecast {
  sign: string;
  sanskrit: string;
  glyph: string;
  dates: string;
  element: string;
  ruler: string;
  daily: string;
  love: string;
  career: string;
  spiritual: string;
  gemstone: string;
  luckyColor: string;
  mantra: string;
}

const ZODIAC_FORECASTS: ZodiacForecast[] = [
  {
    sign: 'Aries',
    sanskrit: 'Mesha (मेष)',
    glyph: '♈',
    dates: 'Mar 21 – Apr 19',
    element: 'Agni (Fire)',
    ruler: 'Mangala (Mars)',
    daily: 'Mars casts an energetic sextile into your 1st house of vitality today. Initiating courageous creative and business ventures yields swift momentum. Avoid hasty words during midday negotiations.',
    love: 'Venus softens your fiery temperament. Single Aries encounter magnetic sparks in creative environments, while coupled Rams find harmony through spontaneous adventures.',
    career: 'Bold pitches, technical breakthroughs, and executive leadership are favored. Trust your instincts when solving complex logistical problems.',
    spiritual: 'Chant Om Bhaumaya Namaha facing south at twilight. Red coral and carnelian anchor your auric biofield.',
    gemstone: 'Red Coral (Moonga)',
    luckyColor: 'Deep Crimson & Saffron',
    mantra: 'Om Kraam Kreem Kroum Sah Bhaumaya Namaha',
  },
  {
    sign: 'Taurus',
    sanskrit: 'Vrishabha (वृषभ)',
    glyph: '♉',
    dates: 'Apr 20 – May 20',
    element: 'Prithvi (Earth)',
    ruler: 'Shukra (Venus)',
    daily: 'Rohini Nakshatra illuminates your innate aesthetic and financial discernment. A steady, grounded pace brings both prosperity and peace of mind.',
    love: 'Sensual intimacy and mutual devotion flourish. A romantic home-cooked dinner or a sincere token of appreciation creates lasting emotional bonds.',
    career: 'Auspicious currents for long-term capital allocation, real estate investments, and creative design reviews. Your patience is recognized.',
    spiritual: 'Honor Goddess Lakshmi by offering fragrant white flowers and lighting a pure ghee lamp at dusk.',
    gemstone: 'Diamond (Heera) or White Opal',
    luckyColor: 'Cream White & Jade Green',
    mantra: 'Om Draam Dreem Droum Sah Shukraya Namaha',
  },
  {
    sign: 'Gemini',
    sanskrit: 'Mithuna (मिथुन)',
    glyph: '♊',
    dates: 'May 21 – Jun 20',
    element: 'Vayu (Air)',
    ruler: 'Budha (Mercury)',
    daily: 'Budha stimulates your literary talents and rapid cognitive processing. Multi-channel communications flow effortlessly; balance mental agility with grounding breathwork.',
    love: 'Playful wit and deep intellectual communion dissolve lingering misunderstandings. Expect stimulating evening dialogues.',
    career: 'Exceptional breakthroughs in coding, publishing, public speaking, and trade negotiations. Write down sudden creative epiphanies.',
    spiritual: 'Practice 10 minutes of Nadi Shodhana pranayama to balance the solar and lunar energetic pathways.',
    gemstone: 'Emerald (Panna)',
    luckyColor: 'Emerald Green & Solar Yellow',
    mantra: 'Om Braam Breem Broum Sah Budhaya Namaha',
  },
  {
    sign: 'Cancer',
    sanskrit: 'Karka (कर्क)',
    glyph: '♋',
    dates: 'Jun 21 – Jul 22',
    element: 'Jala (Water)',
    ruler: 'Chandra (Moon)',
    daily: 'Chandra’s placement in Pushya illuminates your intuitive sanctuary. Psychic sensitivity is heightened; prioritize emotional equilibrium and family tranquility.',
    love: 'Your natural nurturing aura radiates warmth. A heart-to-heart conversation with your partner cements deep mutual trust.',
    career: 'Collaborative projects, architecture, and counseling thrive under today’s receptive energies. Protect your focus from external noise.',
    spiritual: 'Drink water consecrated in a silver vessel and meditate upon the serene lunar reflection.',
    gemstone: 'Natural Pearl (Moti) & Moonstone',
    luckyColor: 'Moonlight Silver & Pearl White',
    mantra: 'Om Shraam Shreem Shroum Sah Chandraya Namaha',
  },
  {
    sign: 'Leo',
    sanskrit: 'Simha (सिंह)',
    glyph: '♌',
    dates: 'Jul 23 – Aug 22',
    element: 'Agni (Fire)',
    ruler: 'Surya (Sun)',
    daily: 'Surya radiates majestic authority and magnetic confidence into your field. You command respect effortlessly in every gathering.',
    love: 'Warm generosity and grand romantic gestures are welcomed. Guard against royal pride when navigating minor opinions.',
    career: 'High-level presentations, executive decisions, and organizational vision gain celestial patronage. Claim your rightful spotlight.',
    spiritual: 'Perform Surya Namaskar at dawn facing east while invoking the sacred Gayatri Mantra for divine vitality.',
    gemstone: 'Ruby (Manikya)',
    luckyColor: 'Radiant Gold & Royal Ruby',
    mantra: 'Om Hraam Hreem Hroum Sah Suryaya Namaha',
  },
  {
    sign: 'Virgo',
    sanskrit: 'Kanya (कन्या)',
    glyph: '♍',
    dates: 'Aug 23 – Sep 22',
    element: 'Prithvi (Earth)',
    ruler: 'Budha (Mercury)',
    daily: 'Hasta Nakshatra bestows meticulous discernment, structural precision, and holistic healing acumen. Order emerges naturally from chaos.',
    love: 'Practical acts of service and quiet loyalty speak louder than grand words. Someone recognizes your unseen attentiveness.',
    career: 'Superb focus for financial audits, software architecture, clinical research, and editorial refinement. Zero flaws escape your eye.',
    spiritual: 'Practice bare-foot grounding on moist earth to discharge electromagnetic fatigue.',
    gemstone: 'Emerald (Panna) & Peridot',
    luckyColor: 'Forest Moss & Olive Green',
    mantra: 'Om Budhaya Namaha',
  },
  {
    sign: 'Libra',
    sanskrit: 'Tula (तुला)',
    glyph: '♎',
    dates: 'Sep 23 – Oct 22',
    element: 'Vayu (Air)',
    ruler: 'Shukra (Venus)',
    daily: 'The cosmic scales find sublime equilibrium. Your diplomatic skill resolves stubborn impasses and fosters elegant consensus.',
    love: 'Irresistible charm draws kindred connections. Ideal for marriage proposals, relationship renewals, and aesthetic collaborations.',
    career: 'Legal affairs, contract signatures, and partnership alliances receive maximum astral favor today.',
    spiritual: 'Anoint your heart chakra with natural sandalwood and meditate upon unconditional compassion.',
    gemstone: 'Diamond (Heera) & White Zircon',
    luckyColor: 'Pastel Rose & Luminous Opal',
    mantra: 'Om Shukraya Namaha',
  },
  {
    sign: 'Scorpio',
    sanskrit: 'Vrishchika (वृश्चिक)',
    glyph: '♏',
    dates: 'Oct 23 – Nov 21',
    element: 'Jala (Water)',
    ruler: 'Mangala & Ketu',
    daily: 'Deep esoteric intuition and transformative regeneration awaken within you. You perceive underlying motives with piercing lucidity.',
    love: 'Intense, soulful vulnerability creates unbreakable intimacy. Allow down defenses with those who have earned your trust.',
    career: 'Strategic research, cyber forensics, hidden asset valuation, and investigative breakthroughs prosper under today’s transits.',
    spiritual: 'Chant the Maha Mrityunjaya Mantra 108 times at twilight to transmute dense karma into golden spiritual shakti.',
    gemstone: 'Red Coral (Moonga) & Hessonite',
    luckyColor: 'Blood Crimson & Midnight Obsidian',
    mantra: 'Om Kram Kreem Kroum Sah Ketave Namaha',
  },
  {
    sign: 'Sagittarius',
    sanskrit: 'Dhanu (धनु)',
    glyph: '♐',
    dates: 'Nov 22 – Dec 21',
    element: 'Agni (Fire)',
    ruler: 'Guru (Jupiter)',
    daily: 'Guru’s expansive benevolence broadens your philosophical horizons. Visionary optimism and spontaneous good fortune align in your path.',
    love: 'Shared ideals and adventurous quests deepen romantic bonds. Singles encounter mentors who evolve into soulmates.',
    career: 'International ventures, higher educational publishing, and venture funding discussions advance with celestial ease.',
    spiritual: 'Offer yellow flowers and donate to spiritual teachers or animal shelters to activate Jupiter’s supreme grace.',
    gemstone: 'Yellow Sapphire (Pukhraj)',
    luckyColor: 'Solar Yellow & Royal Saffron',
    mantra: 'Om Graam Greem Groum Sah Gurave Namaha',
  },
  {
    sign: 'Capricorn',
    sanskrit: 'Makara (मकर)',
    glyph: '♑',
    dates: 'Dec 22 – Jan 19',
    element: 'Prithvi (Earth)',
    ruler: 'Shani (Saturn)',
    daily: 'Shani rewards your steadfast discipline and generational patience. The foundations you pour today will endure for decades.',
    love: 'Mature commitment and quiet loyalty outweigh transient flattery. A private pledge carries immense sacred weight.',
    career: 'Institutional authority, infrastructure architecture, corporate leadership, and long-term milestones receive solid backing.',
    spiritual: 'Light a pure sesame oil lamp on Saturday evening to dissolve karmic burdens and appease Lord Saturn.',
    gemstone: 'Blue Sapphire (Neelam)',
    luckyColor: 'Midnight Navy & Slate Charcoal',
    mantra: 'Om Sham Shanaishcharaya Namaha',
  },
  {
    sign: 'Aquarius',
    sanskrit: 'Kumbha (कुम्भ)',
    glyph: '♒',
    dates: 'Jan 20 – Feb 18',
    element: 'Vayu (Air)',
    ruler: 'Shani & Rahu',
    daily: 'Shatabhisha Nakshatra sparks revolutionary breakthroughs, humanitarian vision, and cosmic downloads. Think outside conventional boundaries.',
    love: 'Celebrate authentic uniqueness and intellectual freedom. True compatibility honors your sovereign independence.',
    career: 'Technological innovations, AI architectures, global networks, and scientific research gain extraordinary prestige.',
    spiritual: 'Meditate upon the boundless expanse of Akasha (Ether) to tap into universal consciousness.',
    gemstone: 'Blue Sapphire (Neelam) & Hessonite',
    luckyColor: 'Electric Indigo & Platinum Cyan',
    mantra: 'Om Raam Rahave Namaha',
  },
  {
    sign: 'Pisces',
    sanskrit: 'Meena (मीन)',
    glyph: '♓',
    dates: 'Feb 19 – Mar 20',
    element: 'Jala (Water)',
    ruler: 'Guru (Jupiter)',
    daily: 'Revati Nakshatra wraps you in oceanic serenity and mystical imagination. Your dreams contain authentic prophetic insight.',
    love: 'Soulful empathy and spiritual devotion transcend material boundaries. A profound karmic connection feels timeless.',
    career: 'Sacred arts, music, holistic healing, and empathetic writing achieve transcendent resonance and wide acclaim.',
    spiritual: 'Meditate while visualizing a moonlit ocean reflecting the infinite starry heavens. Chant Om Namah Shivaya.',
    gemstone: 'Yellow Sapphire (Pukhraj) & Aquamarine',
    luckyColor: 'Ocean Aquamarine & Golden Amber',
    mantra: 'Om Gurave Namaha',
  },
];

interface KundliType {
  id: string;
  name: string;
  sanskrit: string;
  purpose: string;
  description: string;
  keyHouses: string;
  bhavas: string;
}

const KUNDLI_TYPES: KundliType[] = [
  {
    id: 'd1-lagna',
    name: 'Janam Kundli (Lagna / D1 Chart)',
    sanskrit: 'जन्म कुण्डली (प्रथम भाव)',
    purpose: 'Core Natal Blueprint & Physical Destiny',
    description: 'The fundamental astrological chart computed from the exact horizon at the first breath. Maps the physical body, temperament, life vitality, longevity, and foundational karmic path across all 12 houses.',
    keyHouses: 'House 1 (Tanu/Self), House 4 (Sukha/Home), House 7 (Jaya/Spouse), House 10 (Karma/Career)',
    bhavas: 'Governs all 12 primary life dimensions',
  },
  {
    id: 'd9-navamsha',
    name: 'Navamsha Kundli (D9 Divisional Chart)',
    sanskrit: 'नवांश कुण्डली (धर्म व भाग्य)',
    purpose: 'Soul Dharma, Marriage & Second Half of Life',
    description: 'The supreme harmonic chart dividing each sign into nine 3°20′ segments. BPHS mandates Navamsha inspection for marriage compatibility, inherent spiritual potency (Dharma), and planetary dignity confirmation.',
    keyHouses: 'House 7 (Spouse & Marriage), House 9 (Dharma & Bhagya), Lagna (Inner Soul Character)',
    bhavas: 'Activates fully after age 28–32 or marriage',
  },
  {
    id: 'chandra-kundli',
    name: 'Chandra Kundli (Moon Chart)',
    sanskrit: 'चन्द्र कुण्डली (मनोबल व सुख)',
    purpose: 'Psychological Matrix, Emotions & Perception',
    description: 'Treats the natal Moon position as the 1st House. Reveals how the native experiences reality emotionally, subconscious instincts, relationships with mother and family, and mental resilience during stressful transits.',
    keyHouses: 'Chandra Lagna, 4th from Moon (Inner Peace), 7th from Moon (Emotional Bonds)',
    bhavas: 'Crucial for assessing mental peace and Gochar (Transits)',
  },
  {
    id: 'surya-kundli',
    name: 'Surya Kundli (Sun Chart)',
    sanskrit: 'सूर्य कुण्डली (आत्मबल व तेज)',
    purpose: 'Soul Purpose, Vitality & Professional Zenith',
    description: 'Rotates the natal Sun into the 1st House. Maps the divine Atman (soul essence), paternal inheritance, physical stamina, leadership authority, and public recognition in the worldly sphere.',
    keyHouses: 'Surya Lagna, 10th from Sun (Career Climax), 9th from Sun (Higher Purpose)',
    bhavas: 'Indicates vocational prestige and sovereign authority',
  },
  {
    id: 'shadbala-bhavabala',
    name: 'Shadbala & Bhavabala (Planetary Strengths)',
    sanskrit: 'षड्बल एवं भावबल विश्लेषण',
    purpose: 'Mathematical Potency of Planets & Houses',
    description: 'Parashara’s 6-fold mathematical strength system: Sthana (Positional), Dig (Directional), Kala (Temporal), Chesta (Motional), Naisargika (Natural), and Drik (Aspectual) Bala measured in Virupas and Rupas.',
    keyHouses: 'All 7 Grahas evaluated against BPHS minimum thresholds to determine true manifestation power',
    bhavas: 'Determines whether a planet can actually deliver its promised results',
  },
  {
    id: 'vimshottari-dasha',
    name: 'Vimshottari Dasha Timeline',
    sanskrit: 'विंशोत्तरी महादशा एवं अन्तर्दशा',
    purpose: 'The 120-Year Cosmic Clock of Karmic Timing',
    description: 'Calculated from the Moon’s exact degree within its birth Nakshatra. Reveals the precise periods when planetary karma ripens across Mahadasha, Antardasha, and Pratyantardasha levels.',
    keyHouses: 'Sun (6y), Moon (10y), Mars (7y), Rahu (18y), Jupiter (16y), Saturn (19y), Mercury (17y), Ketu (7y), Venus (20y)',
    bhavas: 'The definitive predictive tool of Vedic astrology',
  },
  {
    id: 'dosha-analysis',
    name: 'Dosha Evaluation (Manglik, Kaal Sarp, Sade Sati)',
    sanskrit: 'दोष विचार एवं शास्त्रीय परिहार',
    purpose: 'Karmic Obstacles & Authentic Shastric Remedies',
    description: 'Rigorous calculation of Manglik Dosha across 1st, 4th, 7th, 8th, and 12th houses with 14 classical cancellation rules, 12 types of Kaal Sarp Yoga, and Saturn’s 7.5-year Sade Sati transit cycles.',
    keyHouses: 'Mars placements, Rahu-Ketu nodal axis, Saturn transits over natal Moon',
    bhavas: 'Includes authentic gemological and Vedic mantra remedies',
  },
  {
    id: 'kundli-matching',
    name: 'Kundli Milan (Ashtakoota 36-Guna Matching)',
    sanskrit: 'अष्टकूट मिलान (३६ गुण परीक्षण)',
    purpose: 'Marital Compatibility & Spiritual Harmony',
    description: 'The ancient 36-point marital alignment matrix assessing Varna (1), Vashya (2), Tara (3), Yoni (4), Graha Maitri (5), Gana (6), Bhakoot (7), and Nadi (8 points) to ensure physiological, mental, and spiritual harmony.',
    keyHouses: 'Nadi Dosha checks, Bhakoot harmony, Venus-Mars synastry alignments',
    bhavas: 'Scores above 18 considered auspicious; 28+ denotes divine union',
  },
];

export default function AstrologyHoroscopeKundliHub() {
  const [activeMainTab, setActiveMainTab] = useState<'horoscopes' | 'kundli'>('horoscopes');
  const [selectedZodiacIdx, setSelectedZodiacIdx] = useState<number>(0);
  const [selectedHoroscopeSubTab, setSelectedHoroscopeSubTab] = useState<'daily' | 'love' | 'career' | 'spiritual'>('daily');
  const [selectedKundliId, setSelectedKundliId] = useState<string>('d1-lagna');

  const currentSign = ZODIAC_FORECASTS[selectedZodiacIdx];
  const currentKundli = KUNDLI_TYPES.find((k) => k.id === selectedKundliId) || KUNDLI_TYPES[0];

  return (
    <section className="relative rounded-3xl p-6 sm:p-10 border border-amber-300/80 dark:border-[#D4AF37]/40 bg-white/90 dark:bg-[#0B192C]/80 shadow-xl backdrop-blur-md">
      {/* Decorative Golden Corner Flourishes */}
      <div className="absolute top-3 left-3 text-amber-500/30 dark:text-[#D4AF37]/30 text-xs font-mono select-none">✦ 01</div>
      <div className="absolute top-3 right-3 text-amber-500/30 dark:text-[#D4AF37]/30 text-xs font-mono select-none">JYOTISH ✦</div>

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100/90 dark:bg-[#1E3E62]/60 border border-amber-300/80 dark:border-[#D4AF37]/40 text-amber-900 dark:text-[#F5E7B2] text-xs font-semibold uppercase tracking-widest mb-3">
          <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-[#D4AF37]" />
          <span>Complete Astrological Gateway</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-stone-100 tracking-tight">
          All Types of Horoscopes & Kundli
        </h2>
        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-stone-300 leading-relaxed">
          From daily planetary transits across the 12 zodiac signs to authentic BPHS Janam Kundli, Navamsha D9, and 36-Guna Ashtakoota compatibility matching.
        </p>
      </div>

      {/* Main Switcher: Horoscopes vs Kundli */}
      <div className="flex justify-center mb-8">
        <div className="inline-flex p-1.5 rounded-2xl bg-amber-100/80 dark:bg-[#060B12] border border-amber-300/80 dark:border-[#D4AF37]/40">
          <button
            type="button"
            onClick={() => setActiveMainTab('horoscopes')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all ${
              activeMainTab === 'horoscopes'
                ? 'bg-amber-600 dark:bg-[#D4AF37] text-white dark:text-[#060B12] shadow-md shadow-amber-500/20'
                : 'text-slate-700 dark:text-[#F5E7B2] hover:text-amber-600 dark:hover:text-[#D4AF37]'
            }`}
          >
            <Sun className="w-4 h-4" />
            <span>12-Zodiac Horoscopes</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveMainTab('kundli')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all ${
              activeMainTab === 'kundli'
                ? 'bg-amber-600 dark:bg-[#D4AF37] text-white dark:text-[#060B12] shadow-md shadow-amber-500/20'
                : 'text-slate-700 dark:text-[#F5E7B2] hover:text-amber-600 dark:hover:text-[#D4AF37]'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>All Types of Kundli</span>
          </button>
        </div>
      </div>

      {/* ──────────────────────────────────────────────────────────── */}
      {/* 1. HOROSCOPES SECTION */}
      {/* ──────────────────────────────────────────────────────────── */}
      {activeMainTab === 'horoscopes' && (
        <div className="space-y-6">
          {/* 12 Zodiac Sign Scroll Track */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 scrollbar-thin">
            {ZODIAC_FORECASTS.map((z, idx) => (
              <button
                key={z.sign}
                type="button"
                onClick={() => setSelectedZodiacIdx(idx)}
                className={`flex flex-col items-center justify-center min-w-[82px] py-2.5 px-2 rounded-xl border text-center transition-all ${
                  selectedZodiacIdx === idx
                    ? 'bg-gradient-to-b from-amber-600 to-amber-700 dark:from-[#D4AF37] dark:to-amber-600 text-white dark:text-[#060B12] border-amber-600 dark:border-[#D4AF37] shadow-md shadow-amber-500/20 scale-105'
                    : 'bg-white/60 dark:bg-[#060B12]/60 text-slate-700 dark:text-stone-300 border-amber-200/60 dark:border-stone-800 hover:border-amber-400 dark:hover:border-[#D4AF37]/50'
                }`}
              >
                <span className="text-xl mb-0.5">{z.glyph}</span>
                <span className="text-xs font-bold font-serif leading-tight">{z.sign}</span>
                <span className="text-[10px] opacity-75">{z.sanskrit.split(' ')[0]}</span>
              </button>
            ))}
          </div>

          {/* Detailed Horoscope Display Card */}
          <div className="rounded-2xl p-6 sm:p-8 bg-gradient-to-br from-white/80 via-amber-50/40 to-white/80 dark:from-[#060B12]/90 dark:via-[#0B192C]/90 dark:to-[#060B12]/90 border border-amber-300/80 dark:border-[#D4AF37]/40 shadow-inner">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Sign Identity Header (4 cols) */}
              <div className="lg:col-span-4 text-center lg:text-left space-y-4 border-b lg:border-b-0 lg:border-r border-amber-200/80 dark:border-stone-800 pb-6 lg:pb-0 lg:pr-6">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-amber-100 dark:bg-[#1E3E62]/60 border-2 border-amber-400 dark:border-[#D4AF37] text-4xl shadow-md shadow-amber-500/20 text-amber-700 dark:text-[#F5E7B2]">
                  {currentSign.glyph}
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 dark:text-stone-100">
                    {currentSign.sign}
                  </h3>
                  <div className="text-sm font-serif italic text-amber-700 dark:text-[#D4AF37]">
                    {currentSign.sanskrit}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-stone-400 mt-1">
                    {currentSign.dates}
                  </div>
                </div>

                <div className="space-y-1.5 text-xs text-slate-600 dark:text-stone-300">
                  <div className="flex justify-between py-1 border-b border-amber-100 dark:border-stone-800">
                    <span className="font-semibold text-slate-500 dark:text-stone-400">Element:</span>
                    <span className="font-bold text-amber-800 dark:text-[#F5E7B2]">{currentSign.element}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-amber-100 dark:border-stone-800">
                    <span className="font-semibold text-slate-500 dark:text-stone-400">Ruling Graha:</span>
                    <span className="font-bold text-amber-800 dark:text-[#F5E7B2]">{currentSign.ruler}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-amber-100 dark:border-stone-800">
                    <span className="font-semibold text-slate-500 dark:text-stone-400">Gemstone:</span>
                    <span className="font-bold text-amber-800 dark:text-[#F5E7B2]">{currentSign.gemstone}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="font-semibold text-slate-500 dark:text-stone-400">Lucky Colors:</span>
                    <span className="font-bold text-amber-800 dark:text-[#F5E7B2]">{currentSign.luckyColor}</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-amber-100/60 dark:bg-[#1E3E62]/40 border border-amber-200/80 dark:border-[#D4AF37]/30 text-xs text-amber-900 dark:text-[#F5E7B2]">
                  <span className="block font-semibold uppercase tracking-wider text-[10px] text-amber-700 dark:text-[#D4AF37] mb-1">
                    Sacred Beej Mantra
                  </span>
                  <span className="italic font-serif">{currentSign.mantra}</span>
                </div>
              </div>

              {/* Sub-Tabs & Detailed Readings (8 cols) */}
              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap gap-2 border-b border-amber-200/80 dark:border-stone-800 pb-3">
                  <button
                    type="button"
                    onClick={() => setSelectedHoroscopeSubTab('daily')}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      selectedHoroscopeSubTab === 'daily'
                        ? 'bg-amber-600 dark:bg-[#D4AF37] text-white dark:text-[#060B12]'
                        : 'text-slate-600 dark:text-stone-300 hover:text-amber-600 dark:hover:text-[#D4AF37]'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5" />
                    <span>Daily Flow</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedHoroscopeSubTab('love')}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      selectedHoroscopeSubTab === 'love'
                        ? 'bg-amber-600 dark:bg-[#D4AF37] text-white dark:text-[#060B12]'
                        : 'text-slate-600 dark:text-stone-300 hover:text-amber-600 dark:hover:text-[#D4AF37]'
                    }`}
                  >
                    <Heart className="w-3.5 h-3.5" />
                    <span>Love & Compatibility</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedHoroscopeSubTab('career')}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      selectedHoroscopeSubTab === 'career'
                        ? 'bg-amber-600 dark:bg-[#D4AF37] text-white dark:text-[#060B12]'
                        : 'text-slate-600 dark:text-stone-300 hover:text-amber-600 dark:hover:text-[#D4AF37]'
                    }`}
                  >
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>Career & Wealth</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedHoroscopeSubTab('spiritual')}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      selectedHoroscopeSubTab === 'spiritual'
                        ? 'bg-amber-600 dark:bg-[#D4AF37] text-white dark:text-[#060B12]'
                        : 'text-slate-600 dark:text-stone-300 hover:text-amber-600 dark:hover:text-[#D4AF37]'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Spiritual Sadhana</span>
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-white/70 dark:bg-[#060B12]/50 border border-amber-200/60 dark:border-stone-800 text-slate-700 dark:text-stone-200 text-sm sm:text-base leading-relaxed min-h-[140px] flex items-center">
                  <p>{currentSign[selectedHoroscopeSubTab]}</p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <div className="text-xs text-slate-500 dark:text-stone-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>Updated daily via astronomical ephemeris</span>
                  </div>

                  <Link
                    href="/freekundli"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-amber-600 to-amber-700 dark:from-[#D4AF37] dark:to-amber-600 dark:text-black shadow-sm hover:scale-[1.02] transition-all"
                  >
                    <span>Generate Full Janam Kundli</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────── */}
      {/* 2. KUNDLI TYPES SECTION */}
      {/* ──────────────────────────────────────────────────────────── */}
      {activeMainTab === 'kundli' && (
        <div className="space-y-6">
          {/* Kundli Types Grid Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {KUNDLI_TYPES.map((k) => (
              <button
                key={k.id}
                type="button"
                onClick={() => setSelectedKundliId(k.id)}
                className={`p-3 rounded-xl border text-left transition-all ${
                  selectedKundliId === k.id
                    ? 'bg-amber-600 dark:bg-[#D4AF37] text-white dark:text-[#060B12] border-amber-600 dark:border-[#D4AF37] shadow-md shadow-amber-500/20'
                    : 'bg-white/60 dark:bg-[#060B12]/60 text-slate-700 dark:text-stone-300 border-amber-200/60 dark:border-stone-800 hover:border-amber-400 dark:hover:border-[#D4AF37]/50'
                }`}
              >
                <div className="text-xs font-bold line-clamp-1">{k.name.split('(')[0]}</div>
                <div className="text-[10px] opacity-80 line-clamp-1 mt-0.5">{k.purpose}</div>
              </button>
            ))}
          </div>

          {/* Active Kundli Type Detail Card with SVG Diagram */}
          <div className="rounded-2xl p-6 sm:p-8 bg-gradient-to-br from-white/80 via-amber-50/40 to-white/80 dark:from-[#060B12]/90 dark:via-[#0B192C]/90 dark:to-[#060B12]/90 border border-amber-300/80 dark:border-[#D4AF37]/40 shadow-inner">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left: Authentic North Indian Kundali SVG Diagram (5 cols) */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center p-4 rounded-xl bg-white/70 dark:bg-[#060B12]/70 border border-amber-200/80 dark:border-[#D4AF37]/30 shadow-md">
                <div className="text-xs font-mono uppercase tracking-widest text-amber-700 dark:text-[#D4AF37] mb-3">
                  Sacred Diamond Matrix
                </div>
                {/* North Indian Diamond Chart SVG */}
                <svg className="w-56 h-56 sm:w-64 sm:h-64" viewBox="0 0 300 300" fill="none">
                  <rect x="5" y="5" width="290" height="290" stroke="currentColor" strokeWidth="2" className="text-amber-500 dark:text-[#D4AF37]" />
                  <line x1="5" y1="5" x2="295" y2="295" stroke="currentColor" strokeWidth="1.5" className="text-amber-500 dark:text-[#D4AF37]" />
                  <line x1="295" y1="5" x2="5" y2="295" stroke="currentColor" strokeWidth="1.5" className="text-amber-500 dark:text-[#D4AF37]" />
                  <polygon points="150,5 295,150 150,295 5,150" stroke="currentColor" strokeWidth="2" className="text-amber-600 dark:text-[#D4AF37]" fill="rgba(212,175,55,0.06)" />
                  {/* House Labels */}
                  <text x="146" y="55" fill="currentColor" fontSize="12" className="text-amber-700 dark:text-[#F5E7B2] font-mono">1</text>
                  <text x="150" y="80" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="bold" className="text-amber-800 dark:text-[#D4AF37]">ASC</text>
                  <text x="75" y="40" fill="currentColor" fontSize="11" className="text-slate-500 dark:text-stone-400">2</text>
                  <text x="35" y="75" fill="currentColor" fontSize="11" className="text-slate-500 dark:text-stone-400">3</text>
                  <text x="55" y="146" fill="currentColor" fontSize="11" className="text-slate-500 dark:text-stone-400">4</text>
                  <text x="35" y="225" fill="currentColor" fontSize="11" className="text-slate-500 dark:text-stone-400">5</text>
                  <text x="75" y="265" fill="currentColor" fontSize="11" className="text-slate-500 dark:text-stone-400">6</text>
                  <text x="146" y="245" fill="currentColor" fontSize="12" className="text-amber-700 dark:text-[#F5E7B2] font-mono">7</text>
                  <text x="150" y="225" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="bold" className="text-amber-800 dark:text-[#D4AF37]">JAYA</text>
                  <text x="225" y="265" fill="currentColor" fontSize="11" className="text-slate-500 dark:text-stone-400">8</text>
                  <text x="265" y="225" fill="currentColor" fontSize="11" className="text-slate-500 dark:text-stone-400">9</text>
                  <text x="245" y="146" fill="currentColor" fontSize="12" className="text-amber-700 dark:text-[#F5E7B2] font-mono">10</text>
                  <text x="215" y="155" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="bold" className="text-amber-800 dark:text-[#D4AF37]">KARMA</text>
                  <text x="265" y="75" fill="currentColor" fontSize="11" className="text-slate-500 dark:text-stone-400">11</text>
                  <text x="225" y="40" fill="currentColor" fontSize="11" className="text-slate-500 dark:text-stone-400">12</text>
                </svg>
                <span className="text-[11px] text-slate-500 dark:text-stone-400 mt-2">
                  North Indian Parashara Vedic Layout
                </span>
              </div>

              {/* Right: Kundli Information & Calculations (7 cols) */}
              <div className="lg:col-span-7 space-y-4">
                <div>
                  <span className="inline-block px-2.5 py-1 rounded bg-amber-100 dark:bg-[#1E3E62]/60 text-amber-900 dark:text-[#F5E7B2] text-xs font-bold uppercase tracking-wider mb-2">
                    {currentKundli.purpose}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 dark:text-stone-100">
                    {currentKundli.name}
                  </h3>
                  <div className="text-sm font-serif italic text-amber-700 dark:text-[#D4AF37]">
                    {currentKundli.sanskrit}
                  </div>
                </div>

                <p className="text-sm sm:text-base text-slate-700 dark:text-stone-300 leading-relaxed">
                  {currentKundli.description}
                </p>

                <div className="space-y-2 p-3.5 rounded-xl bg-amber-50/60 dark:bg-[#060B12]/60 border border-amber-200/80 dark:border-stone-800 text-xs">
                  <div>
                    <strong className="text-amber-800 dark:text-[#D4AF37]">Key Focal Houses: </strong>
                    <span className="text-slate-700 dark:text-stone-300">{currentKundli.keyHouses}</span>
                  </div>
                  <div>
                    <strong className="text-amber-800 dark:text-[#D4AF37]">Shastric Scope: </strong>
                    <span className="text-slate-700 dark:text-stone-300">{currentKundli.bhavas}</span>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/freekundli"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-amber-600 via-[#D4AF37] to-amber-700 dark:from-[#D4AF37] dark:to-amber-500 dark:text-black shadow-md shadow-amber-500/25 hover:scale-[1.02] transition-all"
                  >
                    <Compass className="w-4 h-4" />
                    <span>Generate Free Janam Kundli</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>

                  <Link
                    href="/kundali"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-slate-700 dark:text-[#F5E7B2] bg-white dark:bg-[#0B192C] border border-amber-200 dark:border-[#D4AF37]/40 hover:bg-amber-50 dark:hover:bg-[#1E3E62]/40 transition-all"
                  >
                    <span>Quick Kundli Form</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
