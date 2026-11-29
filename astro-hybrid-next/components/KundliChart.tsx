'use client';

import React, { useState } from 'react';
import { PlanetPosition } from '../types/astrology';

interface KundliChartProps {
  planets: PlanetPosition[];
  ascendantSign: string;
  chartType?: 'north' | 'south';
  title?: string;
}

const SIGNS = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];

const PLANET_GLYPHS: Record<string, string> = {
  Sun: '☉',
  Moon: '☽',
  Mars: '♂',
  Mercury: '☿',
  Jupiter: '♃',
  Venus: '♀',
  Saturn: '♄',
  Rahu: '☊',
  Ketu: '☋',
  Ascendant: '⩚',
};

export default function KundliChart({
  planets,
  ascendantSign,
  chartType = 'north',
  title = 'Lagna Chart (D1)',
}: KundliChartProps) {
  const [style, setStyle] = useState<'north' | 'south'>(chartType);
  const [hoveredPlanet, setHoveredPlanet] = useState<PlanetPosition | null>(null);
  const [hoveredHouse, setHoveredHouse] = useState<number | null>(null);
  const [showAspects, setShowAspects] = useState(false);

  const ascSignIdx = Math.max(0, SIGNS.indexOf(ascendantSign));

  // Group planets by house (1 to 12)
  const planetsByHouse: Record<number, PlanetPosition[]> = {};
  for (let h = 1; h <= 12; h++) {
    planetsByHouse[h] = [];
  }
  planets.forEach(p => {
    if (p.house >= 1 && p.house <= 12) {
      planetsByHouse[p.house].push(p);
    }
  });

  // Calculate sign number for each house (1..12)
  const signForHouse = (houseNum: number): number => {
    return ((ascSignIdx + (houseNum - 1)) % 12) + 1;
  };

  // Center coordinates of houses in North Indian diamond for aspect lines
  const northHouseCenters: Record<number, { x: number; y: number }> = {
    1: { x: 200, y: 100 },
    2: { x: 105, y: 70 },
    3: { x: 70, y: 110 },
    4: { x: 105, y: 200 },
    5: { x: 70, y: 290 },
    6: { x: 105, y: 330 },
    7: { x: 200, y: 300 },
    8: { x: 295, y: 330 },
    9: { x: 330, y: 290 },
    10: { x: 295, y: 200 },
    11: { x: 330, y: 110 },
    12: { x: 295, y: 70 },
  };

  return (
    <div className="flex flex-col items-center w-full">
      {/* Chart Style Switcher & Aspect Toggle */}
      <div className="flex flex-wrap items-center justify-between w-full max-w-md mb-3 px-1 gap-2">
        <span className="text-xs font-bold text-slate-700 dark:text-gold tracking-wide">{title}</span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowAspects(!showAspects)}
            className={`px-2 py-1 text-[11px] font-semibold rounded-md border transition-all ${
              showAspects
                ? 'bg-amber-100 text-amber-900 border-amber-300 dark:bg-gold/20 dark:text-gold dark:border-gold/40'
                : 'text-slate-500 border-slate-200 dark:border-cosmic-800 hover:text-slate-800'
            }`}
          >
            {showAspects ? '✦ Aspects: ON' : 'Aspects: OFF'}
          </button>
          <div className="flex items-center p-0.5 bg-amber-100/70 dark:bg-midnight rounded-lg border border-amber-200 dark:border-gold/30">
            <button
              type="button"
              onClick={() => setStyle('north')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${
                style === 'north'
                  ? 'bg-white dark:bg-cosmic-800 text-saffron-700 dark:text-gold shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              North
            </button>
            <button
              type="button"
              onClick={() => setStyle('south')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${
                style === 'south'
                  ? 'bg-white dark:bg-cosmic-800 text-saffron-700 dark:text-gold shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              South
            </button>
          </div>
        </div>
      </div>

      {/* SVG Chart Box */}
      <div className="relative w-full max-w-md aspect-square bg-[#FFFDF9] dark:bg-[#07070a] rounded-2xl border-2 border-amber-300 dark:border-gold/40 shadow-card p-2 flex items-center justify-center transition-colors">
        {style === 'north' ? (
          // North Indian Diamond Chart
          <svg viewBox="0 0 400 400" className="w-full h-full select-none">
            {/* Outer Box */}
            <rect x="10" y="10" width="380" height="380" fill="transparent" stroke="#D97706" strokeWidth="2.5" />

            {/* Diagonals */}
            <line x1="10" y1="10" x2="390" y2="390" stroke="#D97706" strokeWidth="1.8" />
            <line x1="390" y1="10" x2="10" y2="390" stroke="#D97706" strokeWidth="1.8" />

            {/* Inner Diamond */}
            <polygon points="200,10 390,200 200,390 10,200" fill="transparent" stroke="#D97706" strokeWidth="1.8" />

            {/* Aspect lines if enabled */}
            {showAspects && (
              <g className="opacity-60 pointer-events-none">
                {/* 1st to 7th house aspect axis */}
                <line x1="200" y1="100" x2="200" y2="300" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="4 4" />
                {/* 4th to 10th house aspect axis */}
                <line x1="105" y1="200" x2="295" y2="200" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="4 4" />
                {/* Mars 8th aspect: House 11 to House 6 */}
                <line x1="330" y1="110" x2="105" y2="330" stroke="#EF4444" strokeWidth="1" strokeDasharray="2 2" />
                {/* Jupiter 9th aspect: House 6 to House 2 */}
                <line x1="105" y1="330" x2="105" y2="70" stroke="#10B981" strokeWidth="1" strokeDasharray="2 2" />
              </g>
            )}

            {/* Houses Rendering */}
            {[
              { h: 1, sx: 200, sy: 125, px: 200, py: 65 },
              { h: 2, sx: 110, sy: 55, px: 110, py: 85 },
              { h: 3, sx: 60, sy: 105, px: 60, py: 135 },
              { h: 4, sx: 120, sy: 205, px: 85, py: 200 },
              { h: 5, sx: 60, sy: 300, px: 60, py: 270 },
              { h: 6, sx: 110, sy: 350, px: 110, py: 320 },
              { h: 7, sx: 200, sy: 285, px: 200, py: 335 },
              { h: 8, sx: 290, sy: 350, px: 290, py: 320 },
              { h: 9, sx: 340, sy: 300, px: 340, py: 270 },
              { h: 10, sx: 280, sy: 205, px: 315, py: 200 },
              { h: 11, sx: 340, sy: 105, px: 340, py: 135 },
              { h: 12, sx: 290, sy: 55, px: 290, py: 85 },
            ].map(({ h, sx, sy, px, py }) => {
              const pList = planetsByHouse[h];
              const isHov = hoveredHouse === h;
              return (
                <g
                  key={`house-${h}`}
                  onMouseEnter={() => setHoveredHouse(h)}
                  onMouseLeave={() => setHoveredHouse(null)}
                  className="cursor-pointer transition-all"
                >
                  {/* Sign number */}
                  <text
                    x={sx}
                    y={sy}
                    textAnchor="middle"
                    className="text-[12px] font-bold fill-amber-700 dark:fill-gold select-none"
                  >
                    {signForHouse(h)}
                  </text>

                  {/* Planets inside house */}
                  <g transform={`translate(${px}, ${py})`}>
                    {pList.map((p, idx) => (
                      <text
                        key={p.name}
                        x={0}
                        y={idx * 16}
                        textAnchor="middle"
                        onMouseEnter={(e) => {
                          e.stopPropagation();
                          setHoveredPlanet(p);
                        }}
                        onMouseLeave={() => setHoveredPlanet(null)}
                        className={`text-[11px] font-bold transition-all ${
                          hoveredPlanet?.name === p.name
                            ? 'fill-saffron-600 dark:fill-gold scale-110 font-black'
                            : 'fill-slate-800 dark:fill-slate-200'
                        }`}
                      >
                        <tspan className="text-[10px] fill-amber-600 dark:fill-gold/80 mr-0.5">
                          {PLANET_GLYPHS[p.name] || ''}
                        </tspan>
                        {p.name.slice(0, 2)}
                        {p.is_retrograde && (
                          <tspan className="fill-red-600 dark:fill-red-400 text-[8px] font-black">(R)</tspan>
                        )}
                        {p.is_combust && (
                          <tspan className="fill-amber-600 dark:fill-amber-400 text-[8px] font-black">(C)</tspan>
                        )}
                      </text>
                    ))}
                  </g>
                </g>
              );
            })}
          </svg>
        ) : (
          // South Indian Square Chart
          <svg viewBox="0 0 400 400" className="w-full h-full select-none">
            <rect x="10" y="10" width="380" height="380" fill="transparent" stroke="#D97706" strokeWidth="2.5" />

            <line x1="105" y1="10" x2="105" y2="390" stroke="#D97706" strokeWidth="1.5" />
            <line x1="200" y1="10" x2="200" y2="105" stroke="#D97706" strokeWidth="1.5" />
            <line x1="200" y1="295" x2="200" y2="390" stroke="#D97706" strokeWidth="1.5" />
            <line x1="295" y1="10" x2="295" y2="390" stroke="#D97706" strokeWidth="1.5" />

            <line x1="10" y1="105" x2="390" y2="105" stroke="#D97706" strokeWidth="1.5" />
            <line x1="10" y1="200" x2="105" y2="200" stroke="#D97706" strokeWidth="1.5" />
            <line x1="295" y1="200" x2="390" y2="200" stroke="#D97706" strokeWidth="1.5" />
            <line x1="10" y1="295" x2="390" y2="295" stroke="#D97706" strokeWidth="1.5" />

            <rect x="105" y="105" width="190" height="190" fill="#FEF3C7" className="dark:fill-midnight" opacity="0.4" />
            <text x="200" y="195" textAnchor="middle" className="text-sm font-bold fill-amber-900 dark:fill-gold">
              South Indian
            </text>
            <text x="200" y="215" textAnchor="middle" className="text-[10px] font-semibold fill-amber-700 dark:fill-slate-400">
              Ascendant: {ascendantSign}
            </text>

            {Array.from({ length: 12 }, (_, i) => {
              const h = i + 1;
              const sNum = signForHouse(h);
              const signCoords: Record<number, { x: number; y: number }> = {
                1: { x: 152, y: 55 }, 2: { x: 247, y: 55 }, 3: { x: 342, y: 55 },
                4: { x: 342, y: 150 }, 5: { x: 342, y: 247 }, 6: { x: 342, y: 342 },
                7: { x: 247, y: 342 }, 8: { x: 152, y: 342 }, 9: { x: 57, y: 342 },
                10: { x: 57, y: 247 }, 11: { x: 57, y: 150 }, 12: { x: 57, y: 55 }
              };
              const c = signCoords[sNum];
              const pList = planetsByHouse[h];
              return (
                <g key={`south-${h}`} className="cursor-pointer">
                  <text x={c.x} y={c.y - 18} textAnchor="middle" className="text-[9px] font-bold fill-amber-700 dark:fill-gold">
                    H{h} ({SIGNS[sNum - 1].slice(0, 3)})
                  </text>
                  <g transform={`translate(${c.x}, ${c.y - 5})`}>
                    {pList.map((p, idx) => (
                      <text
                        key={p.name}
                        x={0}
                        y={idx * 14}
                        textAnchor="middle"
                        className="text-[10px] font-bold fill-slate-800 dark:fill-slate-200"
                      >
                        {PLANET_GLYPHS[p.name] || ''} {p.name.slice(0, 2)}
                        {p.is_retrograde && <tspan className="fill-red-600 text-[8px] font-black">(R)</tspan>}
                      </text>
                    ))}
                  </g>
                </g>
              );
            })}
          </svg>
        )}
      </div>

      {/* Interactive Hover Tooltip Bar */}
      <div className="w-full max-w-md mt-2 min-h-[38px] p-2 rounded-xl bg-amber-50/80 dark:bg-midnight border border-amber-200 dark:border-gold/30 flex items-center justify-between text-xs">
        {hoveredPlanet ? (
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-1.5">
              <span className="text-sm">{PLANET_GLYPHS[hoveredPlanet.name]}</span>
              <strong className="text-slate-900 dark:text-white font-bold">{hoveredPlanet.name}</strong>
              <span className="text-slate-500">in {hoveredPlanet.sign} ({hoveredPlanet.degree}°)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-amber-800 dark:text-gold font-semibold">House {hoveredPlanet.house}</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-200/80 dark:bg-gold/20 text-amber-950 dark:text-gold-light font-bold">
                {hoveredPlanet.dignity || 'Friendly'}
              </span>
            </div>
          </div>
        ) : hoveredHouse ? (
          <div className="flex items-center justify-between w-full text-slate-600 dark:text-slate-300">
            <span>House {hoveredHouse} ({SIGNS[signForHouse(hoveredHouse) - 1]})</span>
            <span className="text-amber-700 dark:text-gold font-medium">
              {planetsByHouse[hoveredHouse].length > 0
                ? `${planetsByHouse[hoveredHouse].map(p => p.name).join(', ')} placed here`
                : 'No occupant planets'}
            </span>
          </div>
        ) : (
          <span className="text-slate-400 dark:text-slate-500 text-[11px] italic mx-auto">
            Hover over any house or planet glyph in the chart for instant dignity & degree inspection
          </span>
        )}
      </div>

      {/* Legend Footer */}
      <div className="mt-2 flex flex-wrap items-center justify-center gap-4 text-[11px] font-medium text-slate-500 dark:text-slate-400">
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
          <span>(R) Retrograde</span>
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-amber-500 inline-block" />
          <span>(C) Combust</span>
        </span>
        <span className="flex items-center gap-1">
          <span className="text-amber-600 font-bold">1..12</span>
          <span>Zodiac Sign Num</span>
        </span>
      </div>
    </div>
  );
}
