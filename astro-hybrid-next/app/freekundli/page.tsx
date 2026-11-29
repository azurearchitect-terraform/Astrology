'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Sparkles,
  Calendar,
  Clock,
  User,
  Sliders,
  ChevronDown,
  ChevronUp,
  MapPin,
  Compass,
  ArrowRight,
  Moon,
  Sun,
  Wind,
} from 'lucide-react';
import Navbar from '../../components/layout/navbar';
import CityAutocomplete from '../../components/CityAutocomplete';
import { findCityOrFallback, City } from '../../lib/cities';

export default function FreeKundliPage() {
  const router = useRouter();

  // Form State
  const [name, setName] = useState('');
  const [gender, setGender] = useState<'male' | 'female' | 'other'>('male');
  const [birthDate, setBirthDate] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [city, setCity] = useState('');
  const [cityData, setCityData] = useState<City>(findCityOrFallback('Surat'));

  // Collapsible Engine Config State
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [ayanamsa, setAyanamsa] = useState('Lahiri');
  const [houseSystem, setHouseSystem] = useState('Placidus');
  const [nodeCalc, setNodeCalc] = useState('True');
  const [customLat, setCustomLat] = useState('21.2095');
  const [customLon, setCustomLon] = useState('72.8317');
  const [customTz, setCustomTz] = useState('Asia/Kolkata');

  // Form validation errors
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitting, setSubmitting] = useState(false);

  // Fill Demo (Surat - 16/12/1989 09:20 AM) Helper
  const handleFillDemo = () => {
    const surat = findCityOrFallback('Surat');
    setName('Harnish Jariwala');
    setGender('male');
    setBirthDate('1989-12-16');
    setBirthTime('09:20');
    setCity('Surat');
    setCityData(surat);
    setCustomLat(surat.lat.toString());
    setCustomLon(surat.lon.toString());
    setCustomTz(surat.timezone);
    setErrors({});
  };

  const handleCityChange = (cityName: string, data: City) => {
    setCity(cityName);
    setCityData(data);
    setCustomLat(data.lat.toString());
    setCustomLon(data.lon.toString());
    setCustomTz(data.timezone);
    if (errors.city) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.city;
        return next;
      });
    }
  };

  const validate = (): boolean => {
    const err: { [key: string]: string } = {};

    if (!name.trim()) {
      err.name = 'Full name is required';
    }

    if (!birthDate) {
      err.birthDate = 'Date of birth is required';
    } else {
      const d = new Date(birthDate);
      if (isNaN(d.getTime()) || d.getFullYear() < 1900 || d.getFullYear() > 2100) {
        err.birthDate = 'Valid date between 1900 and 2100 required';
      }
    }

    if (!birthTime) {
      err.birthTime = 'Time of birth is required (HH:MM)';
    }

    if (!city.trim() && !cityData.name) {
      err.city = 'Birth city or location is required';
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);

    const [year, month, day] = birthDate.split('-').map(Number);
    const [hour, minute] = birthTime.split(':').map(Number);

    const lat = parseFloat(customLat) || cityData.lat || 21.2095;
    const lon = parseFloat(customLon) || cityData.lon || 72.8317;
    const tz = customTz || cityData.timezone || 'Asia/Kolkata';

    const queryParams = new URLSearchParams({
      name: name.trim() || 'Harnish Jariwala',
      gender,
      year: year.toString(),
      month: month.toString(),
      day: day.toString(),
      hour: hour.toString(),
      minute: minute.toString(),
      city: city.trim() || cityData.name,
      lat: lat.toString(),
      lon: lon.toString(),
      tz,
      ayanamsa,
      houseSystem,
      nodeCalc,
    });

    router.push(`/freekundli/basic-detail?${queryParams.toString()}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#080B18] text-[#F1E9D8] font-sans antialiased selection:bg-gold-400 selection:text-ink-950">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 sm:px-8 lg:px-12 py-20 sm:py-28">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-gold-400/10 blur-[128px]" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-purple-400/10 blur-[128px]" />
        </div>

        <div className="max-w-5xl mx-auto text-center">
          <span className="kicker inline-block mb-4">
            Pillar I • Classical Astrology
          </span>
          <h1 className="cormorant text-3xl sm:text-5xl lg:text-6xl font-light text-soft tracking-tight leading-tight mb-6">
            Janam Kundli &amp;<br />
            <span className="italic text-gold-300">Sacred Birth Chart</span>
          </h1>
          <p className="inter text-base sm:text-lg text-slate-400 max-w-2xl mx-auto font-light leading-relaxed mb-10">
            Enter your exact birth details for Swiss Ephemeris calculations, Shadbala analysis,
            and a complete Vedic horoscope report prepared under authentic astrological timing.
          </p>

          {/* Quick Demo Fill Button */}
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={handleFillDemo}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-xl border border-gold-muted bg-transparent text-gold-400 inter text-xs font-medium uppercase tracking-wider hover:text-gold-300 hover:border-gold-strong transition-colors"
            >
              <Sparkles className="w-3 h-3 text-gold-400" />
              <span>Fill Demo (Surat • 16/12/1989 • 09:20)</span>
            </button>
          </div>
        </div>
      </section>

      {/* Kundli Calculator Form */}
      <section className="px-6 sm:px-8 lg:px-12 pb-32">
        <div className="max-w-3xl mx-auto">
          {/* Premium Form Panel */}
          <div className="relative rounded-3xl border border-gold-muted/50 bg-surface/60 backdrop-blur-xl p-1 sm:p-0 shadow-luxury">
            {/* Top decorative accent */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-400 to-transparent" />

            <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-8">
              {/* Header */}
              <div className="mb-6 text-center">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <Compass className="w-4 h-4 text-gold-400" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gold-300 bg-gold-300/10 px-3 py-1 rounded-full border border-gold-muted/30">
                    Birth Chart Calculator
                  </span>
                </div>
                <h2 className="cormorant text-xl sm:text-2xl font-light text-soft mb-2 tracking-tight">
                  Your Birth Details
                </h2>
                <p className="inter text-xs text-slate-500 font-light uppercase tracking-wider">
                  Precise coordinates for accurate chart calculation
                </p>
              </div>

              {/* Name Input */}
              <div className="space-y-2">
                <label className="inter text-[10px] font-medium text-slate-500 uppercase tracking-wider">
                  Full Name <span className="text-gold-400">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                    <User className="w-4 h-4 text-slate-500" />
                  </div>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) {
                        setErrors((prev) => {
                          const next = { ...prev };
                          delete next.name;
                          return next;
                        });
                      }
                    }}
                    placeholder="Enter full name"
                    className={`w-full pl-10 py-3.5 rounded-xl border bg-[rgba(2,6,10,0.6)] text-soft inter text-sm font-light placeholder-slate-400/80 focus:outline-none focus:border-gold-strong focus:bg-surface transition-colors caret-gold-400 ${
                      errors.name ? 'border-red-500/50' : 'border-gold-muted'
                    }`}
                  />
                </div>
                {errors.name && (
                  <p className="inter text-[10px] text-red-400 font-light mt-1">{errors.name}</p>
                )}
              </div>

              {/* Gender Toggle */}
              <div className="space-y-2">
                <label className="inter text-[10px] font-medium text-slate-500 uppercase tracking-wider">
                  Gender <span className="text-gold-400">*</span>
                </label>
                <div className="grid grid-cols-3 gap-2 p-1 rounded-xl border border-gold-muted bg-surface/30">
                  {[
                    { id: 'male', label: 'Male' },
                    { id: 'female', label: 'Female' },
                    { id: 'other', label: 'Other' },
                  ].map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setGender(g.id as any)}
                      className={`py-2.5 rounded-lg text-xs font-medium transition-all ${
                        gender === g.id
                          ? 'bg-gold-300/15 text-gold-300 border border-gold-strong shadow-luxury'
                          : 'text-slate-500 hover:text-gold-300 hover:bg-gold-300/5'
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Date & Time Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="inter text-[10px] font-medium text-slate-500 uppercase tracking-wider">
                    Date of Birth <span className="text-gold-400">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                      <Calendar className="w-4 h-4 text-slate-500" />
                    </div>
                    <input
                      type="date"
                      value={birthDate}
                      onChange={(e) => {
                        setBirthDate(e.target.value);
                        if (errors.birthDate) {
                          setErrors((prev) => {
                            const next = { ...prev };
                            delete next.birthDate;
                            return next;
                          });
                        }
                      }}
                      className={`w-full pl-10 py-3.5 rounded-xl border bg-[rgba(2,6,10,0.6)] text-soft inter text-sm font-light placeholder-slate-400/80 focus:outline-none focus:border-gold-strong focus:bg-surface transition-colors caret-gold-400 ${
                        errors.birthDate ? 'border-red-500/50' : 'border-gold-muted'
                      }`}
                    />
                  </div>
                  {errors.birthDate && (
                    <p className="inter text-[10px] text-red-400 font-light mt-1">{errors.birthDate}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="inter text-[10px] font-medium text-slate-500 uppercase tracking-wider">
                    Time of Birth <span className="text-gold-400">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                      <Clock className="w-4 h-4 text-slate-500" />
                    </div>
                    <input
                      type="time"
                      value={birthTime}
                      onChange={(e) => {
                        setBirthTime(e.target.value);
                        if (errors.birthTime) {
                          setErrors((prev) => {
                            const next = { ...prev };
                            delete next.birthTime;
                            return next;
                          });
                        }
                      }}
                      className={`w-full pl-10 py-3.5 rounded-xl border bg-[rgba(2,6,10,0.6)] text-soft inter text-sm font-light placeholder-slate-400/80 focus:outline-none focus:border-gold-strong focus:bg-surface transition-colors caret-gold-400 ${
                        errors.birthTime ? 'border-red-500/50' : 'border-gold-muted'
                      }`}
                    />
                  </div>
                  {errors.birthTime && (
                    <p className="inter text-[10px] text-red-400 font-light mt-1">{errors.birthTime}</p>
                  )}
                </div>
              </div>

              {/* Birth City */}
              <div className="space-y-2">
                <div className="flex items-center justify-between mb-1.5">
                  <label className="inter text-[10px] font-medium text-slate-500 uppercase tracking-wider">
                    Birth City <span className="text-gold-400">*</span>
                  </label>
                  {cityData && (
                    <span className="inter text-[10px] text-gold-400 font-mono">
                      {cityData.lat.toFixed(2)}°N, {cityData.lon.toFixed(2)}°E
                    </span>
                  )}
                </div>
                <div className="relative">
                  <CityAutocomplete
                    value={city}
                    onChange={handleCityChange}
                    error={errors.city}
                    placeholder="Type city name (e.g. Surat, Ahmedabad, Mumbai, London)..."
                  />
                </div>
                {errors.city && (
                  <p className="inter text-[10px] text-red-400 font-light mt-1">{errors.city}</p>
                )}
              </div>

              {/* Collapsible Advanced Settings */}
              <div className="border border-gold-muted rounded-xl overflow-hidden bg-surface/30">
                <button
                  type="button"
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="w-full px-4 py-3 flex items-center justify-between text-xs font-medium text-slate-500 hover:text-gold-300 hover:bg-gold-300/5 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Sliders className="w-4 h-4 text-slate-500 group-hover:text-gold-400 transition-colors" />
                    <span>Advanced Ephemeris & Coordinate Overrides</span>
                  </div>
                  {showAdvanced ? (
                    <ChevronUp className="w-4 h-4 text-slate-500" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-500" />
                  )}
                </button>

                {showAdvanced && (
                  <div className="p-4 pt-2 space-y-4 border-t border-gold-muted">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="inter text-[10px] font-medium text-slate-500 uppercase tracking-wider mb-1">
                          Ayanamsa
                        </label>
                        <select
                          value={ayanamsa}
                          onChange={(e) => setAyanamsa(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-gold-muted bg-[rgba(2,6,10,0.6)] text-slate-400 inter text-xs font-light focus:outline-none focus:border-gold-strong transition-colors appearance-none caret-gold-400"
                        >
                          <option value="Lahiri">Lahiri (Chitra Paksha)</option>
                          <option value="Raman">B.V. Raman</option>
                          <option value="Krishnamurti">KP (Krishnamurti)</option>
                          <option value="Yukteshwar">Yukteshwar</option>
                          <option value="True_Citra">True Chitra</option>
                        </select>
                      </div>

                      <div>
                        <label className="inter text-[10px] font-medium text-slate-500 uppercase tracking-wider mb-1">
                          House System
                        </label>
                        <select
                          value={houseSystem}
                          onChange={(e) => setHouseSystem(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-gold-muted bg-[rgba(2,6,10,0.6)] text-slate-400 inter text-xs font-light focus:outline-none focus:border-gold-strong transition-colors appearance-none caret-gold-400"
                        >
                          <option value="Placidus">Placidus (KP Standard)</option>
                          <option value="Equal">Equal House (30° Bhava)</option>
                          <option value="Sripati">Sripati / Porphyry</option>
                          <option value="Koch">Koch</option>
                        </select>
                      </div>

                      <div>
                        <label className="inter text-[10px] font-medium text-slate-500 uppercase tracking-wider mb-1">
                          Rahu/Ketu Node
                        </label>
                        <select
                          value={nodeCalc}
                          onChange={(e) => setNodeCalc(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-gold-muted bg-[rgba(2,6,10,0.6)] text-slate-400 inter text-xs font-light focus:outline-none focus:border-gold-strong transition-colors appearance-none caret-gold-400"
                        >
                          <option value="True">True Node (Oscillating)</option>
                          <option value="Mean">Mean Node (Average)</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3 pt-2 border-t border-gold-muted/50">
                      <div>
                        <label className="inter text-[10px] font-medium text-slate-500 uppercase tracking-wider mb-1">
                          Latitude (°N)
                        </label>
                        <input
                          type="text"
                          value={customLat}
                          onChange={(e) => setCustomLat(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-gold-muted bg-[rgba(2,6,10,0.6)] text-slate-400 inter text-xs font-mono focus:outline-none focus:border-gold-strong transition-colors caret-gold-400"
                        />
                      </div>
                      <div>
                        <label className="inter text-[10px] font-medium text-slate-500 uppercase tracking-wider mb-1">
                          Longitude (°E)
                        </label>
                        <input
                          type="text"
                          value={customLon}
                          onChange={(e) => setCustomLon(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-gold-muted bg-[rgba(2,6,10,0.6)] text-slate-400 inter text-xs font-mono focus:outline-none focus:border-gold-strong transition-colors caret-gold-400"
                        />
                      </div>
                      <div>
                        <label className="inter text-[10px] font-medium text-slate-500 uppercase tracking-wider mb-1">
                          IANA Timezone
                        </label>
                        <input
                          type="text"
                          value={customTz}
                          onChange={(e) => setCustomTz(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-gold-muted bg-[rgba(2,6,10,0.6)] text-slate-400 inter text-xs font-mono focus:outline-none focus:border-gold-strong transition-colors caret-gold-400"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Submit CTA Button - Premium Gradient */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 rounded-xl border border-gold-strong bg-gradient-to-r from-gold-400/10 via-transparent to-gold-400/10 text-gold-300 inter text-xs font-medium uppercase tracking-wider shadow-luxury hover:bg-gold-400/20 hover:text-gold-500 hover:border-gold-strong transition-colors disabled:opacity-50 disabled:cursor-not-allowed caret-gold-400"
              >
                {submitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-gold-300 border-t-transparent rounded-full animate-spin" />
                    <span>Calculating Vedic Ephemeris...</span>
                  </>
                ) : (
                  <>
                    <Compass className="w-4 h-4" />
                    <span>Generate Free Kundli Report</span>
                    <ArrowRight className="w-3 h-3 ml-1" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
