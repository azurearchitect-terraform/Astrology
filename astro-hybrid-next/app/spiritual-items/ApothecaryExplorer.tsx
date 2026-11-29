'use client';

import React, { useState } from 'react';
import {
  Sparkles,
  Shield,
  Heart,
  Flame,
  Award,
  Compass,
  CheckCircle2,
  Info,
  ArrowRight,
  Filter,
} from 'lucide-react';

interface SpiritualItem {
  id: string;
  name: string;
  sanskritName: string;
  category: 'yantras' | 'rudraksha' | 'gemstones' | 'smudges' | 'oils' | 'sound';
  origin: string;
  alignment: string;
  purpose: string;
  description: string;
  consecrationProtocol: string;
  altarPlacement: string;
  glyph: string;
}

const SPIRITUAL_ITEMS: SpiritualItem[] = [
  // 1. Yantras
  {
    id: 'sri-yantra',
    name: '24k Gold-Gilded Meru Sri Yantra',
    sanskritName: 'महा मेरु श्री यन्त्र (त्रिपुर सुन्दरी)',
    category: 'yantras',
    origin: 'Hand-cast in Kashi (Varanasi), 24k Gold Foil over Panchdhatu',
    alignment: 'Goddess Lalita Tripurasundari & Solar Sphere',
    purpose: 'Universal Abundance, Cosmic Harmony & Spiritual Liberation',
    description: 'The pinnacle of sacred geometry. Comprises 9 interlocking triangles radiating from the central Bindu point, creating 43 distinct sub-triangles. Radiates continuous high-vibrational harmonic shakti throughout the environment.',
    consecrationProtocol: 'Prana Pratishtha conducted over 21 dawn cycles with Sri Suktam and Lalita Sahasranama recitations.',
    altarPlacement: 'Northeast (Ishanya) corner, elevated on clean red silk facing East.',
    glyph: '☸️',
  },
  {
    id: 'kuber-yantra',
    name: 'Ashta Lakshmi & Kuber Yantra Plate',
    sanskritName: 'श्री कुबेर एवं अष्टलक्ष्मी यन्त्र',
    category: 'yantras',
    origin: 'Etched in Heavy Copper & Gold Leaf, Ujjain',
    alignment: 'Lord Kubera (Treasurer of the Devas) & Goddess Lakshmi',
    purpose: 'Wealth Manifestation, Business Stability & Debt Dissolution',
    description: 'Inscribed with the sacred numerical magic square of Kubera totaling 72 in all directions. Stabilizes fluctuating revenues and acts as an energetic magnet for legitimate commercial prosperity.',
    consecrationProtocol: 'Infused through 108 recitations of the Kubera Beej Mantra on Dhanteras and Shukla Paksha Fridays.',
    altarPlacement: 'North wall of home office, business cash vault, or temple shrine.',
    glyph: '🪙',
  },
  {
    id: 'mahamrityunjaya-yantra',
    name: 'Mahamrityunjaya Copper Healing Yantra',
    sanskritName: 'महामृत्युञ्जय यन्त्र (भगवान शिव)',
    category: 'yantras',
    origin: 'Haridwar Himalayan Sanctum, Pure Copper Plate',
    alignment: 'Lord Shiva (Tryambaka) & Amrita Nectar',
    purpose: 'Aura Fortification, Illness Defense & Protection from Accidents',
    description: 'The sovereign shield against untimely physical affliction and psychological despair. Transmutes fear of mortality into supreme spiritual tranquility and somatic resilience.',
    consecrationProtocol: 'Energized with 1,008 chants of the Tryambakam mantra bathed in holy Ganges water and bilva leaves.',
    altarPlacement: 'East-facing wall near the head of the bed or main meditation space.',
    glyph: '🔱',
  },

  // 2. Rudraksha
  {
    id: 'rudraksha-14-mukhi',
    name: '14 Mukhi Deva Mani Rudraksha (Nepal)',
    sanskritName: 'चतुर्दश मुखी रुद्राक्ष (देव मणि)',
    category: 'rudraksha',
    origin: 'Pristine Old-Growth Trees of Eastern Nepal',
    alignment: 'Lord Hanuman & Planet Saturn (Shani)',
    purpose: 'Awakening the 6th Sense (Ajna Chakra) & Karmic Invincibility',
    description: 'Regarded in the Shiva Purana as the most precious bead created from the eyes of Rudra. Worn to awaken sharp intuition, make flawless strategic decisions, and neutralize Saturnine Sade Sati distress.',
    consecrationProtocol: 'Purified with Panchamrit abhishek on an auspicious Pradosham evening with Om Hreem Namah invocations.',
    altarPlacement: 'Worn against the chest near the Anahata chakra or rested on a silver Shiva plate.',
    glyph: '📿',
  },
  {
    id: 'panchmukhi-mala',
    name: '108+1 Himalayan 5-Mukhi Chanting Mala',
    sanskritName: '१०८ मनके पञ्चमुखी रुद्राक्ष जप माला',
    category: 'rudraksha',
    origin: 'Uttarakhand Himalayan Foothills',
    alignment: 'Lord Shiva (Kalagni Rudra) & Guru (Jupiter)',
    purpose: 'Mantra Japa, Blood Pressure Balance & Mind Stillness',
    description: 'Traditional meditation mala hand-knotted in silk cord with a sacred Sumeru tassel. The five faces represent the five elemental faces of Shiva (Sadyojata, Vamadeva, Aghora, Tatpurusha, Ishana).',
    consecrationProtocol: 'Blessed with Vibhuti ash and sandalwood paste in continuous chanting chambers.',
    altarPlacement: 'Kept in a consecrated silk Gomukhi japa pouch when not engaged in sacred prayer.',
    glyph: '🪢',
  },

  // 3. Gemstones
  {
    id: 'gemstone-pukhraj',
    name: 'Unheated Ceylon Yellow Sapphire (Pukhraj)',
    sanskritName: 'प्राकृतिक गुरु रत्न (पुखराज)',
    category: 'gemstones',
    origin: 'Ratnapura, Sri Lanka (Certified Untreated, Loupe Clean)',
    alignment: 'Guru / Brihaspati (Jupiter)',
    purpose: 'Supreme Wisdom, Dharmic Marriage & Financial Expansion',
    description: 'Vibrates with warm yellow golden prana, aligning directly with the expansive rays of Jupiter. Recommended for scholars, spiritual preceptors, executives, and those seeking matrimonial blessing.',
    consecrationProtocol: 'Consecrated at Thursday sunrise during Shukla Paksha with 19,000 Brihaspati Beej recitations.',
    altarPlacement: 'Mounted in 22k yellow gold or punchdhatu, worn on the right-hand index finger.',
    glyph: '🟡',
  },
  {
    id: 'gemstone-neelam',
    name: 'Royal Blue Kashmiri Sapphire (Neelam)',
    sanskritName: 'प्राकृतिक शनि रत्न (इन्द्रनीलम्)',
    category: 'gemstones',
    origin: 'Kashmir / Ceylon Deep Pit Extraction',
    alignment: 'Lord Shani (Saturn) & Crown Center',
    purpose: 'Sudden Windfalls, Karmic Discipline & Psychic Protection',
    description: 'The most swift-acting and commanding of the Navaratna gems. Penetrates cognitive fog, grounds erratic emotional temperament, and commands instant respect from adversaries.',
    consecrationProtocol: 'Tested through a 3-night pillow resonance trial, followed by Saturday twilight Shani puja.',
    altarPlacement: 'Set in white gold or panchdhatu, worn on the middle finger after Saturn mantra consecration.',
    glyph: '🔵',
  },

  // 4. Smudges & Resins
  {
    id: 'smudge-copal',
    name: 'Peruvian Sacred White Copal & Palo Santo',
    sanskritName: 'पवित्र धूप एवं मरुधूम (ऊर्जा शोधन)',
    category: 'smudges',
    origin: 'Ethically Wildcrafted in Oxapampa, Peru & Oaxaca, Mexico',
    alignment: 'Solar Prana & Elemental Fire / Air',
    purpose: 'Negative Aura Cleansing, Ether Purification & Consecration',
    description: 'Known by the Maya as the "Bread of the Gods." Burning this pure resin produces a citrusy, ethereal smoke that sweeps stagnant electromagnetic radiation and low-frequency astral residue out of rooms.',
    consecrationProtocol: 'Harvested under full moon cycles with traditional prayers of gratitude to the tree spirits.',
    altarPlacement: 'Burned in an abalone shell or hand-hammered brass censer over natural coconut charcoal.',
    glyph: '🪵',
  },

  // 5. Oils & Attars
  {
    id: 'oil-abramelin',
    name: 'Sacred Abramelin Anointing Oil',
    sanskritName: 'अभिषेक तैल (पवित्र तैलाभ्यंग)',
    category: 'oils',
    origin: 'Formulated per The Sacred Magic of Abramelin the Mage (1458)',
    alignment: 'Solar Archangels & Holy Guardian Angel',
    purpose: 'Consecrating Talismans, Altar Tools & Sanctifying the Brow',
    description: 'Hand-blended according to the exact biblical and grimoiric recipe: 1 part pure Myrrh, 2 parts Ceylon Cinnamon, 1/2 part Calamus, and cold-pressed extra-virgin olive oil. Infused with intense sacred fragrance.',
    consecrationProtocol: 'Steeped for 40 solar days in dark glass shielded from sunlight with continual prayers.',
    altarPlacement: 'Stored in amber glass on the east quadrant of the ceremonial altar.',
    glyph: '🧪',
  },

  // 6. Sound Relics
  {
    id: 'sound-tibetan-bowl',
    name: '7-Metal Hand-Hammered Himalayan Singing Bowl (432Hz)',
    sanskritName: 'सप्तधातु ध्वनि पात्र (४३२ हर्ट्ज़ नाद)',
    category: 'sound',
    origin: 'Patan Artisan Guild, Kathmandu Valley, Nepal',
    alignment: 'Anahata (Heart Chakra) & Universal 432 Hz Solfeggio',
    purpose: 'Cellular Sound Healing, Deep Theta Meditation & Aura Recalibration',
    description: 'Forged from an astrological alloy of seven sacred metals: Gold (Sun), Silver (Moon), Copper (Venus), Iron (Mars), Tin (Jupiter), Lead (Saturn), and Mercury. Generates sustained multi-layered harmonic overtones.',
    consecrationProtocol: 'Tuned to exact 432 Hz concert pitch and energized with Tibetan Om Mani Padme Hum mantras.',
    altarPlacement: 'Rested upon a red silk ring cushion at the center of the meditation chamber.',
    glyph: '🥣',
  },
];

