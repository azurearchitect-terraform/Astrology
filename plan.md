# Plan: Integrate TattvaSangam Luxury UI into Next.js (Keep All Backend/Cart Logic)

## 1. Core Decision
**KEEP everything existing** — do NOT delete or rewrite:
- Next.js frontend (`astro-hybrid-next/`): existing pages, navbar, pillars, kundli calculator
- Python backend (`vedic-engine/`): astrology calculations
- ShopContext (`contexts/ShopContext.tsx`): cart state with localStorage
- API routes (`app/api/products/route.ts`, `app/api/checkout/route.ts`): product catalog + Stripe

**REPLACE shop UI only** with TattvaSangam luxury design system:
- Dark mystical palette (Ink `#080B18`, Cosmic Navy `#10182D`, Antique Gold `#D4B477`)
- Typography: Cormorant Garamond (headings), Cinzel (wordmark), Inter (body)
- Selective glassmorphism, 1px gold hairline borders, no neon, no clip art
- Navbar: cart icon only (no search/account), no Community/Consultations links
- Currency: INR default, INR/USD toggle
- Text selection: gold highlight
- Consultations section at bottom of pages

## 2. New Components to Create
| File | Purpose |
|------|---------|
| `components/ui/button.tsx` | Luxury button (Cinzel, gold border) |
| `components/layout/navbar.tsx` | Sticky navbar — cart icon only, 8 links, currency toggle |
| `components/layout/footer.tsx` | Footer with brand + links |
| `components/shop/cart-drawer.tsx` | Slide-out cart drawer (right side) |
| `components/shop/product-card.tsx` | Product card with image, price, add-to-cart |
| `components/shop/category-card.tsx` | Category card with accent color |
| `components/sections/hero.tsx` | Cinematic hero section |
| `components/sections/explore-categories.tsx` | 6 category cards grid |
| `components/sections/daily-insights.tsx` | Moon phase, Nakshatra, Tithi |
| `components/sections/featured-products.tsx` | Product grid with currency toggle |
| `components/sections/consultations.tsx` | Consultations section (bottom of page) |
| `components/sections/newsletter.tsx` | Newsletter signup |

## 3. Pages to Update
| File | Change |
|------|--------|
| `app/page.tsx` | Homepage with all new sections |
| `app/shop/page.tsx` | Shop catalog with new product cards |
| `app/shop/[slug]/page.tsx` | Product detail with new design |
| `app/cart/page.tsx` | Cart page (keep existing logic, new UI) |
| `app/success/page.tsx` | Success page (new UI) |

## 4. What Stays Unchanged
- `contexts/ShopContext.tsx` — cart logic (add, remove, update, localStorage)
- `app/api/products/route.ts` — product catalog API
- `app/api/checkout/route.ts` — Stripe checkout session creation
- `vedic-engine/` — Python astrology backend
- All existing pillar pages (astrology, tantra, demonology, hoodoo, spiritual-items, free-meditations)
- Kundli calculator pages

## 5. Implementation Order
1. Create UI base components (button, etc.)
2. Create layout components (navbar, footer)
3. Create shop components (cart-drawer, product-card, category-card)
4. Create section components (hero, explore-categories, daily-insights, featured-products, consultations, newsletter)
5. Update pages (homepage, shop, product detail, cart, success)
6. Test end-to-end locally
