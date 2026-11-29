'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Compass,
  Sparkles,
  Star,
  CheckCircle2,
  ArrowRight,
  Flame,
  BookOpen,
  Feather,
  Gem,
  Headphones,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Wind,
  Shield,
  Layers,
  Activity,
} from 'lucide-react';
import HeroSection from '../components/sections/hero';
import ExploreCategoriesSection from '../components/sections/explore-categories';
import DailyInsightsSection from '../components/sections/daily-insights';
import FeaturedProductsSection from '../components/sections/featured-products';
import ConsultationsSection from '../components/sections/consultations';
import NewsletterSection from '../components/sections/newsletter';

interface ZodiacInfo {
  id: string;
  sign: string;
  sanskrit: string;
  glyph: string;
  element: string;
  graha: string;
  transits: string;
  love: string;
  career: string;
  sadhana: string;
}

const ZODIAC_DATA: ZodiacInfo[] = [
  {
    id: 'aries',
    sign: 'Aries',
    sanskrit: 'मेष (Mesha)',
    glyph: '♈',
    element: 'Chara Agni (Cardinal Fire)',
    graha: 'Mangala (Mars)',
    transits: 'High vitality and initiating drive. Auspicious for pioneering new ventures and physical discipline.',
    love: 'Fiery passion with demand for absolute authenticity. Cultivate patience to balance primal independence.',
    career: 'Ideal cycle for overcoming competitive obstacles and asserting leadership in strategic ventures.',
    sadhana: 'Chant Om Kram Kreem Kroum Sah Bhaumaya Namah at dawn. Wear pure copper on Tuesday.',
  },
  {
    id: 'taurus',
    sign: 'Taurus',
    sanskrit: 'वृषभ (Vrishabha)',
    glyph: '♉',
    element: 'Sthira Prithvi (Fixed Earth)',
    graha: 'Shukra (Venus)',
    transits: 'Anchored patience and material fortification. Favorable for financial consolidation and artisanal craftsmanship.',
    love: 'Sensual fidelity and domestic sanctuary. Deep aesthetic resonance strengthens enduring unions.',
    career: 'Steady accrual of resources. Focus on long-term compound growth rather than speculative leaps.',
    sadhana: 'Meditate with white sandalwood paste on the heart chakra. Offer white flowers on Friday.',
  },
  {
    id: 'gemini',
    sign: 'Gemini',
    sanskrit: 'मिथुन (Mithuna)',
    glyph: '♊',
    element: 'Dvisvabhava Vayu (Dual Air)',
    graha: 'Budha (Mercury)',
    transits: 'Rapid synaptic agility and dialectical insight. High potency for writing, negotiation, and commerce.',
    love: 'Cerebral communion and lively dialogue. Intellectual synthesis precedes romantic devotion.',
    career: 'Lucrative window for communications, code architecture, publishing, and multidirectional trade.',
    sadhana: 'Chant Om Budhaya Namah 108 times. Meditate on the Vishuddha (throat) chakra with green fluorite.',
  },
  {
    id: 'cancer',
    sign: 'Cancer',
    sanskrit: 'कर्क (Karka)',
    glyph: '♋',
    element: 'Chara Jala (Cardinal Water)',
    graha: 'Chandra (Moon)',
    transits: 'Heightened psychic sensitivity and ancestral resonance. Protect domestic prana and inner waters.',
    love: 'Unconditional maternal care and protective tenderness. Honor emotional rhythms and tidal cycles.',
    career: 'Intuitive business decision-making. Trust gut inclinations when navigating team dynamics and public sentiment.',
    sadhana: 'Chant Om Som Somaya Namah on Mondays. Offer silver-vessel purified water to the full moon.',
  },
  {
    id: 'leo',
    sign: 'Leo',
    sanskrit: 'सिंह (Simha)',
    glyph: '♌',
    element: 'Sthira Agni (Fixed Fire)',
    graha: 'Surya (Sun)',
    transits: 'Radiant sovereign authority and creative self-expression. Command the field without egoic tyranny.',
    love: 'Magnanimous generosity and regal devotion. Mutual reverence creates an unshakeable bond.',
    career: 'Executive ascension and public visibility. Step into rightful leadership with magnanimous grace.',
    sadhana: 'Perform Surya Namaskara at sunrise with the Gayatri Mantra. Wear ruby or gold on Sunday.',
  },
  {
    id: 'virgo',
    sign: 'Virgo',
    sanskrit: 'कन्या (Kanya)',
    glyph: '♍',
    element: 'Dvisvabhava Prithvi (Dual Earth)',
    graha: 'Budha (Mercury / Exalted)',
    transits: 'Analytical discernment, Ayurvedic purification, and meticulous systemic refinement.',
    love: 'Devotion manifested through quiet acts of service, practical support, and mental companionship.',
    career: 'Supreme precision in technical, editorial, diagnostic, and logistical undertakings.',
    sadhana: 'Practice Nadi Shodhana pranayama with green tulsi tea. Inscribe yantras with brass styluses.',
  },
  {
    id: 'libra',
    sign: 'Libra',
    sanskrit: 'तुला (Tula)',
    glyph: '♎',
    element: 'Chara Vayu (Cardinal Air)',
    graha: 'Shukra (Venus)',
    transits: 'Harmonic equilibrium, legal diplomacy, and architectural balance between polar forces.',
    love: 'Symmetric partnership founded on mutual respect, refined aesthetics, and chivalric courtliness.',
    career: 'Favorable contracts, arbitration, luxury design, and equitable partnership alignments.',
    sadhana: 'Chant Om Shukraya Namah. Light pure camphor before an image of Sri Maha Lakshmi.',
  },
  {
    id: 'scorpio',
    sign: 'Scorpio',
    sanskrit: 'वृश्चिक (Vrishchika)',
    glyph: '♏',
    element: 'Sthira Jala (Fixed Water)',
    graha: 'Mangala & Ketu',
    transits: 'Occult transmutation, alchemical death-rebirth cycles, and penetrative psychological clarity.',
    love: 'Soul-merging intimacy demanding radical vulnerability and psychic transparency.',
    career: 'Uncovering subterranean assets, deep investigative research, forensics, and crisis mastery.',
    sadhana: 'Meditate on the Muladhara chakra with red coral or smoky quartz. Practice Mahamrityunjaya Japa.',
  },
  {
    id: 'sagittarius',
    sign: 'Sagittarius',
    sanskrit: 'धनु (Dhanu)',
    glyph: '♐',
    element: 'Dvisvabhava Agni (Dual Fire)',
    graha: 'Guru (Jupiter)',
    transits: 'Philosophical expansion, dharmic pilgrimage, and higher hermetic comprehension.',
    love: 'Spiritual camaraderie and shared quests for truth across horizons and wisdom traditions.',
    career: 'Mentorship, higher academia, spiritual publishing, cross-border ventures, and jurisprudence.',
    sadhana: 'Chant Om Brihaspataye Namah on Thursday. Fast from sunrise to sunset with yellow foods.',
  },
  {
    id: 'capricorn',
    sign: 'Capricorn',
    sanskrit: 'मकर (Makara)',
    glyph: '♑',
    element: 'Chara Prithvi (Cardinal Earth)',
    graha: 'Shani (Saturn)',
    transits: 'Karmic endurance, structural mastery, and institutional architecture built for centuries.',
    love: 'Steadfast loyalty proven across decades. Love expressed as unwavering rock and shelter.',
    career: 'Climbing the solitary summit of industry mastery. Long-range infrastructure yields permanent fruit.',
    sadhana: 'Chant Om Sham Shanaicharaya Namah on Saturdays. Donate dark sesame seeds or iron utensils.',
  },
  {
    id: 'aquarius',
    sign: 'Aquarius',
    sanskrit: 'कुम्भ (Kumbha)',
    glyph: '♒',
    element: 'Sthira Vayu (Fixed Air)',
    graha: 'Shani & Rahu',
    transits: 'Visionary collective breakthroughs, unconventional science, and cosmic egalitarian currents.',
    love: 'Unconventional kinship honoring individuality while anchoring a mutual transcendental purpose.',
    career: 'Decentralized technologies, humanitarian networks, astrologic systems, and quantum research.',
    sadhana: 'Meditate on the Sahasrara (crown) center under open sky. Practice Trataka on a ghee lamp.',
  },
  {
    id: 'pisces',
    sign: 'Pisces',
    sanskrit: 'मीन (Meena)',
    glyph: '♓',
    element: 'Dvisvabhava Jala (Dual Water)',
    graha: 'Guru (Jupiter & Neptune)',
    transits: 'Mystical dissolution of boundaries, lucid dream states, and ocean of cosmic compassion.',
    love: 'Transcendental devotion seeing the Divine in the beloved. Unconditional poetic empathy.',
    career: 'Music, cinematic poetry, sanctuary healing, hospice ministry, and intuitive divination.',
    sadhana: 'Practice Yoga Nidra at twilight. Meditate with aquamarine or natural pearl beside still water.',
  },
];

