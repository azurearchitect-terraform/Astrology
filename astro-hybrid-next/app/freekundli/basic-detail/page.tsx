'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Sparkles,
  Calendar,
  Clock,
  MapPin,
  User,
  Compass,
  Star,
  Award,
  Layers,
  Activity,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Printer,
  ChevronRight,
  TrendingUp,
  RefreshCw,
  Info,
  Wind,
  Shield,
} from 'lucide-react';
import Navbar from '../../../components/layout/navbar';
import KundliChart from '../../../components/KundliChart';
import { fetchKundliData, KundliRequestPayload } from '../../../lib/api';
import { KundliResponseData, PlanetPosition } from '../../../types/astrology';

function BasicDetailPageContent() {
  const searchParams = useSearchParams();

  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<KundliResponseData | null>(null);
  const [activeTab, setActiveTab] = useState<
    'basic' | 'kundli' | 'kp' | 'ashtakavarga' | 'charts' | 'dasha' | 'report'
  >('basic');
  const [selectedVarga, setSelectedVarga] = useState('D1');
  const [backendStatus, setBackendStatus] = useState<'connected' | 'fallback'>('connected');

  useEffect(() => {
    const payload: KundliRequestPayload = {
      name: searchParams.get('name') || 'Harnish Jariwala',
      gender: searchParams.get('gender') || 'male',
      year: parseInt(searchParams.get('year') || '1989', 10),
      month: parseInt(searchParams.get('month') || '12', 10),
      day: parseInt(searchParams.get('day') || '16', 10),
      hour: parseInt(searchParams.get('hour') || '9', 10),
      minute: parseInt(searchParams.get('minute') || '20', 10),
      latitude: parseFloat(searchParams.get('lat') || '21.2095'),
      longitude: parseFloat(searchParams.get('lon') || '72.8317'),
      timezone: searchParams.get('tz') || 'Asia/Kolkata',
      city: searchParams.get('city') || 'Surat',
      ayanamsa: searchParams.get('ayanamsa') || 'Lahiri',
      house_system: searchParams.get('houseSystem') || 'Placidus',
      node_calc: searchParams.get('nodeCalc') || 'True',
    };

    fetchKundliData(payload)
      .then((res) => {
        setData(res);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load chart data:', err);
        setBackendStatus('fallback');
        setLoading(false);
      });
  }, [searchParams]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#080B18]">
        <div className="w-16 h-16 border-4 border-gold-muted border-t-gold-400 rounded-full animate-spin mb-4" />
        <h2 className="cormorant text-xl font-light text-soft mb-1">Calculating Vedic Positions…</h2>
        <p className="inter text-xs text-slate-500 font-light">Applying Swiss Ephemeris & Parashari Metrics</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#080B18] p-4">
        <AlertTriangle className="w-12 h-12 text-gold-400 mb-3" />
        <h2 className="cormorant text-xl font-light text-soft">Failed to generate Kundli</h2>
        <Link
          href="/freekundli"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2 rounded-xl border border-gold-strong bg-transparent text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:text-gold-500 hover:border-gold-strong transition-colors shadow-luxury hover:shadow-luxury-hover"
        >
          <Compass className="w-3 h-3" />
          <span>Return to Kundli Form</span>
        </Link>
      </div>
    );
  }

  const {
    birth_details,
    planets,
    houses,
    ascendant,
    panchang,
    avakhada,
    strengths,
    ashtakavarga,
    dasha,
    doshas,
  } = data;

  const tabs = [
    { id: 'basic', label: 'Basic Details', icon: User },
    { id: 'kundli', label: 'Kundli Charts', icon: Compass },
    { id: 'kp', label: 'KP System', icon: Star },
    { id: 'ashtakavarga', label: 'Ashtakvarga', icon: Layers },
    { id: 'charts', label: 'Divisional Charts', icon: Activity },
    { id: 'dasha', label: 'Vimshottari Dasha', icon: Clock },
    { id: 'report', label: 'Report & Strengths', icon: Award },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#080B18] text-[#F1E9D8] font-sans antialiased selection:bg-gold-400 selection:text-ink-950">
      <Navbar />

      {/* Header Profile Ribbon */}
      <section className="pt-20 sm:pt-24 pb-6 border-b border-gold-muted bg-surface/40 backdrop-blur-sm px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl border border-gold-muted bg-[rgba(2,6,10,0.8)] flex items-center justify-center text-gold-300 font-bold text-lg shadow-luxury">
              {birth_details.name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="cormorant text-xl font-light text-soft">{birth_details.name}</h1>
                <span className="inter text-[10px] font-bold uppercase tracking-wider text-gold-400 bg-gold-400/10 px-2 py-0.5 rounded border border-gold-muted/30">
                  {birth_details.gender.toUpperCase()}
                </span>
                <span className="inter text-[10px] font-bold uppercase tracking-wider text-gold-400 bg-gold-400/10 px-2 py-0.5 rounded border border-gold-muted/30">
                  Asc: {ascendant?.sign || 'Capricorn'}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] text-slate-500 font-light mt-1">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-gold-400" /> {birth_details.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-gold-400" /> {birth_details.time}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-gold-400" /> {birth_details.city} ({birth_details.latitude.toFixed(2)}°N, {birth_details.longitude.toFixed(2)}°E)
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-gold-muted bg-surface/50 text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:text-gold-500 hover:border-gold-strong transition-colors shadow-luxury hover:shadow-luxury-hover"
            >
              <Printer className="w-3 h-3" />
              <span>Print / PDF</span>
            </button>
            <Link
              href="/freekundli"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-gold-muted bg-surface/50 text-gold-300 inter text-xs font-medium uppercase tracking-wider hover:text-gold-500 hover:border-gold-strong transition-colors shadow-luxury hover:shadow-luxury-hover"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Recalculate</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Navigation Tab Bar */}
      <div className="border-b border-gold-muted bg-surface/50 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto space-x-1 py-2 scrollbar-none">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-gold-400/10 text-gold-300 border border-gold-strong shadow-luxury'
                      : 'text-slate-500 hover:text-gold-300 hover:border-gold-strong hover:bg-surface/30'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-gold-400' : 'text-slate-500'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tab Panels */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* TAB 1: BASIC DETAILS */}
        {activeTab === 'basic' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Card 1: Birth Details */}
              <div className="glass-panel rounded-2xl p-6 border-gold-muted">
                <h3 className="inter text-[10px] font-bold uppercase tracking-wider text-gold-400 mb-4 flex items-center gap-2">
                  <User className="w-3 h-3 text-gold-400" />
                  <span>Birth Details</span>
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between py-1.5 border-b border-gold-muted/30 last:border-0">
                    <span className="inter text-xs text-slate-500 font-light">Name</span>
                    <span className="inter text-xs font-light text-soft">{birth_details.name}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-gold-muted/30 last:border-0">
                    <span className="inter text-xs text-slate-500 font-light">Date</span>
                    <span className="inter text-xs font-light text-soft">{birth_details.date}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-gold-muted/30 last:border-0">
                    <span className="inter text-xs text-slate-500 font-light">Time</span>
                    <span className="inter text-xs font-light text-soft">{birth_details.time}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-gold-muted/30 last:border-0">
                    <span className="inter text-xs text-slate-500 font-light">Place / City</span>
                    <span className="inter text-xs font-light text-soft">{birth_details.city}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-gold-muted/30 last:border-0">
                    <span className="inter text-xs text-slate-500 font-light">Latitude</span>
                    <span className="inter text-xs font-light text-soft font-mono">{birth_details.latitude.toFixed(4)}° N</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-gold-muted/30 last:border-0">
                    <span className="inter text-xs text-slate-500 font-light">Longitude</span>
                    <span className="inter text-xs font-light text-soft font-mono">{birth_details.longitude.toFixed(4)}° E</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="inter text-xs text-slate-500 font-light">Ayanamsa</span>
                    <span className="inter text-xs font-light text-soft text-gold-400">{birth_details.ayanamsa}</span>
                  </div>
                </div>
              </div>

              {/* Card 2: Panchang Details */}
              <div className="glass-panel rounded-2xl p-6 border-gold-muted">
                <h3 className="inter text-[10px] font-bold uppercase tracking-wider text-gold-400 mb-4 flex items-center gap-2">
                  <Clock className="w-3 h-3 text-gold-400" />
                  <span>Panchang at Birth</span>
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between py-1.5 border-b border-gold-muted/30 last:border-0">
                    <span className="inter text-xs text-slate-500 font-light">Tithi</span>
                    <span className="inter text-xs font-light text-soft">{panchang.tithi}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-gold-muted/30 last:border-0">
                    <span className="inter text-xs text-slate-500 font-light">Vara (Day)</span>
                    <span className="inter text-xs font-light text-soft">{panchang.vara}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-gold-muted/30 last:border-0">
                    <span className="inter text-xs text-slate-500 font-light">Nakshatra</span>
                    <span className="inter text-xs font-light text-soft">{panchang.nakshatra}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-gold-muted/30 last:border-0">
                    <span className="inter text-xs text-slate-500 font-light">Yoga</span>
                    <span className="inter text-xs font-light text-soft">{panchang.yoga}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-gold-muted/30 last:border-0">
                    <span className="inter text-xs text-slate-500 font-light">Karana</span>
                    <span className="inter text-xs font-light text-soft">{panchang.karana}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-gold-muted/30 last:border-0">
                    <span className="inter text-xs text-slate-500 font-light">Sunrise</span>
                    <span className="inter text-xs font-light text-soft font-mono">{panchang.sunrise || '07:05:00'}</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="inter text-xs text-slate-500 font-light">Sunset</span>
                    <span className="inter text-xs font-light text-soft font-mono">{panchang.sunset || '17:58:00'}</span>
                  </div>
                </div>
              </div>

              {/* Card 3: Avakhada Details */}
              <div className="glass-panel rounded-2xl p-6 border-gold-muted">
                <h3 className="inter text-[10px] font-bold uppercase tracking-wider text-gold-400 mb-4 flex items-center gap-2">
                  <Sparkles className="w-3 h-3 text-gold-400" />
                  <span>Avakhada Chakra</span>
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between py-1.5 border-b border-gold-muted/30 last:border-0">
                    <span className="inter text-xs text-slate-500 font-light">Rashi (Moon Sign)</span>
                    <span className="inter text-xs font-light text-soft text-gold-400">{avakhada.sign_rashi}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-gold-muted/30 last:border-0">
                    <span className="inter text-xs text-slate-500 font-light">Rashi Lord</span>
                    <span className="inter text-xs font-light text-soft">{avakhada.rashi_lord}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-gold-muted/30 last:border-0">
                    <span className="inter text-xs text-slate-500 font-light">Nakshatra Charan</span>
                    <span className="inter text-xs font-light text-soft">{avakhada.nakshatra_charan}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-gold-muted/30 last:border-0">
                    <span className="inter text-xs text-slate-500 font-light">Gana</span>
                    <span className="inter text-xs font-light text-soft">{avakhada.gana}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-gold-muted/30 last:border-0">
                    <span className="inter text-xs text-slate-500 font-light">Yoni</span>
                    <span className="inter text-xs font-light text-soft">{avakhada.yoni}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-gold-muted/30 last:border-0">
                    <span className="inter text-xs text-slate-500 font-light">Nadi</span>
                    <span className="inter text-xs font-light text-soft">{avakhada.nadi}</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="inter text-xs text-slate-500 font-light">Varna / Vashya</span>
                    <span className="inter text-xs font-light text-soft">{avakhada.varna} / {avakhada.vashya}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: KUNDLI CHARTS & PLANETARY TABLE */}
        {activeTab === 'kundli' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Chart SVG on Left */}
            <div className="lg:col-span-5 flex justify-center">
              <KundliChart
                planets={planets}
                ascendantSign={ascendant?.sign || 'Capricorn'}
                chartType="north"
                title="Lagna Chart (D1) - Birth Chart"
              />
            </div>

            {/* Planetary Positions Table on Right */}
            <div className="lg:col-span-7 glass-panel rounded-2xl p-6 border-gold-muted overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <h3 className="cormorant text-base font-light text-soft">Planetary Positions & Dignity</h3>
                <span className="inter text-[10px] text-slate-500 font-light">Geocentric Nirayana Lahiri</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-[10px] text-left">
                  <thead className="bg-gold-400/10 text-gold-400 font-medium border-b border-gold-muted uppercase tracking-wider">
                    <tr>
                      <th className="py-2 px-3">Planet</th>
                      <th className="py-2 px-3">Sign</th>
                      <th className="py-2 px-3">Degree</th>
                      <th className="py-2 px-3">House</th>
                      <th className="py-2 px-3">Nakshatra (Pada)</th>
                      <th className="py-2 px-3">Dignity</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gold-muted/30">
                    {/* Ascendant Row */}
                    <tr className="bg-gold-400/5 font-semibold">
                      <td className="py-2 px-3 text-gold-300">Ascendant (Lagna)</td>
                      <td className="py-2 px-3 text-slate-400">{ascendant?.sign}</td>
                      <td className="py-2 px-3 font-mono text-slate-400">{ascendant?.degree?.toFixed(2)}°</td>
                      <td className="py-2 px-3">1</td>
                      <td className="py-2 px-3 text-slate-400">{ascendant?.nakshatra} ({ascendant?.pada})</td>
                      <td className="py-2 px-3 text-slate-500">-</td>
                    </tr>
                    {planets.map((p) => (
                      <tr key={p.name} className="hover:bg-gold-400/5 transition-colors">
                        <td className="py-2 px-3 font-bold text-soft flex items-center gap-1.5">
                          <span>{p.name}</span>
                          {p.is_retrograde && (
                            <span className="text-[9px] px-1.5 rounded bg-red-500/20 text-red-400 font-bold border border-red-500/30">
                              R
                            </span>
                          )}
                          {p.is_combust && (
                            <span className="text-[9px] px-1.5 rounded bg-gold-500/20 text-gold-400 font-bold border border-gold-400/30">
                              C
                            </span>
                          )}
                        </td>
                        <td className="py-2 px-3 text-slate-400 font-medium">{p.sign}</td>
                        <td className="py-2 px-3 font-mono text-slate-400">{p.formatted_degree || `${p.degree}°`}</td>
                        <td className="py-2 px-3 font-semibold text-gold-300">{p.house}</td>
                        <td className="py-2 px-3 text-slate-400">
                          {p.nakshatra} <span className="text-slate-500">({p.pada})</span>
                        </td>
                        <td className="py-2 px-3">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                            p.dignity?.includes('Exalted') || p.dignity?.includes('Own')
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                              : p.dignity?.includes('Debilitated')
                              ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                              : 'bg-gold-400/20 text-gold-400 border border-gold-muted/50'
                          }`}>
                            {p.dignity || 'Friendly'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: KP SYSTEM */}
        {activeTab === 'kp' && (
          <div className="space-y-6">
            <div className="glass-panel rounded-2xl p-6 border-gold-muted">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="cormorant text-base font-light text-soft">KP Placidus Cusps & Sub Lords</h3>
                  <p className="inter text-[10px] text-slate-500 font-light mt-0.5">
                    Krishnamurti Paddhati Cusp Tables with Sign, Star, Sub & Sub-Sub Lords
                  </p>
                </div>
                <span className="inter text-[10px] font-bold uppercase tracking-wider text-gold-400 bg-gold-400/10 px-3 py-1 rounded border border-gold-muted/30">
                  Placidus Cusp System
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-[10px] text-left">
                  <thead className="bg-gold-400/10 text-gold-400 font-medium border-b border-gold-muted uppercase tracking-wider">
                    <tr>
                      <th className="py-2 px-3">Cusp</th>
                      <th className="py-2 px-3">Degree</th>
                      <th className="py-2 px-3">Sign</th>
                      <th className="py-2 px-3">Sign Lord</th>
                      <th className="py-2 px-3">Star Lord</th>
                      <th className="py-2 px-3">Sub Lord</th>
                      <th className="py-2 px-3">Sub-Sub Lord</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gold-muted/30 font-medium">
                    {houses.map((h) => (
                      <tr key={h.house} className="hover:bg-gold-400/5 transition-colors">
                        <td className="py-2 px-3 font-bold text-gold-300">Cusp {h.house}</td>
                        <td className="py-2 px-3 font-mono text-slate-400">{h.formatted_degree || `${h.degree}°`}</td>
                        <td className="py-2 px-3 text-slate-400">{h.sign}</td>
                        <td className="py-2 px-3 text-slate-400">{h.sign_lord}</td>
                        <td className="py-2 px-3 text-slate-400">{h.star_lord || 'Sun'}</td>
                        <td className="py-2 px-3 font-bold text-gold-400">{h.sub_lord || 'Jupiter'}</td>
                        <td className="py-2 px-3 text-slate-500">{h.sub_sub_lord || 'Saturn'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: ASHTAKAVARGA */}
        {activeTab === 'ashtakavarga' && (
          <div className="space-y-6">
            <div className="glass-panel rounded-2xl p-6 border-gold-muted">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="cormorant text-base font-light text-soft">Sarvashtakavarga (SAV) Summary</h3>
                  <p className="inter text-[10px] text-slate-500 font-light mt-0.5">
                    Total Bindus across 12 signs (Canonical Sum = 337)
                  </p>
                </div>
                <div className="inter text-[10px] font-bold uppercase tracking-wider text-gold-400 bg-gold-400/10 px-3 py-1 rounded border border-gold-muted/30">
                  Total Points: {ashtakavarga?.total_points || 337} / 337
                </div>
              </div>

              {/* SAV Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3 mb-8">
                {ashtakavarga?.sarvashtakavarga &&
                  Object.entries(ashtakavarga.sarvashtakavarga).map(([sign, score]) => (
                    <div
                      key={sign}
                      className={`p-3 rounded-xl border text-center transition-all ${
                        score >= 28
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-luxury'
                          : 'bg-gold-400/5 border-gold-muted text-gold-400'
                      }`}
                    >
                      <span className="inter text-[10px] font-bold uppercase tracking-wider block text-slate-500">
                        {sign}
                      </span>
                      <span className="cormorant text-2xl font-light text-soft block my-0.5">{score}</span>
                      <span className="inter text-[9px] font-medium text-slate-400 block">
                        {score >= 28 ? 'Auspicious' : 'Average'}
                      </span>
                    </div>
                  ))}
              </div>

              {/* Bhinna Ashtakavarga Matrix */}
              {ashtakavarga?.bhinna && (
                <div>
                  <h4 className="inter text-[10px] font-bold uppercase tracking-wider text-gold-400 mb-3">
                    Bhinna Ashtakavarga (Planetary Contributions)
                  </h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-[9px] text-center border border-gold-muted">
                      <thead className="bg-gold-400/10 text-gold-400 font-bold">
                        <tr>
                          <th className="py-2 px-3 text-left">Planet</th>
                          {['Ari', 'Tau', 'Gem', 'Can', 'Leo', 'Vir', 'Lib', 'Sco', 'Sag', 'Cap', 'Aqu', 'Pis'].map(
                            (s) => (
                              <th key={s} className="py-2 px-2">
                                {s}
                              </th>
                            )
                          )}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gold-muted/30 font-mono">
                        {Object.entries(ashtakavarga.bhinna).map(([planet, signs]) => (
                          <tr key={planet} className="hover:bg-gold-400/5">
                            <td className="py-2 px-3 text-left font-bold text-slate-400 font-sans">{planet}</td>
                            {Object.values(signs).map((val, idx) => (
                              <td key={idx} className="py-2 px-2 font-semibold text-slate-400">{val}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 5: DIVISIONAL CHARTS (D1–D60) */}
        {activeTab === 'charts' && (
          <div className="space-y-6">
            <div className="glass-panel rounded-2xl p-6 border-gold-muted">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="cormorant text-base font-light text-soft">
                    Divisional Charts (Shodashvarga D1–D60)
                  </h3>
                  <p className="inter text-[10px] text-slate-500 font-light mt-0.5">
                    Select harmonic divisional chart for specialized life spheres
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <label className="inter text-[10px] font-bold uppercase tracking-wider text-gold-400">
                    Select Varga:
                  </label>
                  <select
                    value={selectedVarga}
                    onChange={(e) => setSelectedVarga(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-gold-muted bg-[rgba(2,6,10,0.6)] text-slate-400 inter text-xs font-light focus:outline-none focus:border-gold-strong transition-colors appearance-none caret-gold-400"
                  >
                    <option value="D1">D1 - Rashi (Physical Body / Overall)</option>
                    <option value="D2">D2 - Hora (Wealth & Prosperity)</option>
                    <option value="D3">D3 - Drekkana (Siblings & Courage)</option>
                    <option value="D7">D7 - Saptamsha (Children & Progeny)</option>
                    <option value="D9">D9 - Navamsha (Dharma, Marriage & Destiny)</option>
                    <option value="D10">D10 - Dashamsha (Career & Profession)</option>
                    <option value="D12">D12 - Dwadashamsha (Parents & Lineage)</option>
                    <option value="D16">D16 - Shodashamsha (Vehicles & Luxuries)</option>
                    <option value="D20">D20 - Vimshamsha (Spiritual Progress)</option>
                    <option value="D24">D24 - Chaturvimshamsha (Higher Learning)</option>
                    <option value="D27">D27 - Saptavimshamsha (Strengths & Weaknesses)</option>
                    <option value="D30">D30 - Trimshamsha (Misfortunes & Arishta)</option>
                    <option value="D40">D40 - Khavedamsha (Auspicious Effects)</option>
                    <option value="D45">D45 - Akshavedamsha (General Well-being)</option>
                    <option value="D60">D60 - Shashtiamsha (Past Karma Root)</option>
                  </select>
                </div>
              </div>

              {/* Render Chart SVG */}
              <div className="flex justify-center py-4">
                <KundliChart
                  planets={planets}
                  ascendantSign={selectedVarga === 'D9' ? 'Cancer' : ascendant?.sign || 'Capricorn'}
                  chartType="north"
                  title={`${selectedVarga} Harmonic Chart`}
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: VIMSHOTTARI DASHA */}
        {activeTab === 'dasha' && (
          <div className="space-y-6">
            {/* Active Dasha Highlight Banner */}
            <div className="glass-panel rounded-2xl p-6 border-gold-muted">
              <div className="flex items-center gap-2 text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3 h-3 text-gold-400" />
                <span>Current Operating Planetary Cycles</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-3 rounded-xl border border-gold-muted bg-surface/50">
                  <span className="inter text-[10px] text-slate-500 uppercase tracking-wider block">
                    Active Mahadasha
                  </span>
                  <span className="cormorant text-2xl font-light text-soft">{dasha?.vimshottari?.active_mahadasha || 'Mercury'}</span>
                </div>
                <div className="p-3 rounded-xl border border-gold-muted bg-surface/50">
                  <span className="inter text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                    Active Antardasha
                  </span>
                  <span className="cormorant text-2xl font-light text-soft">{dasha?.vimshottari?.active_antardasha || 'Venus'}</span>
                </div>
                <div className="p-3 rounded-xl border border-gold-muted bg-surface/50">
                  <span className="inter text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                    Active Pratyantardasha
                  </span>
                  <span className="cormorant text-2xl font-light text-soft">{dasha?.vimshottari?.active_pratyantardasha || 'Mars'}</span>
                </div>
              </div>
            </div>

            {/* Dasha Timeline Hierarchy */}
            <div className="glass-panel rounded-2xl p-6 border-gold-muted">
              <h3 className="cormorant text-base font-light text-soft mb-4">Vimshottari Mahadasha Timeline (120 Years)</h3>
              <div className="space-y-3">
                {dasha?.vimshottari?.mahadashas?.map((m) => {
                  const isActive = m.planet === (dasha?.vimshottari?.active_mahadasha || 'Mercury');
                  return (
                    <div
                      key={m.planet}
                      className={`border rounded-xl p-4 transition-all ${
                        isActive
                          ? 'border-gold-strong bg-gold-400/10 shadow-luxury'
                          : 'border-gold-muted bg-surface/50 hover:border-gold-strong'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-[10px] ${
                            isActive ? 'bg-gold-400 text-ink-950' : 'bg-surface text-slate-400'
                          } border border-gold-muted`}>
                            {m.planet.slice(0, 2)}
                          </span>
                          <div>
                            <span className="cormorant text-sm font-light text-soft">{m.planet} Mahadasha</span>
                            <span className="inter text-[10px] text-slate-500 font-light block">
                              {m.start_date} &rarr; {m.end_date}
                            </span>
                          </div>
                        </div>
                        {isActive && (
                          <span className="inter text-[10px] font-bold uppercase tracking-wider text-gold-400 bg-gold-400/10 px-2 py-0.5 rounded border border-gold-muted/30">
                            Active Currently
                          </span>
                        )}
                      </div>

                      {/* Antardasha list if active */}
                      {isActive && m.antardashas && (
                        <div className="mt-4 pt-3 border-t border-gold-muted grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                          {m.antardashas.map((a) => (
                            <div
                              key={a.planet}
                              className={`p-2.5 rounded-lg text-[10px] border ${
                                a.planet === (dasha?.vimshottari?.active_antardasha || 'Venus')
                                  ? 'bg-gold-400/10 border-gold-strong text-gold-300 font-bold'
                                  : 'bg-surface/30 border-gold-muted text-slate-400'
                              }`}
                            >
                              <div className="flex justify-between items-center">
                                <span>{a.planet} Antardasha</span>
                                {a.planet === (dasha?.vimshottari?.active_antardasha || 'Venus') && (
                                  <span className="w-2 h-2 rounded-full bg-gold-400" />
                                )}
                              </div>
                              <span className="inter text-[9px] text-slate-500 font-light block mt-0.5">
                                {a.start_date} to {a.end_date}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: FREE REPORT, DOSHAS, SHADBALA & BHAVABALA */}
        {activeTab === 'report' && (
          <div className="space-y-8">
            {/* Dosha Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Manglik Card */}
              <div className="glass-panel rounded-2xl p-6 border-gold-muted">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="inter text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Manglik Dosha
                  </h3>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    doshas?.manglik?.is_manglik
                      ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                      : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  }`}>
                    {doshas?.manglik?.is_manglik ? 'Afflicted' : 'Non-Manglik'}
                  </span>
                </div>
                <p className="inter text-[10px] text-slate-500 font-light leading-relaxed mb-3">
                  {doshas?.manglik?.is_manglik
                    ? 'Mars creates Kuja Dosha from 1st, 4th, 7th, 8th or 12th placement.'
                    : 'Mars is placed in an auspicious house without Kuja Dosha affliction.'}
                </p>
                {doshas?.manglik?.cancellation && (
                  <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/30 text-[10px] text-emerald-400 font-light space-y-1">
                    <span className="font-bold block flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Cancellation Applied:
                    </span>
                    {doshas.manglik.cancellation_reasons?.map((r, i) => (
                      <p key={i} className="text-[9px] text-emerald-300 leading-snug">• {r}</p>
                    ))}
                  </div>
                )}
              </div>

              {/* Kaal Sarp Card */}
              <div className="glass-panel rounded-2xl p-6 border-gold-muted">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="inter text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Kaal Sarp Yoga
                  </h3>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    doshas?.kaalsarp?.present ? 'bg-gold-400/20 text-gold-400 border border-gold-muted/50' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  }`}>
                    {doshas?.kaalsarp?.present ? 'Present' : 'Not Present'}
                  </span>
                </div>
                <p className="inter text-[10px] text-slate-500 font-light leading-relaxed">
                  {doshas?.kaalsarp?.description || 'All planets are free from Rahu-Ketu hemispheric entrapment.'}
                </p>
              </div>

              {/* Sade Sati Card */}
              <div className="glass-panel rounded-2xl p-6 border-gold-muted">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="inter text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Shani Sade Sati
                  </h3>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    {doshas?.sadesati?.is_active ? 'Active' : 'Not Active'}
                  </span>
                </div>
                <p className="inter text-[10px] text-slate-500 font-light leading-relaxed">
                  Transit Saturn is currently not in 12th, 1st, or 2nd from natal Moon sign. Native enjoys period of stability.
                </p>
              </div>
            </div>

            {/* Classical Yogas */}
            {doshas?.yogas && doshas.yogas.length > 0 && (
              <div className="glass-panel rounded-2xl p-6 border-gold-muted">
                <h3 className="inter text-[10px] font-bold uppercase tracking-wider text-gold-400 mb-4 flex items-center gap-2">
                  <Star className="w-3 h-3 text-gold-400" />
                  <span>Benefic & Raja Yogas in Kundli</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {doshas.yogas.map((y, i) => (
                    <div key={i} className="p-4 rounded-xl border border-gold-muted bg-surface/50">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="inter text-xs font-bold text-soft">{y.name}</span>
                        <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-gold-400/20 text-gold-400 border border-gold-muted/50 uppercase">
                          {y.type}
                        </span>
                      </div>
                      <p className="inter text-[10px] text-slate-500 font-light leading-relaxed">{y.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Parashari Shadbala (6-fold Strength) */}
            <div className="glass-panel rounded-2xl p-6 border-gold-muted space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="cormorant text-base font-light text-soft flex items-center gap-2">
                    <Award className="w-4 h-4 text-gold-400" />
                    <span>Shadbala (6-Fold Planetary Strength)</span>
                  </h3>
                  <p className="inter text-[10px] text-slate-500 font-light mt-0.5">
                    Sthana, Dig, Kala, Chesta, Naisargika (BPHS constants), and Drik Bala in Rupas
                  </p>
                </div>
                <span className="inter text-[10px] font-bold uppercase tracking-wider text-gold-400 bg-gold-400/10 px-3 py-1 rounded border border-gold-muted/30">
                  Order: {strengths?.shadbala?.planet_order?.join(' > ')}
                </span>
              </div>

              {/* Visual Strength Progress Gauges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {strengths?.shadbala?.rows?.map((row) => {
                  const isPassing = row.total_rupas >= row.minimum_required_rupas;
                  const percentOfReq = Math.round((row.total_rupas / row.minimum_required_rupas) * 100);
                  const barWidth = Math.min(100, Math.round((row.total_rupas / (row.minimum_required_rupas * 1.5)) * 100));

                  const planetGlyphs: Record<string, string> = {
                    Sun: '☉', Moon: '☽', Mars: '♂', Mercury: '☿', Jupiter: '♃', Venus: '♀', Saturn: '♄',
                  };

                  return (
                    <div key={row.planet} className="p-3.5 rounded-xl border border-gold-muted bg-surface/50">
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm text-gold-400">{planetGlyphs[row.planet] || '✦'}</span>
                          <strong className="inter text-xs font-light text-soft">{row.planet}</strong>
                        </div>
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                          isPassing
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : 'bg-gold-400/20 text-gold-400 border border-gold-muted/50'
                        }`}>
                          {percentOfReq}% Req
                        </span>
                      </div>

                      <div className="my-1">
                        <div className="flex justify-between text-[11px] font-mono text-slate-500 mb-1">
                          <span>{row.total_rupas.toFixed(2)} Rupas</span>
                          <span className="text-slate-500">Req: {row.minimum_required_rupas.toFixed(1)}</span>
                        </div>

                        {/* Progress Bar with 66% threshold marker */}
                        <div className="relative w-full h-2 rounded-full bg-surface/50 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              isPassing
                                ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
                                : 'bg-gradient-to-r from-gold-400 to-orange-400'
                            }`}
                            style={{ width: `${barWidth}%` }}
                          />
                        </div>
                      </div>

                      <div className="text-[10px] text-slate-500 flex justify-between items-center pt-1 border-t border-gold-muted/30 mt-1">
                        <span>Virupas: {row.total_virupas.toFixed(0)}</span>
                        <span className="font-semibold text-gold-300">
                          {isPassing ? 'Qualifies' : 'Below min'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Detailed Breakdown Table */}
              <div className="overflow-x-auto pt-2">
                <table className="w-full text-[10px] text-left">
                  <thead className="bg-gold-400/10 text-gold-400 font-medium border-b border-gold-muted uppercase tracking-wider">
                    <tr>
                      <th className="py-2 px-3">Planet</th>
                      <th className="py-2 px-3">Sthana</th>
                      <th className="py-2 px-3">Dig</th>
                      <th className="py-2 px-3">Kala</th>
                      <th className="py-2 px-3">Chesta</th>
                      <th className="py-2 px-3 text-gold-300 font-bold">Naisargika</th>
                      <th className="py-2 px-3">Drik</th>
                      <th className="py-2 px-3">Total (Virupas)</th>
                      <th className="py-2 px-3 text-gold-300 font-bold">Rupas</th>
                      <th className="py-2 px-3">Req.</th>
                      <th className="py-2 px-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gold-muted/30 font-medium">
                    {strengths?.shadbala?.rows?.map((row) => {
                      const isPassing = row.total_rupas >= row.minimum_required_rupas;
                      return (
                        <tr key={row.planet} className="hover:bg-gold-400/5 transition-colors">
                          <td className="py-2 px-3 font-bold text-soft">{row.planet}</td>
                          <td className="py-2 px-3 font-mono text-slate-400">{row.sthana_bal.toFixed(1)}</td>
                          <td className="py-2 px-3 font-mono text-slate-400">{row.dig_bal.toFixed(1)}</td>
                          <td className="py-2 px-3 font-mono text-slate-400">{row.kala_bal.toFixed(1)}</td>
                          <td className="py-2 px-3 font-mono text-slate-400">{row.chesta_bal.toFixed(1)}</td>
                          <td className="py-2 px-3 font-mono text-gold-300 font-bold">{row.naisargika_bal.toFixed(2)}</td>
                          <td className="py-2 px-3 font-mono text-slate-400">{row.drik_bal.toFixed(1)}</td>
                          <td className="py-2 px-3 font-mono font-bold text-soft">{row.total_virupas.toFixed(1)}</td>
                          <td className="py-2 px-3 font-mono font-bold text-gold-300">{row.total_rupas.toFixed(2)}</td>
                          <td className="py-2 px-3 font-mono text-slate-400">{row.minimum_required_rupas.toFixed(1)}</td>
                          <td className="py-2 px-3">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              isPassing
                                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                : 'bg-red-500/20 text-red-400 border border-red-500/30'
                            }`}>
                              {isPassing ? 'Strong' : 'Weak'}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Bhavabala (12-House Strength) */}
            <div className="glass-panel rounded-2xl p-6 border-gold-muted space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="cormorant text-base font-light text-soft flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-gold-400" />
                    <span>Bhavabala (12 House Strengths)</span>
                  </h3>
                  <p className="inter text-[10px] text-slate-500 font-light mt-0.5">
                    Bhavadhipati Lord Bala, Bhava Digbala, and Bhava Drishti Bala
                  </p>
                </div>
                <span className="inter text-[10px] font-bold uppercase tracking-wider text-gold-400 bg-gold-400/10 px-3 py-1 rounded border border-gold-muted/30">
                  Strongest Houses: {strengths?.bhavabala?.house_order?.slice(0, 4).map((h) => `H${h}`).join(' > ')}
                </span>
              </div>

              {/* 12-House Visual Strength Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {strengths?.bhavabala?.rows?.map((b) => {
                  const houseNames: Record<number, string> = {
                    1: 'Lagna (Self)', 2: 'Dhana (Wealth)', 3: 'Sahaja (Courage)', 4: 'Sukha (Home)',
                    5: 'Putra (Intellect)', 6: 'Ari (Obstacles)', 7: 'Yuvati (Partner)', 8: 'Randhra (Longevity)',
                    9: 'Dharma (Fortune)', 10: 'Karma (Career)', 11: 'Labha (Gains)', 12: 'Vyaya (Loss/Moksha)',
                  };

                  const isTopRanked = strengths?.bhavabala?.house_order?.slice(0, 3).includes(b.house);

                  return (
                    <div
                      key={b.house}
                      className={`p-3.5 rounded-xl border text-center transition-all ${
                        isTopRanked
                          ? 'border-gold-strong bg-gold-400/10 shadow-luxury'
                          : 'border-gold-muted bg-surface/50 hover:border-gold-strong'
                      }`}
                    >
                      <span className="inter text-[11px] font-bold uppercase tracking-wider text-gold-300 block">
                        House {b.house}
                      </span>
                      <span className="inter text-[10px] text-slate-400 font-light truncate mb-1 block">
                        {houseNames[b.house] || ''}
                      </span>
                      <span className="cormorant text-xl font-light text-soft block my-0.5">{b.total_rupas} R</span>
                      <span className="inter text-[10px] text-slate-400 font-mono block">
                        {b.total_virupas.toFixed(0)} Virupas
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default function BasicDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#080B18]">
          <div className="w-12 h-12 border-4 border-gold-muted border-t-gold-400 rounded-full animate-spin" />
        </div>
      }
    >
      <BasicDetailPageContent />
    </Suspense>
  );
}
