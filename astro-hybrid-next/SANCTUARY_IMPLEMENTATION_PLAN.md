# Sanctuary Esoteric Pillars Implementation Plan

## Overview
Build four esoteric pillar landing pages (Astrology, Tantra, Demonology, Hoodoo) into the Next.js 13.5 project.

## Required Deliverables
- 4 pillar route pages (`/astrology`, `/tantra`, `/demonology`, `/hoodoo`)
- Each page contains: Hero section, 3 subsections, 1 interactive explorer widget, 1 inquiry form
- Shared components in `components/sanctuary/`
- Navbar "Sanctuary" dropdown entry
- Homepage banner repointed to pillar routes

---

## Design Tokens (in tailwind.config.js under `extend.colors`)

### Astrology (Celestial Architecture)
- `accentBorder`: `stellar-gold` (#D4AF37)
- `accentBg`: `lapis-night` (#0B192C)
- `accentText`: `stellar-sand` (#F5E7B2)
- `iconBg`: `lapis-deep` (#060B12)
- `iconColor`: `stellar-gold` (#D4AF37)

### Tantra (Somatic Alchemy)
- `accentBorder`: `cinnabar` (#B91C1C)
- `accentBg`: `vermilion-deep` (#1A0707)
- `accentText`: `sassafras` (#78350F)
- `iconBg`: `burnt-copper` (#92400E)
- `iconColor`: `ocher-amber` (#D97706)

### Demonology (Noetic Hierarchies)
- `accentBorder`: `obsidian-slate` (#0A0A0C)
- `accentBg`: `clay-pitch` (#180D05)
- `accentText`: `quicksilver` (#64748B)
- `iconBg`: `grimoire-pewter` (#1C1D24)
- `iconColor`: `silver-chalcography` (#94A3B8)

### Hoodoo (Traditional Rootwork)
- `accentBorder`: `red-clay` (#451A03)
- `accentBg`: `vermilion-flame` (#6B1414)
- `accentText`: `lotus-petal` (#FBBF24)
- `iconBg`: `clay-pitch` (#180D05)
- `iconColor`: `burnt-copper` (#92400E)

---

## Typography Pairing
- **Heading**: `font-sans` → Plus Jakarta Sans (Google Fonts)
- **Body**: `font-mono` → Inter (Google Fonts)
- **Quotes/Citations**: `font-serif` → Playfair Display (Google Fonts)

---

## ASCII Wireframes

### Pillar Page Layout

```
┌─────────────────────────────────────────────────────────────────────┐
│  HERO SECTION (PillarHero)                                           │
│  ┌───────────────────────┐  ┌──────────────────────────────────┐ │
│  │ Tradition Badge       │  │  Citation Block                    │ │
│  │ <icon> SANCTUM        │  │  "Ancient text..."                │ │
│  │                       │  │  — Source                         │ │
│  │ TITLE                 │  └──────────────────────────────────┘ │
│  │ subtitle              │                                        │
│  │ [CTA Primary] [CTA Secondary]                                   │
│  └───────────────────────┘  ┌──────────────────────────────────┐ │
│                             │  Quote Icon | "Quote Text"       │ │
│                             │  — Source                            │
│                             └──────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│  SUBSECTION 1 (SubsectionCard - split layout)                        │
│  ┌─────────────┐  ┌────────────────────────────────────────────┐   │
│  │ [Icon]      │  │ Title                                        │   │
│  │ Tagline     │  │ Meta: Label: Value  Label: Value             │   │
│  │             │  │ "Quote text..." — Source                     │   │
│  │ Content     │  │ Essential Axiom: Key takeaway                │   │
│  │ Content     │  └────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│  SUBSECTION 2 (SubsectionCard - editorial layout)                    │
│  ┌───────────────────────────────────────────────────────────────┐ │
│  │ [Icon] Title                                                   │ │
│  │ Tagline                                                        │ │
│  │                                                                 │ │
│  │ Content paragraph 1 (styled first-letter)                      │ │
│  │ Content paragraph 2                                              │ │
│  │                                                                 │ │
│  │ "Quote text..." — Source                                         │ │
│  │                                                                 │ │
│  │ Axiomatic Synthesis: Key takeaway                              │ │
│  └───────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│  SUBSECTION 3 (SubsectionCard - specimen layout)                     │
│  ┌───────────────────────────────────────────────────────────────┐ │
│  │ [Icon] Title                                                   │ │
│  │ Tagline               [Canonical Protocol]                    │ │
│  │                                                                 │ │
│  │ ┌─────────────┐  ┌──────────────────────────────────────────┐ │ │
│  │ │ Content     │  │ System Correspondences                    │ │ │
│  │ │ Content     │  │ ┌──────────────────────────────────────┐ │ │ │
│  │ │ Content     │  │ │ Label: VALUE                          │ │ │ │
│  │ │             │  │ │ Label: VALUE                          │ │ │ │
│  │ │ Key takeaway│  │ └──────────────────────────────────────┘ │ │ │
│  │ └─────────────┘  └──────────────────────────────────────────┘ │ │
│  └───────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│  INTERACTIVE EXPLORER (PillarExplorer)                               │
│  ┌───────────────────────────────────────────────────────────────┐ │
│  │ Controls: [Input] [Dropdown] [Toggle]                         │ │
│  │                                                                 │ │
│  │ Results Display                                                 │ │
│  │ • Result Item 1                                                 │ │
│  │ • Result Item 2                                                 │ │
│  │                                                                 │ │
│  │ [Export] [Share] [Reset]                                      │ │
│  └───────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│  INQUIRY FORM (SanctuaryInquiryForm)                                 │
│  ┌───────────────────────────────────────────────────────────────┐ │
│  │ Name:     [_________________________]                          │ │
│  │ Email:    [_________________________]                          │ │
│  │ Subject:  [_________________________]  ○ General  ○ Consultation │ │
│  │                                                                 │ │
│  │ Message:                                                      ▼ │ │
│  │ [                                                  5 lines   ] │ │
│  │                                                                 │ │
│  │ [ ] I agree to the Esoteric Covenant                            │ │
│  │                                                                 │ │
│  │                    [ Submit Inquiry ]                            │ │
│  │                                                                 │ │
│  │ Error: [Error message appears here]                            │ │
│  └───────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Component Architecture

### Shared Components (already exist or being created)

1. **PillarHero.tsx** (exists) - 19 props with themeConfig
2. **SubsectionCard.tsx** (exists) - layout variants: split/editorial/specimen
3. **PillarExplorer.tsx** (TO CREATE) - Interactive widget per pillar
4. **SanctuaryInquiryForm.tsx** (TO CREATE) - Contact form with validation

### Route Pages (TO CREATE)
```
app/
├── astrology/
│   └── page.tsx    (Astrology pillar content)
├── tantra/
│   └── page.tsx    (Tantra pillar content)
├── demonology/
│   └── page.tsx    (Demonology pillar content)
└── hoodoo/
    └── page.tsx    (Hoodoo pillar content)
```

---

## Accessibility Requirements
- `prefers-reduced-motion` support for all animations
- Focus states on interactive elements (visible focus rings)
- Semantic HTML structure (article, section, figcaption, etc.)
- Color contrast ratios ≥ 4.5:1
- Keyboard navigation support
- ARIA labels where appropriate

---

## Responsive Breakpoints
- Mobile: 375px (max-w-sm)
- Tablet: 768px (md breakpoint)
- Desktop: 1440px (max-w-6xl, max-w-7xl)
- Content grid: 12-column at lg breakpoint

---

## Implementation Order
1. Create `PillarExplorer.tsx` component
2. Create `SanctuaryInquiryForm.tsx` component
3. Create `app/astrology/page.tsx`
4. Create `app/tantra/page.tsx`
5. Create `app/demonology/page.tsx`
6. Create `app/hoodoo/page.tsx`
7. Update `components/Navbar.tsx` - Add Sanctuary dropdown
8. Update `app/page.tsx` - Repoint banner to pillar routes
9. Test responsive layouts
10. Verify clean build