export default function HomePage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [selectedZodiac, setSelectedZodiac] = useState<ZodiacInfo>(ZODIAC_DATA[0]);

  const [breathActive, setBreathActive] = useState(false);
  const [breathPhase, setBreathPhase] = useState<'Ready' | 'Inhale' | 'Hold' | 'Exhale' | 'Rest'>('Ready');
  const [breathCount, setBreathCount] = useState('4s');

  const [audioCtx, setAudioCtx] = useState<AudioContext | null>(null);

  // Starfield canvas background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const stars: Array<{ x: number; y: number; radius: number; alpha: number; speed: number }> = [];
    const starCount = Math.floor((width * height) / 6000);

    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.4 + 0.3,
        alpha: Math.random(),
        speed: (Math.random() * 0.015 + 0.005) * (Math.random() > 0.5 ? 1 : -1),
      });
    }

    function animate() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      stars.forEach((s) => {
        s.alpha += s.speed;
        if (s.alpha > 0.95 || s.alpha < 0.15) s.speed = -s.speed;
        ctx.fillStyle = `rgba(212, 175, 55, ${s.alpha * 0.75})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();
      });
      animationId = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const toggleAudio = () => {
    if (isAudioPlaying) {
      if (audioCtx) {
        audioCtx.close();
        setAudioCtx(null);
      }
      setIsAudioPlaying(false);
      return;
    }

    const AudioClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

    if (!AudioClass) return;

    const ctx = new AudioClass();
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 2.5);
    masterGain.connect(ctx.destination);

    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(432, ctx.currentTime);
    osc1.connect(masterGain);
    osc1.start();

    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(216, ctx.currentTime);
    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.04, ctx.currentTime);
    osc2.connect(subGain);
    subGain.connect(masterGain);
    osc2.start();

    const osc3 = ctx.createOscillator();
    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(108, ctx.currentTime);
    const baseGain = ctx.createGain();
    baseGain.gain.setValueAtTime(0.03, ctx.currentTime);
    osc3.connect(baseGain);
    baseGain.connect(masterGain);
    osc3.start();

    setAudioCtx(ctx);
    setIsAudioPlaying(true);
  };

  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (breathActive) {
      let secondsLeft = 4;
      let currentPhase: 'Inhale' | 'Hold' | 'Exhale' | 'Rest' = 'Inhale';
      setBreathPhase('Inhale');
      setBreathCount('4s');

      timer = setInterval(() => {
        secondsLeft -= 1;
        if (secondsLeft <= 0) {
          if (currentPhase === 'Inhale') currentPhase = 'Hold';
          else if (currentPhase === 'Hold') currentPhase = 'Exhale';
          else if (currentPhase === 'Exhale') currentPhase = 'Rest';
          else currentPhase = 'Inhale';
          secondsLeft = 4;
          setBreathPhase(currentPhase);
        }
        setBreathCount(`${secondsLeft}s`);
      }, 1000);
    } else {
      setBreathPhase('Ready');
      setBreathCount('4s');
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [breathActive]);

  const toggleBreath = () => {
    setBreathActive(!breathActive);
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-[#080B18] text-[#F1E9D8] font-sans antialiased selection:bg-gold-400 selection:text-ink-950">
      {/* Starfield canvas background */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 -z-10 w-full h-full opacity-60 pointer-events-none"
      />

      <HeroSection />

      <main className="relative z-10 flex-grow">
        {/* Daily Insights */}
        <DailyInsightsSection />

        {/* Explore Categories */}
        <ExploreCategoriesSection />

        {/* Featured Products */}
        <FeaturedProductsSection
          products={[
            {
              id: 'prosperity-spell-jar',
              slug: 'prosperity-spell-jar',
              name: 'Prosperity Spell Jar',
              shortDescription: 'Consecrated wealth-attraction vessel under waxing moon.',
              priceInr: 4500,
              priceUsd: 54,
              image: '/images/products/prosperity-jar.jpg',
              category: 'spell',
              featured: true,
              active: true,
            },
            {
              id: 'protection-ritual-kit',
              slug: 'protection-ritual-kit',
              name: 'Protection Ritual Kit',
              shortDescription: 'Black salt, obsidian shard, rue bundle, consecrated candle.',
              priceInr: 6800,
              priceUsd: 82,
              image: '/images/products/protection-kit.jpg',
              category: 'ritual',
              featured: true,
              active: true,
            },
            {
              id: 'navaratna-gem-set',
              slug: 'navaratna-gem-set',
              name: 'Navaratna Nine-Gem Set',
              shortDescription: 'Nine certified untreated planetary gemstones.',
              priceInr: 28500,
              priceUsd: 342,
              image: '/images/products/navaratna.jpg',
              category: 'item',
              featured: true,
              active: true,
            },
          ]}
        />

        {/* Consultations */}
        <ConsultationsSection />

        {/* Newsletter */}
        <NewsletterSection />

        {/* Zodiac Horoscopes Hub */}
        <section className="px-6 sm:px-8 lg:px-12 pt-24 pb-32">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <span className="kicker">Pillar I • Astrology</span>
              <h2 className="cormorant text-3xl sm:text-4xl font-light text-soft mb-4 tracking-tight">
                All Horoscopes & Rashi Transits
              </h2>
              <p className="inter text-sm text-slate-500 font-light max-w-2xl mx-auto leading-relaxed">
                Select any of the 12 celestial archetypes to review real-time sidereal transits,
                relational alchemy, career auspiciousness, and prescribed Vedic sadhana.
              </p>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-3 pt-1 no-scrollbar border-y border-gold-muted/30 my-4">
              {ZODIAC_DATA.map((z) => (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => setSelectedZodiac(z)}
                  className={`px-4 py-2 rounded-xl text-xs font-medium uppercase tracking-wider whitespace-nowrap flex items-center gap-2 transition-all ${
                    selectedZodiac.id === z.id
                      ? 'bg-gold-400/20 text-gold-300 border border-gold-muted shadow-luxury'
                      : 'text-slate-500 border border-gold-muted/50 hover:border-gold-strong hover:text-gold-300 hover:bg-gold-300/10'
                  }`}
                >
                  <span className="text-sm">{z.glyph}</span>
                  <span>{z.sign}</span>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="glass-panel rounded-2xl p-8">
                <div className="flex items-start gap-4 mb-6">
                  <span className="text-3xl">{selectedZodiac.glyph}</span>
                  <div>
                    <div className="cormorant text-xl font-light text-soft">
                      {selectedZodiac.sign}
                    </div>
                    <div className="inter text-[10px] text-slate-500 uppercase tracking-wider">
                      {selectedZodiac.sanskrit}
                    </div>
                  </div>
                </div>
                <p className="inter text-xs text-slate-500 font-light mb-4">
                  {selectedZodiac.element} • Governed by {selectedZodiac.graha}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl border border-gold-muted/30 bg-ink-900/50">
                    <h4 className="inter text-[10px] font-bold text-gold-400 uppercase tracking-wider mb-2">
                      Daily Transits
                    </h4>
                    <p className="inter text-sm text-slate-400 font-light leading-relaxed">
                      {selectedZodiac.transits}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl border border-gold-muted/30 bg-ink-900/50">
                    <h4 className="inter text-[10px] font-bold text-gold-400 uppercase tracking-wider mb-2">
                      Love & Compatibility
                    </h4>
                    <p className="inter text-sm text-slate-400 font-light leading-relaxed">
                      {selectedZodiac.love}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl border border-gold-muted/30 bg-ink-900/50 sm:col-span-2">
                    <h4 className="inter text-[10px] font-bold text-gold-400 uppercase tracking-wider mb-2">
                      Career & Wealth
                    </h4>
                    <p className="inter text-sm text-slate-400 font-light leading-relaxed">
                      {selectedZodiac.career}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl border border-gold-muted/30 bg-ink-900/50 sm:col-span-2">
                    <h4 className="inter text-[10px] font-bold text-gold-400 uppercase tracking-wider mb-2">
                      Sacred Sadhana
                    </h4>
                    <p className="inter text-sm text-slate-400 font-light leading-relaxed">
                      {selectedZodiac.sadhana}
                    </p>
                  </div>
                </div>
                <Link
                  href="/freekundli"
                  className="mt-6 inline-flex items-center gap-2 px-5 py-2 rounded-xl border border-gold-muted bg-transparent text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:bg-gold-300 hover:text-ink-950 transition-colors"
                >
                  Calculate {selectedZodiac.sign} Chart
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

              <div className="glass-panel rounded-2xl p-8 flex flex-col items-center justify-center text-center">
                <div className="text-[10px] font-bold text-gold-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Wind className="w-3 h-3" />
                  <span>Pranic Bio-Hacking</span>
                </div>
                <div
                  className={`relative w-48 h-48 flex flex-col items-center justify-center transition-all duration-1000 ease-in-out my-2 ${
                    breathActive
                      ? breathPhase === 'Inhale' || breathPhase === 'Hold'
                        ? 'scale-110'
                        : 'scale-95'
                      : ''
                  }`}
                >
                  <div
                    className={`absolute inset-0 rounded-full transition-all duration-1000 ease-in-out ${
                      breathActive && (breathPhase === 'Inhale' || breathPhase === 'Hold')
                        ? 'scale-110 bg-gold-400/20 blur-2xl'
                        : 'scale-90 bg-gold-400/10 blur-md'
                    }`}
                  />
                  <div
                    className={`w-32 h-32 rounded-full border border-gold-muted/50 flex flex-col items-center justify-center text-center transition-all duration-1000 ease-in-out ${
                      breathActive && (breathPhase === 'Inhale' || breathPhase === 'Hold')
                        ? 'scale-105 shadow-luxury'
                        : 'scale-95'
                    }`}
                  >
                    <Wind className="w-5 h-5 text-gold-400 mb-1 animate-pulse" />
                    <div className="text-base font-serif font-bold text-soft uppercase tracking-wider">
                      {breathActive ? breathPhase : 'Ready'}
                    </div>
                    <div className="text-xl font-mono font-bold text-gold-400 mt-0.5">
                      {breathCount}
                    </div>
                  </div>
                </div>
                <div className="mt-6 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={toggleBreath}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md ${
                      breathActive
                        ? 'bg-gold-400/20 hover:bg-gold-400 text-gold-300 border border-gold-muted'
                        : 'bg-transparent text-slate-500 border border-gold-muted/50 hover:text-gold-300 hover:border-gold-strong'
                    }`}
                  >
                    {breathActive ? (
                      <>
                        <Pause className="w-3.5 h-3.5" />
                        <span>Pause Practice</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3 h-3" />
                        <span>Begin 4-4-4-4 Pulse</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Six Sacred Pillars */}
        <section className="px-6 sm:px-8 lg:px-12 pb-32">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <span className="kicker">Sanctuary</span>
              <h2 className="cormorant text-3xl sm:text-4xl font-light text-soft mb-4 tracking-tight">
                The Six Sacred Pillars
              </h2>
              <p className="inter text-sm text-slate-500 font-light max-w-2xl mx-auto leading-relaxed">
                Step beyond mundane calculations into living sanctuaries of Astrology, Tantra,
                Demonology, Hoodoo, Spiritual Items, and Free Meditations.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  id: 'astrology',
                  title: 'Astrology',
                  subtitle: 'All Horoscopes, Kundli (D1–D9), planetary hours',
                  color: 'text-gold-400',
                  icon: <Compass className="w-4 h-4" />,
                  href: '/astrology',
                },
                {
                  id: 'tantra',
                  title: 'Tantra',
                  subtitle: 'Kundalini nadis, Sri Yantra, Shakta sadhana',
                  color: 'text-purple-400',
                  icon: <Flame className="w-4 h-4" />,
                  href: '/tantra',
                },
                {
                  id: 'demonology',
                  title: 'Demonology',
                  subtitle: 'Grimoiric taxonomy, Solomon lamen, shadow work',
                  color: 'text-slate-500',
                  icon: <BookOpen className="w-4 h-4" />,
                  href: '/demonology',
                },
                {
                  id: 'hoodoo',
                  title: 'Hoodoo',
                  subtitle: 'Rootwork, botanical materia, mojo hands',
                  color: 'text-amber-400',
                  icon: <Feather className="w-4 h-4" />,
                  href: '/hoodoo',
                },
                {
                  id: 'spiritual-items',
                  title: 'Spiritual Items',
                  subtitle: 'Sri Yantras, Rudraksha malas, Navaratna gems',
                  color: 'text-emerald-400',
                  icon: <Gem className="w-4 h-4" />,
                  href: '/spiritual-items',
                },
                {
                  id: 'free-meditations',
                  title: 'Free Meditations',
                  subtitle: '432 Hz sound bath, pranayama, Yoga Nidra',
                  color: 'text-purple-400',
                  icon: <Headphones className="w-4 h-4" />,
                  href: '/free-meditations',
                },
              ].map((pillar) => (
                <Link
                  key={pillar.id}
                  href={pillar.href}
                  className="glass-panel rounded-2xl p-8 border-gold-muted hover:border-gold-strong transition-colors group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className={`inter text-[10px] font-bold uppercase tracking-wider ${pillar.color}`}>
                      Pillar
                    </span>
                    {pillar.icon}
                  </div>
                  <h4 className="cormorant text-xl font-light text-soft mb-2 tracking-tight">
                    {pillar.title}
                  </h4>
                  <p className="inter text-xs text-slate-500 font-light leading-relaxed mb-6">
                    {pillar.subtitle}
                  </p>
                  <div className="mt-auto inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-gold-400 group-hover:text-gold-300 transition-colors">
                    <span>Enter Sanctuary</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Sound Bath Bar */}
        <section className="px-6 sm:px-8 lg:px-12 pb-24">
          <div className="max-w-5xl mx-auto px-6 py-8 rounded-2xl bg-ink-900 border border-gold-muted/30 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-luxury">
            <div className="space-y-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <span className="w-2 h-2 rounded-full bg-gold-400 animate-ping" />
                <span className="inter text-[10px] font-bold uppercase tracking-wider text-gold-400">
                  Acoustic Neuro-Attunement
                </span>
              </div>
              <h3 className="cormorant text-lg font-light text-soft mb-2 tracking-tight">
                432 Hz Solfeggio Drone Bath
              </h3>
              <p className="inter text-xs text-slate-500 font-light max-w-md">
                Pure sine, triangle, and sub-octave harmonics synthesized live in your browser.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={toggleAudio}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md ${
                  isAudioPlaying
                    ? 'bg-slate-600/50 hover:bg-slate-500 text-gold-400 border border-gold-muted'
                    : 'border border-gold-strong bg-transparent text-gold-300 hover:bg-gold-300 hover:text-ink-950 shadow-luxury'
                }`}
              >
                {isAudioPlaying ? (
                  <>
                    <VolumeX className="w-4 h-4" />
                    <span>Silence Sound Bath</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4" />
                    <span>Immerse in 432 Hz</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
