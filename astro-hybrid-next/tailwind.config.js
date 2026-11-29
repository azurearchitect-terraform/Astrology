/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        saffron: {
          50: '#FFFBEB',
          100: '#FEF3C7',
          200: '#FDE68A',
          300: '#FCD34D',
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
          700: '#B45309',
          800: '#92400E',
          900: '#78350F',
          950: '#451A03',
        },
        cosmic: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569',
          700: '#334155',
          800: '#1E293B',
          900: '#0F172A',
          950: '#0B1120',
        },
        gold: {
          300: '#FDE047',
          400: '#FACC15',
          500: '#EAB308',
          600: '#CA8A04',
        },
        warm: {
          50: '#FFFBF5',
          100: '#FFF6E9',
          200: '#FEEBD0',
          300: '#FDD8A5',
        },
        // Esoteric Sanctuary Pillar Color Tokens
        'lapis-deep': '#060B12',
        'lapis-night': '#0B192C',
        'lapis-mid': '#1E3E62',
        'stellar-gold': '#D4AF37',
        'stellar-sand': '#F5E7B2',
        'celestial-light': '#EBF2F7',

        'vermilion-deep': '#1A0707',
        'vermilion-flame': '#6B1414',
        'cinnabar': '#B91C1C',
        'ocher-amber': '#D97706',
        'lotus-petal': '#FBBF24',
        'sand-sacred': '#FDF4E7',

        'obsidian-pitch': '#040405',
        'obsidian-slate': '#0A0A0C',
        'grimoire-pewter': '#1C1D24',
        'quicksilver': '#64748B',
        'silver-chalcography': '#94A3B8',
        'parchment-pale': '#F1F3F5',

        'clay-pitch': '#180D05',
        'red-clay': '#451A03',
        'sassafras': '#78350F',
        'burnt-copper': '#92400E',
        'brass-relic': '#D97706',
        'flannel-calico': '#F7F2EA',

        // Spiritual Items Tokens (Emerald Alchemical Relics)
        'emerald-pitch': '#050E0A',
        'jade-sanctuary': '#0B1F17',
        'chrysolite-glow': '#3EA88B',
        'temple-gold': '#E5B869',
        'sandalwood-pale': '#F4EFE6',

        // Free Meditations Tokens (Amethyst Astral & Prana)
        'amethyst-pitch': '#080512',
        'astral-night': '#130C26',
        'shakti-violet': '#9D72FF',
        'lunar-opal': '#F0F2FA',
        'prana-cyan': '#38BDF8',
      },
      fontFamily: {
        sans: ['var(--font-jakarta)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-jakarta)', 'sans-serif'],
        serif: ['Georgia', 'Cambria', '"Times New Roman"', 'Times', 'serif'],
      },
      animation: {
        'spin-slow': 'spin 14s linear infinite',
        'pulse-subtle': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      boxShadow: {
        'card': '0 2px 10px -2px rgba(15, 23, 42, 0.06), 0 4px 16px -4px rgba(245, 158, 11, 0.08)',
        'card-hover': '0 8px 24px -4px rgba(15, 23, 42, 0.1), 0 6px 20px -3px rgba(245, 158, 11, 0.15)',
      }
    },
  },
  plugins: [],
};
