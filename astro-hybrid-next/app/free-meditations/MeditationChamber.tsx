'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Volume2,
  VolumeX,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Wind,
  Bell,
  Clock,
  Heart,
  Headphones,
  CheckCircle2,
} from 'lucide-react';

interface MeditationTrack {
  id: string;
  title: string;
  tradition: string;
  duration: string;
  frequency: string;
  purpose: string;
  description: string;
  steps: string[];
}

const MEDITATION_TRACKS: MeditationTrack[] = [
  {
    id: 'yoga-nidra',
    title: 'Yoga Nidra: The Dynamic Sleep of the Rishis',
    tradition: 'Vedic / Bihar School of Yoga',
    duration: '20 Minutes',
    frequency: '432 Hz Alpha/Theta Wave',
    purpose: 'Deep Somatic Rest, Psychic Rejuvenation & Dissolving Samskaras',
    description: 'A systematic method of inducing complete physical, mental, and emotional relaxation. Your conscious awareness hovers at the borderland between waking and sleeping, granting direct access to subconscious healing.',
    steps: [
      'Assume Shavasana (corpse pose) on a comfortable surface with spine aligned.',
      'Formulate your Sankalpa (short, positive resolve statement in present tense).',
      'Systematic rotation of conscious awareness through 61 marma points of the body.',
      'Breath awareness counting backwards from 27 down to 1 without mental effort.',
      'Evocation of opposite somatic pairs: heaviness and weightlessness, heat and glacial chill.',
      'Reaffirm your Sankalpa three times in the fertile stillness of theta consciousness.',
    ],
  },
  {
    id: 'kundalini-chakras',
    title: 'Saptachakra: 7-Chakra Prana Alignment',
    tradition: 'Kashmir Shaivism / Kundalini Yoga',
    duration: '15 Minutes',
    frequency: '528 Hz Transformation Frequency',
    purpose: 'Clearing Subtle Nadis (Ida, Pingala, Sushumna) & Vitalizing the Spine',
    description: 'Travel upward along the central subtle axis of your spine (Merudanda). Visualize the 7 lotus centers, vibrate their specific seed mantras (Beej Mantras), and uncoil radiant vital prana.',
    steps: [
      'Sit tall in Siddhasana or upright chair, hands in Chin Mudra on knees.',
      'Muladhara (Root): Visualize a 4-petaled crimson lotus at perineum. Chant LAM.',
      'Svadhisthana (Sacral): Visualize a 6-petaled vermilion lotus at pelvis. Chant VAM.',
      'Manipura (Solar): Visualize a 10-petaled blazing gold jewel at navel. Chant RAM.',
      'Anahata (Heart): Visualize a 12-petaled emerald star at heart center. Chant YAM.',
      'Vishuddha (Throat): Visualize a 16-petaled smoky lavender lotus. Chant HAM.',
      'Ajna (Third Eye): Visualize 2 indigo petals between eyebrows. Chant AUM.',
      'Sahasrara (Crown): Radiate pure crystalline diamond light out through fontanelle.',
    ],
  },
  {
    id: 'violet-flame',
    title: 'The Violet Flame of Psychic Transmutation',
    tradition: 'Western Theurgy & Hermetic Alchemy',
    duration: '12 Minutes',
    frequency: '963 Hz Crown Transcendence',
    purpose: 'Clearing Astral Residue, Releasing Emotional Debt & Aura Fortification',
    description: 'Evoke the high-frequency spiritual flame of the Seventh Ray. This violet light penetrates deep into the etheric cellular memory, dissolving negative thought-forms and transmuting shadow into spiritual gold.',
    steps: [
      'Close eyes, inhale deeply, and ground your root into the center of the Earth.',
      'Envision a blazing pillar of ultraviolet and royal amethyst fire descending from the Cosmos.',
      'Step mentally into the flame; observe it swirling clockwise around your aura.',
      'Intentionally feed anxious thoughts, old resentments, and psychic baggage into the violet heat.',
      'Watch each density instantly vaporize and transmute into iridescent white prana.',
      'Seal your bio-electromagnetic shield with an egg of golden mirror-sheen armor.',
    ],
  },
  {
    id: 'ancestral-grounding',
    title: 'Earth Matrix: Ancestral Bone Grounding',
    tradition: 'Rootwork / Traditional Shamanic Animism',
    duration: '10 Minutes',
    frequency: '174 Hz Deep Earth Resonance',
    purpose: 'Overcoming Dissociation, Anxiety Dissolution & Standing in Your Power',
    description: 'A grounding ritual connecting your skeletal marrow to the bedrock of the Earth and the unbroken lineage of supportive ancestors who walked before you.',
    steps: [
      'Feel the physical weight of your bones resting heavy against gravity.',
      'Extend fibrous roots of light down through the soles of your feet deep into the dark soil.',
      'Feel the cool, stable nourishment of the subterranean mineral kingdom rise to meet you.',
      'Acknowledge the ancestors of blood and spirit standing in love behind your left and right shoulders.',
      'Inhale profound biological belonging; exhale the false illusion of isolation.',
    ],
  },
];

