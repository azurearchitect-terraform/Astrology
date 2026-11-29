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
  CheckCircle2,
  Compass,
  ArrowRight,
  ShieldAlert
} from 'lucide-react';
import Navbar from '../../components/Navbar';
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
      setErrors(prev => {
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
    <div className="min-h-screen flex flex-col bg-[#FFFBF5]">
      <Navbar />

      <main className="flex-1 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 border border-amber-200 text-amber-900 text-xs font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5 text-saffron-600" />
              <span>Free Janam Kundli Calculator</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Get Your Vedic Birth Chart
            </h1>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Enter your exact birth details for Swiss Ephemeris calculations, Shadbala, and 7-tab Astrotalk report.
            </p>

            {/* Quick Demo Fill Button */}
            <div className="mt-4 flex justify-center">
              <button
                type="button"
                onClick={handleFillDemo}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-amber-900 bg-amber-100 hover:bg-amber-200 border border-amber-300 transition-all shadow-xs"
              >
                <Sparkles className="w-3.5 h-3.5 text-saffron-600" />
                <span>Fill Demo (Surat - 16/12/1989 09:20 AM)</span>
              </button>
            </div>
          </div>

          {/* Form Card */}
          <div className="bg-white rounded-2xl border border-amber-200/80 shadow-card p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Input */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <User className="w-5 h-5" />
                  </div>
                  <input
                    type="text"
                    value={name}
                    onChange={e => {
                      setName(e.target.value);
                      if (errors.name) {
                        setErrors(prev => {
                          const next = { ...prev };
                          delete next.name;
                          return next;
                        });
                      }
                    }}
                    placeholder="Enter full name"
                    className={`input-field pl-11 ${errors.name ? 'border-red-400 focus:ring-red-400/30' : ''}`}
                  />
                </div>
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>

              {/* Segmented Gender Toggle (Male, Female, Other - Zero Duplicates) */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                  Gender <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-3 gap-2 p-1 bg-amber-50/70 rounded-xl border border-amber-200/80">
                  <button
                    type="button"
                    onClick={() => setGender('male')}
                    className={`py-2 px-4 rounded-lg text-sm font-semibold transition-all ${
                      gender === 'male'
                        ? 'bg-gradient-to-r from-saffron-500 to-amber-500 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                    }`}
                  >
                    Male
                  </button>
                  <button
                    type="button"
                    onClick={() => setGender('female')}
                    className={`py-2 px-4 rounded-lg text-sm font-semibold transition-all ${
                      gender === 'female'
                        ? 'bg-gradient-to-r from-saffron-500 to-amber-500 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                    }`}
                  >
                    Female
                  </button>
                  <button
                    type="button"
                    onClick={() => setGender('other')}
                    className={`py-2 px-4 rounded-lg text-sm font-semibold transition-all ${
                      gender === 'other'
                        ? 'bg-gradient-to-r from-saffron-500 to-amber-500 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                    }`}
                  >
                    Other
                  </button>
                </div>
              </div>

              {/* Date & Time Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                    Date of Birth <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <input
                      type="date"
                      value={birthDate}
                      onChange={e => {
                        setBirthDate(e.target.value);
                        if (errors.birthDate) {
                          setErrors(prev => {
                            const next = { ...prev };
                            delete next.birthDate;
                            return next;
                          });
                        }
                      }}
                      className={`input-field pl-11 ${errors.birthDate ? 'border-red-400 focus:ring-red-400/30' : ''}`}
                    />
                  </div>
                  {errors.birthDate && <p className="text-red-500 text-xs mt-1">{errors.birthDate}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                    Time of Birth <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Clock className="w-5 h-5" />
                    </div>
                    <input
                      type="time"
                      value={birthTime}
                      onChange={e => {
                        setBirthTime(e.target.value);
                        if (errors.birthTime) {
                          setErrors(prev => {
                            const next = { ...prev };
                            delete next.birthTime;
                            return next;
                          });
                        }
                      }}
                      className={`input-field pl-11 ${errors.birthTime ? 'border-red-400 focus:ring-red-400/30' : ''}`}
                    />
                  </div>
                  {errors.birthTime && <p className="text-red-500 text-xs mt-1">{errors.birthTime}</p>}
                </div>
              </div>

              {/* Birth City Autocomplete Combobox */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Birth City / Place of Birth <span className="text-red-500">*</span>
                  </label>
                  {cityData && (
                    <span className="text-[11px] text-amber-800 font-mono">
                      {cityData.lat.toFixed(2)}°N, {cityData.lon.toFixed(2)}°E ({cityData.timezone})
                    </span>
                  )}
                </div>

                <CityAutocomplete
                  value={city}
                  onChange={handleCityChange}
                  error={errors.city}
                  placeholder="Type city name (e.g. Surat, Ahmedabad, Mumbai, London)..."
                />
              </div>

              {/* Collapsible Advanced Settings */}
              <div className="border border-amber-200/70 rounded-xl overflow-hidden bg-amber-50/30">
                <button
                  type="button"
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="w-full px-4 py-3 flex items-center justify-between text-xs font-semibold text-slate-700 hover:bg-amber-100/50 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Sliders className="w-4 h-4 text-saffron-600" />
                    <span>Advanced Ephemeris & Coordinate Overrides</span>
                  </div>
                  {showAdvanced ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>

                {showAdvanced && (
                  <div className="p-4 pt-2 space-y-4 border-t border-amber-200/60 bg-white">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] font-medium text-slate-600 mb-1">Ayanamsa</label>
                        <select
                          value={ayanamsa}
                          onChange={e => setAyanamsa(e.target.value)}
                          className="input-field text-xs py-1.5"
                        >
                          <option value="Lahiri">Lahiri (Chitra Paksha)</option>
                          <option value="Raman">B.V. Raman</option>
                          <option value="Krishnamurti">KP (Krishnamurti)</option>
                          <option value="Yukteshwar">Yukteshwar</option>
                          <option value="True_Citra">True Chitra</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-medium text-slate-600 mb-1">House System</label>
                        <select
                          value={houseSystem}
                          onChange={e => setHouseSystem(e.target.value)}
                          className="input-field text-xs py-1.5"
                        >
                          <option value="Placidus">Placidus (KP Standard)</option>
                          <option value="Equal">Equal House (30° Bhava)</option>
                          <option value="Sripati">Sripati / Porphyry</option>
                          <option value="Koch">Koch</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-medium text-slate-600 mb-1">Rahu/Ketu Node</label>
                        <select
                          value={nodeCalc}
                          onChange={e => setNodeCalc(e.target.value)}
                          className="input-field text-xs py-1.5"
                        >
                          <option value="True">True Node (Oscillating)</option>
                          <option value="Mean">Mean Node (Average)</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3 pt-2 border-t border-slate-100">
                      <div>
                        <label className="block text-[11px] font-medium text-slate-600 mb-1">Latitude (°N)</label>
                        <input
                          type="text"
                          value={customLat}
                          onChange={e => setCustomLat(e.target.value)}
                          className="input-field text-xs py-1.5 font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-slate-600 mb-1">Longitude (°E)</label>
                        <input
                          type="text"
                          value={customLon}
                          onChange={e => setCustomLon(e.target.value)}
                          className="input-field text-xs py-1.5 font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-slate-600 mb-1">IANA Timezone</label>
                        <input
                          type="text"
                          value={customTz}
                          onChange={e => setCustomTz(e.target.value)}
                          className="input-field text-xs py-1.5 font-mono"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Submit CTA Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center gap-2.5 py-4 px-6 rounded-xl text-base font-bold text-white bg-gradient-to-r from-saffron-500 via-amber-500 to-amber-600 hover:from-saffron-600 hover:to-amber-700 shadow-md shadow-amber-500/25 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-75"
              >
                {submitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Calculating Vedic Ephemeris...</span>
                  </>
                ) : (
                  <>
                    <Compass className="w-5 h-5" />
                    <span>Generate Free Kundli Report</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
