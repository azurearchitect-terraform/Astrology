# Co-Work Redesign Prompt: Guhyavidya Celestial Neo-Vedic Theme

## Project Identity
- Website Name: Guhyavidya: The Esoteric & Astrological Vault
- Brand: Celestial Neo-Vedic / Arcana & Aether aesthetic
- Design Reference: ThemeForest Vedi aesthetic, customized as Celestial Neo-Vedic
- Stack: Next.js App Router + Tailwind CSS 3.3.2 + Lucide React + TypeScript
- Color Palette: Obsidian background (#07070A), Gold (#D4AF37 / #F5E7B2), Amber accents, Slate muted text

---

## Global Design System (Apply to All Pages)

### Color Tokens
- Background: `#07070A` (obsidian black), gradient dark surfaces `#0D0E15`
- Primary text: `#F8FAFC` (near white)
- Secondary text: `#94A3B8` (muted slate)
- Accent gold: `#D4AF37`, `#F3E5AB`, `#AA7C11`
- Accent amber: `#F59E0B`, `#D97706`
- Border: `rgba(212, 175, 55, 0.25)` on dark, `border-amber-200/60` on light
- Glass cards: `bg-white/5` on dark, `border border-white/10`, `backdrop-blur-xl`
- Ambient glows: radial gradients `bg-amber-500/10`, `bg-purple-500/10`, `blur-[100px]`

### Typography
- Heading font: Serif (`font-serif`), `font-extrabold`, `tracking-tight`, `leading-[1.12]`
- Body font: Sans (`font-sans`), `font-light`, `leading-relaxed`
- Mono accents: `font-mono`, `text-xs` or `text-[10px]` for labels
- Brand name style: "Guhya<span>vidya</span>VAULT" with serif and gold accent

### Visual Effects
- Starfield canvas background (animated twinkling stars in gold/amber)
- Radial ambient glow orbs (large, blurred, positioned corners)
- Metallic hairline borders (`border-amber-500/30`)
- Glassmorphism (`backdrop-blur-xl`, semi-transparent backgrounds)
- Drop shadows with colored tint (`shadow-amber-500/25`)
- Hover states: scale `[1.02]`, border color brighten, glow intensify

---

## Navbar Requirements (All Pages)

### Layout
- Sticky top bar, height `h-16`, z-index `50`
- Dark background by default (`bg-[#07070a]/95` with `backdrop-blur-md`)
- Border bottom: `border-b border-amber-500/20`

### Left Section: Brand
- Logo: Sparkles icon in gold gradient circle (w-10 h-10, rounded-xl)
- Brand text: "Guhya<span class="text-saffron-600 dark:text-gold">vidya</span>" + "VAULT" badge
- Tagline: "The Esoteric & Astrological Vault" (text-[10px], uppercase, tracked)

### Center Section: Navigation Links
- Free Kundli (Compass icon)
- Kundli Matching (Moon icon)
- Panchang (Sun icon)
- Shadbala & Dasha (Star icon)
- Sanctuary dropdown with six pillar links (Astrology, Tantra, Demonology, Hoodoo, Spiritual Items, Free Meditations)

### Right Section: Actions
- Theme toggle button (Sun/Moon icon)
- Primary CTA: "Generate Kundli" (gold gradient button, hover scale)
- Mobile hamburger menu

### Mobile Drawer
- Grid layout, two columns
- All six pillar links with colored icon backgrounds matching each pillar theme

---

## Homepage Structure (app/page.tsx)

### Hero Section
- Relative container with overflow hidden
- Two ambient glow orbs (top-right amber, top-left purple)
- Centered max-width container (max-w-6xl mx-auto)
- Pill badge: "Sacred Vedic Knowledge • Cosmic Architecture" (pulse animated Sparkles)
- H1: "Celestial Geometry & <br>The Architecture of Fate" (gold gradient text with glow)
- Lead paragraph about Hermetic astrology
- Two CTAs side by side:
  - Primary: "Get Free Kundli Now" (gold gradient, Compass icon, ArrowRight)
  - Secondary: "Quick Kundli Form" (ghost style, Layers icon)
- Four verification badges in a row (CheckCircle2 icons):
  - 100% Free Janam Kundli
  - BPHS Exact Shadbala & Bhavabala
  - North & South Indian Charts
  - Vimshottari Dasha to 3 Levels

### Real-Time Sound Bath Bar
- Gradient background (amber-950/30 to purple-950/30)
- Border border-amber-500/30, backdrop-blur-xl
- Left: Title "432 Hz Solfeggio Drone Bath", description about Web Audio API
- Right: Button "Immerse in 432 Hz" (Volume2 icon) / "Silence Sound Bath" (VolumeX icon)

### Interactive Chamber (Grid Layout)
Left column (lg:col-span-7):
- Card: All 12 zodiac signs with glyphs and Sanskrit names
- Horizontal scrollable zodiac ribbon
- Active zodiac profile card showing:
  - Glyph, sign name, Sanskrit name
  - Element and ruling graha
  - Four grid boxes: Daily Transits, Love & Compatibility, Career & Wealth, Sacred Sadhana
  - Link to calculate chart (/freekundli)

Right column (lg:col-span-5):
- North Indian Diamond Kundali SVG (12 bhavas, 400x400 viewBox, gold stroke)
- Animated Sama Vritti breathing visualizer (4-4-4-4)
  - Expanding/contracting circle
  - Phase indicator (Inhale/Hold/Exhale/Rest)
  - Countdown timer
  - Play/Pause button

### Six Pillars Grid (lg:grid-cols-3)
Each pillar card:
- Pillar number badge (top left)
- Icon (top right)
- Title (serif font-bold)
- Description (text-xs, muted)
- CTA: "Enter Sanctuary" with ArrowRight
- Distinct border color per pillar:
  - I. Astrology: amber
  - II. Tantra: red
  - III. Demonology: stone
  - IV. Hoodoo: amber/orange
  - V. Spiritual Items: emerald
  - VI. Free Meditations: purple

---

## Pillar Landing Page Structure (app/[pillar]/page.tsx)

Each pillar page must use PillarHero component with this interface:

```
pillarId: 'astrology' | 'tantra' | 'demonology' | 'hoodoo' | 'spiritual-items' | 'free-meditations'
traditionBadge: string
badgeIcon: LucideIcon
title: string
titleAccent: string
leadParagraph: string
citationText: string
citationSource: string
primaryCtaLabel: string
primaryCtaHref: string
secondaryCtaLabel: string
secondaryCtaHref: string
themeConfig: {
  badgeBg, badgeText, badgeBorder
  accentGradient
  quoteBorder, quoteBg
  primaryBtnBg, primaryBtnHover, primaryBtnText
  secondaryBtnBorder, secondaryBtnHover
  ambientGlow
}
```

### PillarHero Layout
- Ambient background glow (large blurred circle, top right)
- Secondary smaller glow (top left)
- Asymmetrical grid: 7 cols hero copy, 5 cols classical citation
- Hero: H1 with title + titleAccent gradient, lead paragraph, two CTAs
- Citation card: bordered blockquote with canonical doctrine text and source attribution

### Shared Components Per Pillar
- SubsectionCard: title, tagline, paragraphs, metadataList, quote, keyTakeaway
- AstrologyHoroscopeKundliHub (astrology only)
- InquiryForm: name, email, topic select, timeframe select, intention textarea, submit button
- Pillar-specific explorer components

---

## Pillar-Specific Content

### Pillar I: Astrology
- Badge: Pillar I • Classical & Hermetic Celestial Architecture
- Title: Celestial Geometry & The Architecture of Fate
- Theme: Amber/gold
- Content: All Horoscopes, Kundli types (D1–D9), planetary hours, septenary spheres

### Pillar II: Tantra
- Badge: Pillar II • Shakta Non-Dual Sadhana
- Theme: Red/crimson
- Content: Kundalini nadis, Meru Sri Yantra geometry, Vamachara protocols

### Pillar III: Demonology
- Badge: Pillar III • Grimoiric Taxonomy & Shadow Work
- Theme: Stone/slate
- Content: Historical demonic taxonomy, protective lamens, Jungian shadow integration

### Pillar IV: Hoodoo
- Badge: Pillar IV • Southern Conjure & Rootwork
- Theme: Amber/orange
- Content: Botanical materia medica, living mojo hands, conjure practices

### Pillar V: Spiritual Items
- Badge: Pillar V • Consecrated Relics Treasury
- Theme: Emerald
- Content: Sri Yantras, Rudraksha malas, Navaratna gems, sacred smudges

### Pillar VI: Free Meditations
- Badge: Pillar VI • 432 Hz Sound Bath & Pranayama
- Theme: Purple
- Content: Sound bath, breathing visualizer, Yoga Nidra journeys

---

## Footer
- Border top: border-amber-900/40 on dark
- Background: bg-black/60 backdrop-blur-md
- Centered text, text-xs, text-slate-500
- Copyright: "© {year} Guhyavidya: The Esoteric & Astrological Vault. Swiss Ephemeris & BPHS Certified."

---

## Critical Constraints
1. **No celebrity photos** - faceless mystical imagery only
2. **No astrologer portraits** - no human faces
3. **Zero false information** - all astrological claims must be accurate to Vedic tradition
4. **Six distinct pillar themes** - each page needs unique palette and content
5. **Do not deploy to production** - local development only, show how it looks
6. **Preserve all existing calculation links** - /freekundli and /kundali must remain functional
7. **Maintain Guhyavidya branding** throughout all pages
8. **TypeScript strict** - no type errors
9. **Web Audio API** - procedural 432 Hz sine + triangle drone (zero external audio deps)

---

## Usage Instructions for Co-Work

1. Copy this entire prompt into Co-Work
2. Ask Co-Work to redesign each page matching the Arcana & Aether showcase aesthetic
3. Start with app/page.tsx (homepage), then layout.tsx, then each pillar page
4. Verify TypeScript compiles with `npx tsc --noEmit`
5. Test all interactive elements: sound bath toggle, breathing visualizer, zodiac selector, Kundali SVG
6. Confirm all six pillar links work in Navbar dropdown and mobile drawer
7. Check dark theme renders correctly as default
