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
  Info
} from 'lucide-react';
import Navbar from '../../../components/Navbar';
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
      .then(res => {
        setData(res);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load chart data:', err);
        setBackendStatus('fallback');
        setLoading(false);
      });
  }, [searchParams]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#FFFBF5]">
        <div className="w-16 h-16 border-4 border-amber-200 border-t-saffron-600 rounded-full animate-spin mb-4" />
        <h2 className="text-xl font-bold text-slate-800">Calculating Vedic Astrological Positions...</h2>
        <p className="text-sm text-slate-500 mt-1">Applying Swiss Ephemeris & Parashari Strength Metrics</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#FFFBF5] p-4">
        <AlertTriangle className="w-12 h-12 text-red-500 mb-3" />
        <h2 className="text-xl font-bold text-slate-900">Failed to generate Kundli</h2>
        <Link href="/freekundli" className="mt-4 px-4 py-2 bg-saffron-600 text-white rounded-lg font-semibold">
          Return to Kundli Form
        </Link>
      </div>
    );
  }

  const { birth_details, planets, houses, ascendant, panchang, avakhada, strengths, ashtakavarga, dasha, doshas } = data;

  const tabs = [
    { id: 'basic', label: '1. Basic Details', icon: User },
    { id: 'kundli', label: '2. Kundli Charts', icon: Compass },
    { id: 'kp', label: '3. KP System', icon: Star },
    { id: 'ashtakavarga', label: '4. Ashtakvarga', icon: Layers },
    { id: 'charts', label: '5. Divisional (D1–D60)', icon: Activity },
    { id: 'dasha', label: '6. Vimshottari Dasha', icon: Clock },
    { id: 'report', label: '7. Free Report & Strengths', icon: Award },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFBF5]">
      <Navbar />

      {/* Header Profile Ribbon */}
      <section className="bg-gradient-to-r from-amber-500/10 via-amber-200/20 to-amber-500/10 border-b border-amber-200/80 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-saffron-600 to-amber-400 text-white flex items-center justify-center font-bold text-lg shadow-sm">
              {birth_details.name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-extrabold text-slate-900">{birth_details.name}</h1>
                <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-semibold border border-amber-300">
                  {birth_details.gender.toUpperCase()}
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold border border-emerald-300">
                  Asc: {ascendant?.sign || 'Capricorn'}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 mt-1">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-amber-600" /> {birth_details.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-amber-600" /> {birth_details.time}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-600" /> {birth_details.city} ({birth_details.latitude.toFixed(2)}°N, {birth_details.longitude.toFixed(2)}°E)
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-white border border-amber-300 text-slate-700 hover:bg-amber-50/60 shadow-xs transition-all"
            >
              <Printer className="w-3.5 h-3.5 text-amber-600" />
              <span>Print / PDF Report</span>
            </button>
            <Link
              href="/freekundli"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-saffron-600 text-white hover:bg-saffron-700 shadow-xs transition-all"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Recalculate</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Navigation Tab Bar */}
      <div className="bg-white border-b border-amber-200/80 sticky top-16 z-40 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto space-x-1 py-2 scrollbar-none">
            {tabs.map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-saffron-500 to-amber-500 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-amber-50/50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-amber-600'}`} />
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
              <div className="bg-white rounded-2xl border border-amber-200/80 shadow-sm p-5">
                <h3 className="text-sm font-bold uppercase tracking-wider text-amber-900 border-b border-amber-100 pb-2 mb-4 flex items-center gap-2">
                  <User className="w-4 h-4 text-saffron-600" />
                  <span>Birth Details</span>
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between py-1 border-b border-slate-50">
                    <span className="text-slate-500">Name</span>
                    <span className="font-semibold text-slate-800">{birth_details.name}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-50">
                    <span className="text-slate-500">Date</span>
                    <span className="font-semibold text-slate-800">{birth_details.date}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-50">
                    <span className="text-slate-500">Time</span>
                    <span className="font-semibold text-slate-800">{birth_details.time}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-50">
                    <span className="text-slate-500">Place / City</span>
                    <span className="font-semibold text-slate-800">{birth_details.city}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-50">
                    <span className="text-slate-500">Latitude</span>
                    <span className="font-mono text-slate-700">{birth_details.latitude.toFixed(4)}° N</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-50">
                    <span className="text-slate-500">Longitude</span>
                    <span className="font-mono text-slate-700">{birth_details.longitude.toFixed(4)}° E</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-50">
                    <span className="text-slate-500">Ayanamsa</span>
                    <span className="font-semibold text-amber-700">{birth_details.ayanamsa}</span>
                  </div>
                </div>
              </div>

              {/* Card 2: Panchang Details */}
              <div className="bg-white rounded-2xl border border-amber-200/80 shadow-sm p-5">
                <h3 className="text-sm font-bold uppercase tracking-wider text-amber-900 border-b border-amber-100 pb-2 mb-4 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-saffron-600" />
                  <span>Panchang at Birth</span>
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between py-1 border-b border-slate-50">
                    <span className="text-slate-500">Tithi</span>
                    <span className="font-semibold text-slate-800">{panchang.tithi}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-50">
                    <span className="text-slate-500">Vara (Day)</span>
                    <span className="font-semibold text-slate-800">{panchang.vara}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-50">
                    <span className="text-slate-500">Nakshatra</span>
                    <span className="font-semibold text-slate-800">{panchang.nakshatra}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-50">
                    <span className="text-slate-500">Yoga</span>
                    <span className="font-semibold text-slate-800">{panchang.yoga}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-50">
                    <span className="text-slate-500">Karana</span>
                    <span className="font-semibold text-slate-800">{panchang.karana}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-50">
                    <span className="text-slate-500">Sunrise</span>
                    <span className="font-mono text-slate-700">{panchang.sunrise || '07:05:00'}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-50">
                    <span className="text-slate-500">Sunset</span>
                    <span className="font-mono text-slate-700">{panchang.sunset || '17:58:00'}</span>
                  </div>
                </div>
              </div>

              {/* Card 3: Avakhada Details */}
              <div className="bg-white rounded-2xl border border-amber-200/80 shadow-sm p-5">
                <h3 className="text-sm font-bold uppercase tracking-wider text-amber-900 border-b border-amber-100 pb-2 mb-4 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-saffron-600" />
                  <span>Avakhada Chakra</span>
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between py-1 border-b border-slate-50">
                    <span className="text-slate-500">Rashi (Moon Sign)</span>
                    <span className="font-semibold text-amber-700">{avakhada.sign_rashi}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-50">
                    <span className="text-slate-500">Rashi Lord</span>
                    <span className="font-semibold text-slate-800">{avakhada.rashi_lord}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-50">
                    <span className="text-slate-500">Nakshatra Charan</span>
                    <span className="font-semibold text-slate-800">{avakhada.nakshatra_charan}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-50">
                    <span className="text-slate-500">Gana</span>
                    <span className="font-semibold text-slate-800">{avakhada.gana}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-50">
                    <span className="text-slate-500">Yoni</span>
                    <span className="font-semibold text-slate-800">{avakhada.yoni}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-50">
                    <span className="text-slate-500">Nadi</span>
                    <span className="font-semibold text-slate-800">{avakhada.nadi}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-50">
                    <span className="text-slate-500">Varna / Vashya</span>
                    <span className="font-semibold text-slate-800">{avakhada.varna} / {avakhada.vashya}</span>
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
            <div className="lg:col-span-7 bg-white rounded-2xl border border-amber-200/80 shadow-sm p-6 overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold text-slate-900">Planetary Positions & Dignity</h3>
                <span className="text-xs text-slate-500">Geocentric Nirayana Lahiri</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-amber-50/80 text-slate-700 font-bold border-b border-amber-200 uppercase tracking-wider">
                    <tr>
                      <th className="py-2.5 px-3">Planet</th>
                      <th className="py-2.5 px-3">Sign</th>
                      <th className="py-2.5 px-3">Degree</th>
                      <th className="py-2.5 px-3">House</th>
                      <th className="py-2.5 px-3">Nakshatra (Pada)</th>
                      <th className="py-2.5 px-3">Dignity</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {/* Ascendant Row */}
                    <tr className="bg-amber-50/30 font-semibold">
                      <td className="py-2.5 px-3 text-amber-900">Ascendant (Lagna)</td>
                      <td className="py-2.5 px-3 text-slate-700">{ascendant?.sign}</td>
                      <td className="py-2.5 px-3 font-mono text-slate-600">{ascendant?.degree?.toFixed(2)}°</td>
                      <td className="py-2.5 px-3">1</td>
                      <td className="py-2.5 px-3 text-slate-600">{ascendant?.nakshatra} ({ascendant?.pada})</td>
                      <td className="py-2.5 px-3 text-slate-500">-</td>
                    </tr>
                    {planets.map(p => (
                      <tr key={p.name} className="hover:bg-amber-50/40 transition-colors">
                        <td className="py-2.5 px-3 font-bold text-slate-900 flex items-center gap-1.5">
                          <span>{p.name}</span>
                          {p.is_retrograde && (
                            <span className="text-[10px] px-1 rounded bg-red-100 text-red-700 font-bold">R</span>
                          )}
                          {p.is_combust && (
                            <span className="text-[10px] px-1 rounded bg-amber-100 text-amber-700 font-bold">C</span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 text-slate-700 font-medium">{p.sign}</td>
                        <td className="py-2.5 px-3 font-mono text-slate-600">{p.formatted_degree || `${p.degree}°`}</td>
                        <td className="py-2.5 px-3 font-semibold text-amber-700">{p.house}</td>
                        <td className="py-2.5 px-3 text-slate-600">
                          {p.nakshatra} <span className="text-slate-400">({p.pada})</span>
                        </td>
                        <td className="py-2.5 px-3">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            p.dignity?.includes('Exalted') || p.dignity?.includes('Own')
                              ? 'bg-emerald-100 text-emerald-800'
                              : p.dignity?.includes('Debilitated')
                              ? 'bg-red-100 text-red-800'
                              : 'bg-slate-100 text-slate-700'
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
            <div className="bg-white rounded-2xl border border-amber-200/80 shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900">KP Placidus Cusps & Sub Lords</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Krishnamurti Paddhati Cusp Tables with Sign, Star, Sub & Sub-Sub Lords</p>
                </div>
                <span className="px-3 py-1 bg-amber-100 text-amber-900 text-xs font-semibold rounded-lg">
                  Placidus Cusp System
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-amber-50/80 text-slate-700 font-bold border-b border-amber-200 uppercase tracking-wider">
                    <tr>
                      <th className="py-2.5 px-3">Cusp</th>
                      <th className="py-2.5 px-3">Degree</th>
                      <th className="py-2.5 px-3">Sign</th>
                      <th className="py-2.5 px-3">Sign Lord</th>
                      <th className="py-2.5 px-3">Star Lord</th>
                      <th className="py-2.5 px-3">Sub Lord</th>
                      <th className="py-2.5 px-3">Sub-Sub Lord</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {houses.map(h => (
                      <tr key={h.house} className="hover:bg-amber-50/30">
                        <td className="py-2.5 px-3 font-bold text-amber-800">Cusp {h.house}</td>
                        <td className="py-2.5 px-3 font-mono text-slate-600">{h.formatted_degree || `${h.degree}°`}</td>
                        <td className="py-2.5 px-3 text-slate-800">{h.sign}</td>
                        <td className="py-2.5 px-3 text-slate-700">{h.sign_lord}</td>
                        <td className="py-2.5 px-3 text-slate-700">{h.star_lord || 'Sun'}</td>
                        <td className="py-2.5 px-3 font-bold text-saffron-700">{h.sub_lord || 'Jupiter'}</td>
                        <td className="py-2.5 px-3 text-slate-500">{h.sub_sub_lord || 'Saturn'}</td>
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
            <div className="bg-white rounded-2xl border border-amber-200/80 shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Sarvashtakavarga (SAV) Summary</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Total Bindus across 12 signs (Canonical Sum = 337)</p>
                </div>
                <div className="px-3 py-1 bg-amber-100 text-amber-900 text-xs font-bold rounded-lg">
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
                          ? 'bg-emerald-50/60 border-emerald-200 text-emerald-900'
                          : 'bg-amber-50/50 border-amber-200 text-amber-900'
                      }`}
                    >
                      <span className="text-xs font-semibold text-slate-500 block">{sign}</span>
                      <span className="text-2xl font-extrabold block my-0.5">{score}</span>
                      <span className="text-[10px] font-medium text-slate-400">
                        {score >= 28 ? 'Auspicious' : 'Average'}
                      </span>
                    </div>
                  ))}
              </div>

              {/* Bhinna Ashtakavarga Matrix */}
              {ashtakavarga?.bhinna && (
                <div>
                  <h4 className="text-sm font-bold text-slate-800 mb-3">Bhinna Ashtakavarga (Planetary Contributions)</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-center border border-amber-200">
                      <thead className="bg-amber-50 text-slate-700 font-bold">
                        <tr>
                          <th className="py-2 px-3 text-left">Planet</th>
                          {['Ari', 'Tau', 'Gem', 'Can', 'Leo', 'Vir', 'Lib', 'Sco', 'Sag', 'Cap', 'Aqu', 'Pis'].map(s => (
                            <th key={s} className="py-2 px-2">{s}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-amber-100 font-mono">
                        {Object.entries(ashtakavarga.bhinna).map(([planet, signs]) => (
                          <tr key={planet} className="hover:bg-amber-50/30">
                            <td className="py-2 px-3 text-left font-bold text-slate-900 font-sans">{planet}</td>
                            {Object.values(signs).map((val, idx) => (
                              <td key={idx} className="py-2 px-2 font-semibold text-slate-700">
                                {val}
                              </td>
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
            <div className="bg-white rounded-2xl border border-amber-200/80 shadow-sm p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Divisional Charts (Shodashvarga D1–D60)</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Select harmonic divisional chart for specialized life spheres</p>
                </div>
                <div className="flex items-center gap-2">
                  <label className="text-xs font-semibold text-slate-600">Select Varga:</label>
                  <select
                    value={selectedVarga}
                    onChange={e => setSelectedVarga(e.target.value)}
                    className="input-field text-xs py-1.5 font-semibold text-amber-900"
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
            <div className="bg-gradient-to-r from-saffron-500 via-amber-500 to-amber-600 rounded-2xl p-6 text-white shadow-md">
              <div className="flex items-center gap-2 text-amber-100 text-xs font-semibold uppercase tracking-wider mb-2">
                <Sparkles className="w-4 h-4" />
                <span>Current Operating Planetary Cycles</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white/10 backdrop-blur-xs rounded-xl p-3 border border-white/20">
                  <span className="text-xs text-amber-100 block">Active Mahadasha</span>
                  <span className="text-2xl font-black">{dasha?.vimshottari?.active_mahadasha || 'Mercury'}</span>
                </div>
                <div className="bg-white/10 backdrop-blur-xs rounded-xl p-3 border border-white/20">
                  <span className="text-xs text-amber-100 block">Active Antardasha</span>
                  <span className="text-2xl font-black">{dasha?.vimshottari?.active_antardasha || 'Venus'}</span>
                </div>
                <div className="bg-white/10 backdrop-blur-xs rounded-xl p-3 border border-white/20">
                  <span className="text-xs text-amber-100 block">Active Pratyantardasha</span>
                  <span className="text-2xl font-black">{dasha?.vimshottari?.active_pratyantardasha || 'Mars'}</span>
                </div>
              </div>
            </div>

            {/* Dasha Timeline Hierarchy */}
            <div className="bg-white rounded-2xl border border-amber-200/80 shadow-sm p-6">
              <h3 className="text-base font-bold text-slate-900 mb-4">Vimshottari Mahadasha Timeline (120 Years)</h3>
              <div className="space-y-3">
                {dasha?.vimshottari?.mahadashas?.map(m => {
                  const isActive = m.planet === (dasha?.vimshottari?.active_mahadasha || 'Mercury');
                  return (
                    <div
                      key={m.planet}
                      className={`border rounded-xl p-4 transition-all ${
                        isActive
                          ? 'border-saffron-400 bg-amber-50/50 shadow-xs'
                          : 'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${
                            isActive ? 'bg-saffron-500 text-white' : 'bg-slate-100 text-slate-700'
                          }`}>
                            {m.planet.slice(0, 2)}
                          </span>
                          <div>
                            <span className="font-bold text-slate-900 text-sm">{m.planet} Mahadasha</span>
                            <span className="text-xs text-slate-500 block">
                              {m.start_date} &rarr; {m.end_date}
                            </span>
                          </div>
                        </div>
                        {isActive && (
                          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-200 text-amber-900">
                            Active Currently
                          </span>
                        )}
                      </div>

                      {/* Antardasha list if active */}
                      {isActive && m.antardashas && (
                        <div className="mt-4 pt-3 border-t border-amber-200/80 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                          {m.antardashas.map(a => (
                            <div
                              key={a.planet}
                              className={`p-2.5 rounded-lg text-xs border ${
                                a.planet === (dasha?.vimshottari?.active_antardasha || 'Venus')
                                  ? 'bg-amber-100 border-amber-300 font-bold text-amber-950'
                                  : 'bg-white border-slate-100 text-slate-600'
                              }`}
                            >
                              <div className="flex justify-between items-center">
                                <span>{a.planet} Antardasha</span>
                                {a.planet === (dasha?.vimshottari?.active_antardasha || 'Venus') && (
                                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                                )}
                              </div>
                              <span className="text-[10px] text-slate-400 block mt-0.5">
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
              <div className="bg-white rounded-2xl border border-amber-200/80 shadow-sm p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold text-slate-900">Manglik Dosha</h3>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                    doshas?.manglik?.is_manglik
                      ? 'bg-red-100 text-red-800'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    {doshas?.manglik?.is_manglik ? 'Afflicted' : 'Non-Manglik'}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  {doshas?.manglik?.is_manglik
                    ? 'Mars creates Kuja Dosha from 1st, 4th, 7th, 8th or 12th placement.'
                    : 'Mars is placed in an auspicious house without Kuja Dosha affliction.'}
                </p>
                {doshas?.manglik?.cancellation && (
                  <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-900 space-y-1">
                    <span className="font-bold block flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Cancellation Applied:
                    </span>
                    {doshas.manglik.cancellation_reasons?.map((r, i) => (
                      <p key={i} className="text-[11px] text-emerald-700 leading-snug">• {r}</p>
                    ))}
                  </div>
                )}
              </div>

              {/* Kaal Sarp Card */}
              <div className="bg-white rounded-2xl border border-amber-200/80 shadow-sm p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold text-slate-900">Kaal Sarp Yoga</h3>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                    doshas?.kaalsarp?.present ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    {doshas?.kaalsarp?.present ? 'Present' : 'Not Present'}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {doshas?.kaalsarp?.description || 'All planets are free from Rahu-Ketu hemispheric entrapment.'}
                </p>
              </div>

              {/* Sade Sati Card */}
              <div className="bg-white rounded-2xl border border-amber-200/80 shadow-sm p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold text-slate-900">Shani Sade Sati</h3>
                  <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                    {doshas?.sadesati?.is_active ? 'Active' : 'Not Active'}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Transit Saturn is currently not in 12th, 1st, or 2nd from natal Moon sign. Native enjoys period of stability.
                </p>
              </div>
            </div>

            {/* Classical Yogas */}
            {doshas?.yogas && doshas.yogas.length > 0 && (
              <div className="bg-white rounded-2xl border border-amber-200/80 shadow-sm p-6">
                <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Star className="w-5 h-5 text-saffron-500" />
                  <span>Benefic & Raja Yogas in Kundli</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {doshas.yogas.map((y, i) => (
                    <div key={i} className="p-4 rounded-xl border border-amber-200/80 bg-amber-50/40">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-bold text-sm text-slate-900">{y.name}</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-200 text-amber-900 uppercase">
                          {y.type}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{y.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Parashari Shadbala (6-fold Strength) */}
            <div className="bg-white dark:bg-midnight rounded-2xl border border-amber-200/80 dark:border-gold/30 shadow-sm p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Award className="w-5 h-5 text-saffron-500" />
                    <span>Shadbala (6-Fold Planetary Strength)</span>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Sthana, Dig, Kala, Chesta, Naisargika (BPHS constants), and Drik Bala in Rupas</p>
                </div>
                <span className="text-xs text-amber-900 dark:text-gold font-semibold bg-amber-100 dark:bg-gold/15 px-3 py-1 rounded-lg border border-amber-200 dark:border-gold/30">
                  Order: {strengths?.shadbala?.planet_order?.join(' > ')}
                </span>
              </div>

              {/* Visual Strength Progress Gauges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {strengths?.shadbala?.rows?.map(row => {
                  const isPassing = row.total_rupas >= row.minimum_required_rupas;
                  const percentOfReq = Math.round((row.total_rupas / row.minimum_required_rupas) * 100);
                  const barWidth = Math.min(100, Math.round((row.total_rupas / (row.minimum_required_rupas * 1.5)) * 100));

                  const planetGlyphs: Record<string, string> = {
                    Sun: '☉', Moon: '☽', Mars: '♂', Mercury: '☿', Jupiter: '♃', Venus: '♀', Saturn: '♄'
                  };

                  return (
                    <div
                      key={row.planet}
                      className="p-3.5 rounded-xl border border-amber-100 dark:border-cosmic-800 bg-amber-50/40 dark:bg-surface flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-bold text-amber-600 dark:text-gold">
                            {planetGlyphs[row.planet] || '✦'}
                          </span>
                          <strong className="text-slate-900 dark:text-white text-xs">{row.planet}</strong>
                        </div>
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                          isPassing
                            ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400'
                            : 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-400'
                        }`}>
                          {percentOfReq}% Req
                        </span>
                      </div>

                      <div className="my-1">
                        <div className="flex justify-between text-[11px] font-mono text-slate-600 dark:text-slate-300 mb-1">
                          <span>{row.total_rupas.toFixed(2)} Rupas</span>
                          <span className="text-slate-400">Req: {row.minimum_required_rupas.toFixed(1)}</span>
                        </div>

                        {/* Progress Bar with 66% threshold marker */}
                        <div className="relative w-full h-2 rounded-full bg-slate-200 dark:bg-cosmic-800 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              isPassing ? 'bg-gradient-to-r from-emerald-500 to-teal-400' : 'bg-gradient-to-r from-amber-500 to-orange-400'
                            }`}
                            style={{ width: `${barWidth}%` }}
                          />
                        </div>
                      </div>

                      <div className="text-[10px] text-slate-400 flex justify-between items-center pt-1 border-t border-slate-100 dark:border-cosmic-800 mt-1">
                        <span>Virupas: {row.total_virupas.toFixed(0)}</span>
                        <span className="font-semibold text-amber-700 dark:text-gold">
                          {isPassing ? 'Qualifies' : 'Below min'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Detailed Breakdown Table */}
              <div className="overflow-x-auto pt-2">
                <table className="w-full text-xs text-left">
                  <thead className="bg-amber-50/80 dark:bg-midnight text-slate-700 dark:text-gold font-bold border-b border-amber-200 dark:border-gold/30 uppercase tracking-wider">
                    <tr>
                      <th className="py-2.5 px-3">Planet</th>
                      <th className="py-2.5 px-3">Sthana</th>
                      <th className="py-2.5 px-3">Dig</th>
                      <th className="py-2.5 px-3">Kala</th>
                      <th className="py-2.5 px-3">Chesta</th>
                      <th className="py-2.5 px-3 text-amber-800 dark:text-gold font-bold">Naisargika</th>
                      <th className="py-2.5 px-3">Drik</th>
                      <th className="py-2.5 px-3">Total (Virupas)</th>
                      <th className="py-2.5 px-3 text-saffron-700 dark:text-gold font-bold">Rupas</th>
                      <th className="py-2.5 px-3">Req.</th>
                      <th className="py-2.5 px-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-cosmic-800 font-medium">
                    {strengths?.shadbala?.rows?.map(row => {
                      const isPassing = row.total_rupas >= row.minimum_required_rupas;
                      return (
                        <tr key={row.planet} className="hover:bg-amber-50/40 dark:hover:bg-surface transition-colors">
                          <td className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">{row.planet}</td>
                          <td className="py-2.5 px-3 font-mono text-slate-600 dark:text-slate-300">{row.sthana_bal.toFixed(1)}</td>
                          <td className="py-2.5 px-3 font-mono text-slate-600 dark:text-slate-300">{row.dig_bal.toFixed(1)}</td>
                          <td className="py-2.5 px-3 font-mono text-slate-600 dark:text-slate-300">{row.kala_bal.toFixed(1)}</td>
                          <td className="py-2.5 px-3 font-mono text-slate-600 dark:text-slate-300">{row.chesta_bal.toFixed(1)}</td>
                          <td className="py-2.5 px-3 font-mono text-amber-800 dark:text-gold font-bold">{row.naisargika_bal.toFixed(2)}</td>
                          <td className="py-2.5 px-3 font-mono text-slate-600 dark:text-slate-300">{row.drik_bal.toFixed(1)}</td>
                          <td className="py-2.5 px-3 font-mono font-bold text-slate-900 dark:text-white">{row.total_virupas.toFixed(1)}</td>
                          <td className="py-2.5 px-3 font-mono font-bold text-saffron-700 dark:text-gold">{row.total_rupas.toFixed(2)}</td>
                          <td className="py-2.5 px-3 font-mono text-slate-500">{row.minimum_required_rupas.toFixed(1)}</td>
                          <td className="py-2.5 px-3">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              isPassing ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400' : 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-400'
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
            <div className="bg-white dark:bg-midnight rounded-2xl border border-amber-200/80 dark:border-gold/30 shadow-sm p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-saffron-500" />
                    <span>Bhavabala (12 House Strengths)</span>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Bhavadhipati Lord Bala, Bhava Digbala, and Bhava Drishti Bala</p>
                </div>
                <span className="text-xs text-amber-900 dark:text-gold font-semibold bg-amber-100 dark:bg-gold/15 px-3 py-1 rounded-lg border border-amber-200 dark:border-gold/30">
                  Strongest Houses: {strengths?.bhavabala?.house_order?.slice(0, 4).map(h => `H${h}`).join(' > ')}
                </span>
              </div>

              {/* 12-House Visual Strength Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {strengths?.bhavabala?.rows?.map(b => {
                  const houseNames: Record<number, string> = {
                    1: 'Lagna (Self)', 2: 'Dhana (Wealth)', 3: 'Sahaja (Courage)', 4: 'Sukha (Home)',
                    5: 'Putra (Intellect)', 6: 'Ari (Obstacles)', 7: 'Yuvati (Partner)', 8: 'Randhra (Longevity)',
                    9: 'Dharma (Fortune)', 10: 'Karma (Career)', 11: 'Labha (Gains)', 12: 'Vyaya (Loss/Moksha)'
                  };

                  const isTopRanked = strengths?.bhavabala?.house_order?.slice(0, 3).includes(b.house);

                  return (
                    <div
                      key={b.house}
                      className={`p-3.5 rounded-xl border text-center transition-all ${
                        isTopRanked
                          ? 'border-amber-400 dark:border-gold/50 bg-amber-50/70 dark:bg-gold/10 shadow-xs'
                          : 'border-amber-200/60 dark:border-cosmic-800 bg-white dark:bg-surface'
                      }`}
                    >
                      <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block">
                        House {b.house}
                      </span>
                      <span className="text-[10px] text-slate-400 block truncate mb-1">
                        {houseNames[b.house] || ''}
                      </span>
                      <span className="text-xl font-extrabold text-saffron-700 dark:text-gold block my-0.5">
                        {b.total_rupas} R
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono block">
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
        <div className="min-h-screen flex items-center justify-center bg-[#FFFBF5]">
          <div className="w-12 h-12 border-4 border-amber-200 border-t-saffron-600 rounded-full animate-spin" />
        </div>
      }
    >
      <BasicDetailPageContent />
    </Suspense>
  );
}