export default function MeditationChamber() {
  // Sound bath state
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioFrequency, setAudioFrequency] = useState<number>(432);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const osc1Ref = useRef<OscillatorNode | null>(null);
  const osc2Ref = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  // Pranayama Breathwork Visualizer State
  const [breathActive, setBreathActive] = useState<boolean>(false);
  const [breathTechnique, setBreathTechnique] = useState<'box' | '478' | 'nadi'>('box');
  const [breathPhase, setBreathPhase] = useState<'Inhale' | 'Hold' | 'Exhale' | 'Rest'>('Inhale');
  const [breathSecondsLeft, setBreathSecondsLeft] = useState<number>(4);

  // Active guide selection
  const [activeTrack, setActiveTrack] = useState<MeditationTrack>(MEDITATION_TRACKS[0]);

  // Audio synthesis logic
  const toggleSoundBath = () => {
    if (isPlayingAudio) {
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
      setIsPlayingAudio(false);
    } else {
      try {
        const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioContextClass();
        audioCtxRef.current = ctx;

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 3);
        gain.connect(ctx.destination);
        gainRef.current = gain;

        // Fundamental Drone
        const osc1 = ctx.createOscillator();
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(audioFrequency, ctx.currentTime);
        osc1.connect(gain);
        osc1.start();
        osc1Ref.current = osc1;

        // Sub-harmonic warm octave below
        const osc2 = ctx.createOscillator();
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(audioFrequency / 2, ctx.currentTime);
        osc2.connect(gain);
        osc2.start();
        osc2Ref.current = osc2;

        setIsPlayingAudio(true);
      } catch (e) {
        console.error('Web Audio error:', e);
      }
    }
  };

  const changeFrequency = (newFreq: number) => {
    setAudioFrequency(newFreq);
    if (isPlayingAudio && audioCtxRef.current && osc1Ref.current && osc2Ref.current) {
      const now = audioCtxRef.current.currentTime;
      osc1Ref.current.frequency.exponentialRampToValueAtTime(newFreq, now + 1.5);
      osc2Ref.current.frequency.exponentialRampToValueAtTime(newFreq / 2, now + 1.5);
    }
  };

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  // Breathwork ticker logic
  useEffect(() => {
    if (!breathActive) return;

    const interval = setInterval(() => {
      setBreathSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;

        // Transition phases
        if (breathTechnique === 'box') {
          // 4-4-4-4
          if (breathPhase === 'Inhale') {
            setBreathPhase('Hold');
            return 4;
          } else if (breathPhase === 'Hold') {
            setBreathPhase('Exhale');
            return 4;
          } else if (breathPhase === 'Exhale') {
            setBreathPhase('Rest');
            return 4;
          } else {
            setBreathPhase('Inhale');
            return 4;
          }
        } else if (breathTechnique === '478') {
          // 4 Inhale, 7 Hold, 8 Exhale
          if (breathPhase === 'Inhale') {
            setBreathPhase('Hold');
            return 7;
          } else if (breathPhase === 'Hold') {
            setBreathPhase('Exhale');
            return 8;
          } else {
            setBreathPhase('Inhale');
            return 4;
          }
        } else {
          // Nadi Shodhana: 5 Inhale, 5 Exhale
          if (breathPhase === 'Inhale') {
            setBreathPhase('Exhale');
            return 5;
          } else {
            setBreathPhase('Inhale');
            return 5;
          }
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [breathActive, breathPhase, breathTechnique]);

  const handleStartBreath = () => {
    setBreathActive(!breathActive);
    if (!breathActive) {
      setBreathPhase('Inhale');
      setBreathSecondsLeft(breathTechnique === '478' ? 4 : breathTechnique === 'box' ? 4 : 5);
    }
  };

  return (
    <div className="space-y-12">
      {/* SECTION 1: Pure 432 Hz Solfeggio Sound Bath Generator */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-purple-900/20 via-indigo-950/30 to-[#080512] dark:from-[#130C26]/80 dark:via-[#080512]/90 dark:to-[#130C26]/80 border border-purple-500/30 shadow-2xl backdrop-blur-xl">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-400/30 text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Real-Time Synthesizer • Zero External Dependencies</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Harmonic Solfeggio Sound Bath
            </h3>
            <p className="text-sm text-purple-200/80 max-w-xl">
              Experience therapeutic acoustic resonance synthesized directly in your browser. Choose between harmonic frequencies to induce deep theta states or clear energetic blocks.
            </p>
          </div>

          {/* Sound Controls */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {[
              { label: '432 Hz • Cosmic Om', freq: 432 },
              { label: '528 Hz • Transformation', freq: 528 },
              { label: '639 Hz • Heart Coherence', freq: 639 },
            ].map((btn) => (
              <button
                key={btn.freq}
                type="button"
                onClick={() => changeFrequency(btn.freq)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono transition-all ${
                  audioFrequency === btn.freq
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30 border border-purple-400'
                    : 'bg-white/10 text-purple-200 hover:bg-white/20 border border-purple-500/20'
                }`}
              >
                {btn.label}
              </button>
            ))}

            <button
              type="button"
              onClick={toggleSoundBath}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-xs font-bold transition-all shadow-lg ${
                isPlayingAudio
                  ? 'bg-red-500/80 hover:bg-red-600 text-white shadow-red-500/30'
                  : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-purple-600/30'
              }`}
            >
              {isPlayingAudio ? (
                <>
                  <VolumeX className="w-4 h-4" />
                  <span>Silence Resonance</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4" />
                  <span>Immerse in {audioFrequency} Hz Sound Bath</span>
                </>
              )}
            </button>
          </div>
        </div>

        {isPlayingAudio && (
          <div className="mt-6 pt-4 border-t border-purple-500/20 flex items-center justify-center gap-3 text-xs text-purple-300 font-mono animate-pulse">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>Harmonic sine & triangle dual-oscillator active at {audioFrequency} Hz</span>
          </div>
        )}
      </div>

      {/* SECTION 2: Interactive Sacred Breathwork Visualizer (Pranayama) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10 rounded-3xl bg-white/70 dark:bg-[#130C26]/50 border border-purple-200 dark:border-purple-900/40 shadow-xl backdrop-blur-md">
        {/* Left: Technique Selector & Instructions (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-purple-700 dark:text-[#9D72FF]">
              Pranic Bio-Hacking
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 dark:text-stone-100 mt-1">
              Interactive Breathwork Visualizer
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-stone-300 leading-relaxed">
              Breath is the conscious rudder of the autonomic nervous system. Synchronize your inhalation and exhalation with the expanding lotus sphere to down-regulate cortisol and expand heart-rate variability.
            </p>
          </div>

          {/* Technique Tabs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {[
              {
                id: 'box',
                name: 'Box Breathing (Sama Vritti)',
                ratio: '4 - 4 - 4 - 4',
                desc: 'Balanced nervous system focus',
              },
              {
                id: '478',
                name: '4-7-8 Relaxation',
                ratio: '4 Inhale - 7 Hold - 8 Out',
                desc: 'Rapid anxiety dissolution & sleep',
              },
              {
                id: 'nadi',
                name: 'Nadi Flow (Alternate)',
                ratio: '5 Inhale - 5 Exhale',
                desc: 'Harmonizing left & right brain',
              },
            ].map((tech) => (
              <button
                key={tech.id}
                type="button"
                onClick={() => {
                  setBreathTechnique(tech.id as 'box' | '478' | 'nadi');
                  setBreathPhase('Inhale');
                  setBreathSecondsLeft(tech.id === '478' ? 4 : tech.id === 'box' ? 4 : 5);
                }}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  breathTechnique === tech.id
                    ? 'bg-purple-100/90 dark:bg-[#080512] border-purple-500 text-purple-900 dark:text-purple-200 shadow-md'
                    : 'bg-white/50 dark:bg-[#130C26]/30 border-purple-200/60 dark:border-purple-900/30 text-slate-700 dark:text-stone-400'
                }`}
              >
                <div className="text-xs font-bold">{tech.name}</div>
                <div className="text-[10px] font-mono text-purple-600 dark:text-[#9D72FF] mt-0.5">
                  {tech.ratio}
                </div>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleStartBreath}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-xs font-bold transition-all shadow-md ${
                breathActive
                  ? 'bg-amber-600 text-white hover:bg-amber-700 shadow-amber-600/30'
                  : 'bg-purple-600 hover:bg-purple-700 text-white shadow-purple-600/30'
              }`}
            >
              {breathActive ? (
                <>
                  <Pause className="w-4 h-4" />
                  <span>Pause Practice</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  <span>Begin Breath Cycle</span>
                </>
              )}
            </button>
            <span className="text-xs text-slate-500 dark:text-stone-400">
              {breathActive ? 'Follow the pulsation of the circle' : 'Click to start animated guide'}
            </span>
          </div>
        </div>

        {/* Right: Pulsing Animated Sphere Visualizer (5 cols) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center p-8 rounded-3xl bg-gradient-to-b from-purple-100/40 to-transparent dark:from-[#080512] dark:to-[#130C26] border border-purple-200/60 dark:border-purple-800/40">
          <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center">
            {/* Outer ambient glow halo */}
            <div
              className={`absolute inset-0 rounded-full transition-all duration-1000 ${
                breathActive && (breathPhase === 'Inhale' || breathPhase === 'Hold')
                  ? 'scale-110 bg-purple-500/25 blur-xl'
                  : 'scale-90 bg-indigo-500/10 blur-md'
              }`}
            />

            {/* Pulsing Sacred Ring */}
            <div
              className={`w-44 h-44 sm:w-52 sm:h-52 rounded-full border-2 border-purple-400 dark:border-[#9D72FF] flex flex-col items-center justify-center text-center transition-all duration-1000 ${
                breathActive && (breathPhase === 'Inhale' || breathPhase === 'Hold')
                  ? 'scale-105 bg-gradient-to-tr from-purple-500/20 to-cyan-500/20 shadow-2xl shadow-purple-500/30'
                  : 'scale-95 bg-white/40 dark:bg-[#080512]/60'
              }`}
            >
              <Wind className="w-6 h-6 text-purple-600 dark:text-[#9D72FF] mb-1 animate-pulse" />
              <div className="text-lg font-serif font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                {breathActive ? breathPhase : 'Ready'}
              </div>
              <div className="text-2xl font-mono font-extrabold text-purple-700 dark:text-[#38BDF8] mt-1">
                {breathActive ? `${breathSecondsLeft}s` : '✦'}
              </div>
              <div className="text-[10px] text-slate-500 dark:text-stone-400 mt-1 uppercase font-mono tracking-widest">
                {breathTechnique}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: Curated Authentic Guided Meditation Sanctuary */}
      <div className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-purple-700 dark:text-[#9D72FF]">
            Self-Paced Guided Transits
          </span>
          <h3 className="text-3xl font-serif font-bold text-slate-900 dark:text-stone-100 mt-1">
            Free Guided Meditation Scripts & Protocols
          </h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-stone-300">
            Select a verified classical meditation practice. Follow the systematic steps below or read aloud into your daily quiet hour.
          </p>
        </div>

        {/* Meditation Selection Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MEDITATION_TRACKS.map((track) => (
            <button
              key={track.id}
              type="button"
              onClick={() => setActiveTrack(track)}
              className={`p-5 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                activeTrack.id === track.id
                  ? 'bg-gradient-to-b from-purple-100/90 to-white dark:from-[#130C26] dark:to-[#080512] border-purple-500 dark:border-[#9D72FF] shadow-lg shadow-purple-500/15'
                  : 'bg-white/60 dark:bg-[#130C26]/40 border-purple-200/60 dark:border-purple-900/40 text-slate-700 dark:text-stone-300 hover:border-purple-400'
              }`}
            >
              <div>
                <span className="text-[10px] font-mono uppercase text-purple-700 dark:text-[#9D72FF] block mb-1">
                  {track.tradition}
                </span>
                <h4 className="text-sm font-bold font-serif text-slate-900 dark:text-stone-100 line-clamp-2">
                  {track.title}
                </h4>
              </div>
              <div className="mt-4 pt-3 border-t border-purple-200/60 dark:border-purple-900/60 flex items-center justify-between text-xs font-mono text-slate-500 dark:text-stone-400">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {track.duration}
                </span>
                <span className="text-purple-600 dark:text-[#38BDF8] font-bold">
                  {track.frequency.split(' ')[0]}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Selected Meditation Step-by-Step Viewer */}
        <div className="rounded-3xl p-6 sm:p-8 bg-white/80 dark:bg-[#130C26]/70 border border-purple-300/70 dark:border-purple-800/40 shadow-xl backdrop-blur-md">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-purple-200/80 dark:border-purple-900/60 pb-6 mb-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-purple-700 dark:text-[#9D72FF]">
                {activeTrack.tradition} • {activeTrack.duration} • {activeTrack.frequency}
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 dark:text-stone-100 mt-1">
                {activeTrack.title}
              </h3>
              <p className="text-xs sm:text-sm text-purple-700 dark:text-[#38BDF8] font-serif italic mt-1">
                Primary Goal: {activeTrack.purpose}
              </p>
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-700 dark:text-stone-200 leading-relaxed mb-6">
            {activeTrack.description}
          </p>

          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-stone-400">
              Systematic Stages of the Practice:
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {activeTrack.steps.map((step, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-purple-50/60 dark:bg-[#080512]/60 border border-purple-200/60 dark:border-purple-900/40 text-xs sm:text-sm flex items-start gap-3"
                >
                  <span className="w-5 h-5 rounded-full bg-purple-600 dark:bg-[#9D72FF] text-white text-[10px] font-mono flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-slate-800 dark:text-stone-200 leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
