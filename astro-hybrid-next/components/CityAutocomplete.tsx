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
  placeholder = 'Search birth city (e.g., Surat, Mumbai, London)...',
}: CityAutocompleteProps) {
  const [query, setQuery] = useState(value || '');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Sync internal query if value prop changes externally (e.g. Fill Demo)
  useEffect(() => {
    setQuery(value || '');
  }, [value]);

  // Filter cities based on query
  const filteredCities = query.trim()
    ? POPULAR_CITIES.filter(
        c =>
          c.name.toLowerCase().includes(query.toLowerCase()) ||
          c.state.toLowerCase().includes(query.toLowerCase()) ||
          c.country.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 8)
    : POPULAR_CITIES.slice(0, 8);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        // On blur, auto-resolve city if text exists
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
      setSelectedIndex(prev => (prev + 1) % filteredCities.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + filteredCities.length) % filteredCities.length);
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
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-amber-500">
          <MapPin className="w-5 h-5 text-saffron-500" />
        </div>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={e => {
            setQuery(e.target.value);
            setIsOpen(true);
            setSelectedIndex(0);
            const resolved = findCityOrFallback(e.target.value);
            onChange(e.target.value, resolved);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={`input-field pl-11 pr-16 ${
            error ? 'border-red-400 focus:ring-red-400/30' : ''
          }`}
          autoComplete="off"
        />
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center gap-1.5">
          {query && (
            <button
              type="button"
              onClick={handleClear}
              className="p-1 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="p-1 text-amber-600/70 hover:text-amber-700"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>

      {error && (
        <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
          <span>{error}</span>
        </p>
      )}

      {/* Dropdown menu */}
      {isOpen && (
        <div className="absolute z-50 left-0 right-0 mt-1.5 bg-white dark:bg-cosmic-900 rounded-xl border border-amber-200/70 dark:border-cosmic-700 shadow-xl overflow-hidden max-h-64 overflow-y-auto">
          <div className="px-3 py-2 text-[11px] font-semibold text-slate-400 uppercase tracking-wider bg-amber-50/60 dark:bg-cosmic-800/50 border-b border-amber-100 dark:border-cosmic-800 flex justify-between items-center">
            <span>{query.trim() ? 'Matching Cities' : 'Popular Cities'}</span>
            <span className="text-amber-700 dark:text-amber-400 font-medium">Auto-populates Lat/Lon/TZ</span>
          </div>
          {filteredCities.length > 0 ? (
            filteredCities.map((city, idx) => {
              const isSelected = selectedIndex === idx;
              return (
                <div
                  key={`${city.name}-${city.state}-${city.country}`}
                  onMouseDown={e => {
                    e.preventDefault();
                    handleSelect(city);
                  }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`px-4 py-2.5 cursor-pointer flex items-center justify-between text-sm transition-colors border-b border-slate-50 dark:border-cosmic-800/40 last:border-b-0 ${
                    isSelected
                      ? 'bg-amber-50 dark:bg-cosmic-800/80 text-amber-900 dark:text-amber-200'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-amber-50/50'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <MapPin className={`w-4 h-4 ${isSelected ? 'text-saffron-600' : 'text-slate-400'}`} />
                    <div>
                      <span className="font-medium">{city.name}</span>
                      <span className="text-xs text-slate-400 ml-1.5">
                        {city.state}, {city.country}
                      </span>
                    </div>
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono flex items-center gap-2">
                    <span>{city.lat.toFixed(2)}°N, {city.lon.toFixed(2)}°E</span>
                    {city.name.toLowerCase() === query.trim().toLowerCase() && (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <div
              className="px-4 py-3 text-sm text-slate-600 dark:text-slate-300 cursor-pointer hover:bg-amber-50/60"
              onMouseDown={e => {
                e.preventDefault();
                const custom = findCityOrFallback(query);
                handleSelect(custom);
              }}
            >
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-amber-500" />
                <span>Use custom location: <strong className="text-slate-900 dark:text-white font-semibold">"{query}"</strong></span>
              </div>
              <p className="text-xs text-slate-400 mt-1 pl-6">
                Coordinates will default to Indian standard or can be adjusted in engine settings.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