export default function ApothecaryExplorer() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<SpiritualItem>(SPIRITUAL_ITEMS[0]);

  const filteredItems =
    activeCategory === 'all'
      ? SPIRITUAL_ITEMS
      : SPIRITUAL_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div className="space-y-8">
      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {[
          { label: 'All Consecrated Relics', value: 'all' },
          { label: 'Sacred Yantras', value: 'yantras' },
          { label: 'Rudraksha Malas', value: 'rudraksha' },
          { label: 'Navaratna Gems', value: 'gemstones' },
          { label: 'Smudges & Resins', value: 'smudges' },
          { label: 'Anointing Oils', value: 'oils' },
          { label: 'Harmonic Bowls', value: 'sound' },
        ].map((tab) => (
          <button
            key={tab.value}
            type="button"
            onClick={() => setActiveCategory(tab.value)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeCategory === tab.value
                ? 'bg-emerald-700 dark:bg-[#3EA88B] text-white dark:text-[#050E0A] shadow-md shadow-emerald-700/20'
                : 'bg-white/70 dark:bg-[#0B1F17]/60 text-slate-700 dark:text-stone-300 border border-emerald-200/60 dark:border-emerald-800/40 hover:border-emerald-400'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main Two-Column Layout: Items Grid & Inspection Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Interactive Items Grid (5 cols) */}
        <div className="lg:col-span-5 space-y-3 max-h-[620px] overflow-y-auto pr-1 scrollbar-thin">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              className={`w-full p-4 rounded-2xl border text-left transition-all flex items-start gap-3.5 ${
                selectedItem.id === item.id
                  ? 'bg-gradient-to-r from-emerald-100/90 to-amber-50/80 dark:from-[#0B1F17] dark:to-[#050E0A] border-emerald-500 dark:border-[#3EA88B] shadow-md shadow-emerald-500/15'
                  : 'bg-white/60 dark:bg-[#0B1F17]/40 border-emerald-200/60 dark:border-emerald-900/40 text-slate-700 dark:text-stone-300 hover:border-emerald-400 dark:hover:border-[#3EA88B]/50'
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-[#050E0A] border border-emerald-300 dark:border-emerald-800 flex items-center justify-center text-2xl shrink-0">
                {item.glyph}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-bold font-serif text-slate-900 dark:text-stone-100 truncate">
                    {item.name}
                  </h4>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-[#3EA88B]">
                    {item.category}
                  </span>
                </div>
                <div className="text-xs text-emerald-700 dark:text-[#3EA88B] font-serif italic truncate mt-0.5">
                  {item.sanskritName}
                </div>
                <p className="text-xs text-slate-500 dark:text-stone-400 line-clamp-1 mt-1">
                  {item.purpose}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Right: Inspection Showcase for Selected Item (7 cols) */}
        <div className="lg:col-span-7 rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-white/90 via-emerald-50/30 to-white/90 dark:from-[#0B1F17]/90 dark:via-[#050E0A]/90 dark:to-[#0B1F17]/90 border border-emerald-300/80 dark:border-[#3EA88B]/40 shadow-xl backdrop-blur-md">
          <div className="flex items-start justify-between gap-4 border-b border-emerald-200/80 dark:border-emerald-900/60 pb-6 mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-600 to-amber-500 dark:from-[#050E0A] dark:to-[#3EA88B] flex items-center justify-center text-4xl shadow-md shadow-emerald-600/20 text-white">
                {selectedItem.glyph}
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-emerald-700 dark:text-[#3EA88B]">
                  Certified Consecrated Relic
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 dark:text-stone-100">
                  {selectedItem.name}
                </h3>
                <div className="text-sm font-serif italic text-emerald-700 dark:text-[#3EA88B]">
                  {selectedItem.sanskritName}
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm sm:text-base text-slate-700 dark:text-stone-200 leading-relaxed mb-6">
            {selectedItem.description}
          </p>

          {/* Technical Metadata Specs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div className="p-3.5 rounded-xl bg-white/70 dark:bg-[#050E0A]/60 border border-emerald-200/80 dark:border-emerald-900/60 text-xs">
              <span className="font-bold text-slate-500 dark:text-stone-400 block mb-1">
                Lineage & Provenance:
              </span>
              <span className="text-slate-800 dark:text-stone-200 font-medium">
                {selectedItem.origin}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-white/70 dark:bg-[#050E0A]/60 border border-emerald-200/80 dark:border-emerald-900/60 text-xs">
              <span className="font-bold text-slate-500 dark:text-stone-400 block mb-1">
                Planetary / Deific Alignment:
              </span>
              <span className="text-slate-800 dark:text-stone-200 font-medium">
                {selectedItem.alignment}
              </span>
            </div>
          </div>

          {/* Sacred Protocols */}
          <div className="space-y-3.5 mb-8">
            <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-[#0B1F17]/70 border-l-4 border-emerald-600 dark:border-[#3EA88B] text-xs sm:text-sm">
              <strong className="text-emerald-900 dark:text-[#3EA88B] block mb-1">
                ✦ Prana Pratishtha Consecration Protocol:
              </strong>
              <p className="text-slate-700 dark:text-stone-300 leading-relaxed">
                {selectedItem.consecrationProtocol}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-[#050E0A]/70 border-l-4 border-amber-500 dark:border-[#E5B869] text-xs sm:text-sm">
              <strong className="text-amber-900 dark:text-[#E5B869] block mb-1">
                ✦ Altar Placement & Daily Maintenance:
              </strong>
              <p className="text-slate-700 dark:text-stone-300 leading-relaxed">
                {selectedItem.altarPlacement}
              </p>
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-emerald-200/80 dark:border-emerald-900/60">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-stone-400">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Certified authentic & naturally harvested</span>
            </div>

            <a
              href="#inquiry"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-emerald-700 to-emerald-800 dark:from-[#3EA88B] dark:to-emerald-700 dark:text-[#050E0A] shadow-md shadow-emerald-700/25 hover:scale-[1.02] transition-all"
            >
              <span>Inquire / Request Consecration</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
