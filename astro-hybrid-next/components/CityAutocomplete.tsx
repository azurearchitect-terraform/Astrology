'use client';

import React, { useState, useRef, useEffect } from 'react';
import { MapPin, Search, Check, ChevronDown, X } from 'lucide-react';
import { City, POPULAR_CITIES, findCityOrFallback } from '../lib/cities';

interface CityAutocompleteProps {
  value: string;
  onChange: (cityName: string, cityData: City) => void;
  error?: string;
  placeholder?: string;
}

export default function CityAutocomplete({
  value,
  onChange,
  error,
  placeholder = 'Start typing a city',
}: CityAutocompleteProps) {
  const [query, setQuery] = useState(value || '');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [autoLocating, setAutoLocating] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Sync internal query if value prop changes externally (e.g. Fill Demo)
  useEffect(() => {
    setQuery(value || '');
  }, [value]);

  // Auto-fetch user's location on mount
  useEffect(() => {
    if (!navigator.geolocation) return;
    setAutoLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const closest = findClosestCity(latitude, longitude);
        setQuery(closest.name);
        onChange(closest.name, closest);
        setAutoLocating(false);
      },
      () => {
        setAutoLocating(false);
      },
      { enableHighAccuracy: false, timeout: 5000 },
    );
  }, []);

  // Filter cities based on query
  const filteredCities = query.trim()
    ? POPULAR_CITIES.filter(
        c =>
          c.name.toLowerCase().includes(query.toLowerCase()) ||
          c.state.toLowerCase().includes(query.toLowerCase()) ||
          c.country.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 8)
    : POPULAR_CITIES.slice(0, 8);

  // Find closest city from lat/lng
  const findClosestCity = (lat: number, lng: number): City => {
    let closest = POPULAR_CITIES[0];
    let minDist = Infinity;
    for (const c of POPULAR_CITIES) {
      const d = Math.sqrt((c.lat - lat) ** 2 + (c.lon - lng) ** 2);
      if (d < minDist) {
        minDist = d;
        closest = c;
      }
    }
    return closest;
  };

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        if (query.trim()) {
          const resolved = findCityOrFallback(query);
          onChange(resolved.name, resolved);
        }
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [query, onChange]);

  const handleSelect = (city: City) => {
    setQuery(city.name);
    onChange(city.name, city);
    setIsOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen) {
      if (e.key === 'ArrowDown' || e.key === 'Enter') {
        setIsOpen(true);
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredCities.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredCities.length) % filteredCities.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredCities[selectedIndex]) {
        handleSelect(filteredCities[selectedIndex]);
      } else if (query.trim()) {
        const resolved = findCityOrFallback(query);
        handleSelect(resolved);
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const handleClear = () => {
    setQuery('');
    const fallback = findCityOrFallback('');
    onChange('', fallback);
    inputRef.current?.focus();
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
          <MapPin className="w-4 h-4 text-slate-500" />
        </div>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
            setSelectedIndex(0);
            const resolved = findCityOrFallback(e.target.value);
            onChange(e.target.value, resolved);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={`w-full pl-10 pr-16 py-3.5 rounded-xl border bg-surface/90 backdrop-blur-sm text-soft inter text-sm font-light placeholder-slate-600/60 focus:outline-none focus:border-gold-strong focus:bg-surface transition-colors caret-gold-400 ${
            error ? 'border-red-500/50' : 'border-gold-muted'
          }`}
          autoComplete="off"
        />
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center gap-1.5">
          {query && (
            <button
              type="button"
              onClick={handleClear}
              className="p-1 text-slate-500 hover:text-gold-300 rounded-full hover:bg-gold-400/10 transition-colors"
            >
              <X className="w-4 h-4 text-slate-500" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="p-1 text-slate-500 hover:text-gold-300 rounded-full hover:bg-gold-400/10 transition-colors"
          >
            <ChevronDown className="w-4 h-4 text-slate-500" />
          </button>
        </div>
      </div>

      {error && (
        <p className="inter text-[10px] text-red-400 font-light mt-1 flex items-center gap-1">
          {error}
        </p>
      )}

      {/* Dropdown menu - solid color background */}
      {isOpen && (
        <div className="absolute z-50 left-0 right-0 mt-1.5 rounded-xl border border-gold-muted bg-surface/95 backdrop-blur-md shadow-luxury overflow-hidden max-h-64 overflow-y-auto">
          <div className="px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-gold-300 bg-gold-400/10 border-b border-gold-muted/30 flex justify-between items-center">
            <span>{query.trim() ? 'Matching Cities' : 'Popular Cities'}</span>
            <span className="text-gold-400 font-medium">Auto-populates Lat/Lon/TZ</span>
          </div>
          {filteredCities.length > 0 ? (
            filteredCities.map((city, idx) => {
              const isSelected = selectedIndex === idx;
              return (
                <div
                  key={`${city.name}-${city.state}-${city.country}`}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    handleSelect(city);
                  }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`px-4 py-2.5 cursor-pointer flex items-center justify-between text-[10px] transition-colors border-b border-gold-muted/30 last:border-b-0 ${
                    isSelected
                      ? 'bg-gold-400/10 text-gold-300 border-gold-strong'
                      : 'text-slate-500 hover:text-gold-300 hover:bg-gold-400/5 hover:border-gold-strong'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <MapPin className={`w-4 h-4 ${isSelected ? 'text-gold-400' : 'text-slate-500'}`} />
                    <div>
                      <span className="font-medium text-soft">{city.name}</span>
                      <span className="text-xs text-slate-500 ml-1.5 font-light">
                        {city.state}, {city.country}
                      </span>
                    </div>
                  </div>
                  <div className="text-[11px] text-slate-500 font-mono flex items-center gap-2">
                    <span>{city.lat.toFixed(2)}°N, {city.lon.toFixed(2)}°E</span>
                    {city.name.toLowerCase() === query.trim().toLowerCase() && (
                      <Check className="w-3.5 h-3.5 text-gold-400" />
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <div
              className="px-4 py-3 text-sm text-slate-500 font-light cursor-pointer hover:bg-gold-400/5 hover:text-gold-300 transition-colors"
              onMouseDown={(e) => {
                e.preventDefault();
                const custom = findCityOrFallback(query);
                handleSelect(custom);
              }}
            >
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-slate-500" />
                <span>Use custom location: <strong className="text-gold-300 font-bold">"{query}"</strong></span>
              </div>
              <p className="text-xs text-slate-500 font-light mt-1 pl-6">
                Coordinates will default to Indian standard or can be adjusted in engine settings.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
