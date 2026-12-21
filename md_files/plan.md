# SS MOTOCORP — Redesign Demo (plan.md)

> Purpose: a front-end-only, homepage-only demo that shows the owner what ssmotocorp.com could look and feel like.
> Not a production store. All data is static. Built to impress, built to be fast.
> Audience for this file: Antigravity (AI coding agent). Follow it literally. Where something is marked **VERIFY**, do not guess, check it.

---

## 0. Locked decisions

| Topic | Decision |
|---|---|
| Stack | Next.js (App Router) + TypeScript, front-end only, dummy/static data |
| Direction | Dark, premium, motorsport. Black surfaces, one electric yellow accent, cinematic imagery |
| Scope | Homepage only, polished to the pixel (desktop + mobile) |
| Brand | SS Motocorp, tagline on logo: "Performance Bred" |
| Product focus | Royal Enfield Interceptor / Continental GT 650 full systems, KTM Adventure 390 accessories |
| Deploy | Vercel, shareable preview link for the owner |

Out of scope: cart, checkout, login, search, collection pages, product pages, CMS, payments, real Shopify data.
A clicked product card may open a simple "Demo only" toast. Do not build routing for them.

---

## 1. Brand extraction (from the live site)

Source: screenshots of the live homepage and a product page, plus fetched page text. Hex values below are **visual estimates from screenshots**, not read from the site's CSS.

**VERIFY before building:** open ssmotocorp.com in DevTools, inspect the "Buy it now" button, the announcement bar and the page background, and replace the estimates with real values. Takes five minutes and is the difference between "matches the brand" and "close enough".

| Token | Estimate | Where it appears on the live site |
|---|---|---|
| Brand yellow (primary) | ~#E5F200, a chartreuse-leaning electric yellow | "Buy it now", "View all", price highlights, headings accent |
| Announcement bar yellow | ~#DADC1F, slightly duller | Top bar |
| Page background | ~#1E1E21 | Body |
| Black | #000000 | Feature strip under the header |
| Text | near-white | Headings, body |

Brand voice on the live site: uppercase, condensed, loud ("INTRODUCING FOR THE FIRST TIME", "NO TUNING OR MODS"). Keep that energy, tighten the execution.

Real claims on the live site (reuse wording, keep the asterisks, never invent numbers):
- Free Shipping within Mainland India*
- Lifetime Warranty* on 304 SS exhaust body
- Distinctive Sound, unique sound note
- 5+ BHP Power Gain in full systems*
- 304 Stainless Steel, rust-proof exhaust body
- No Tuning or Mods, even for full system
- Removable DB Killers for all exhausts
- Repackable Exhausts, openable exhaust body*
- Zero-cost EMI, no card needed (also card-based EMI)
- International orders by email: info.ssmotocorp@gmail.com

---

## 2. PRD — Product Requirements

### 2.1 Goal
In the first 10 seconds the owner should think: "This looks like an Akrapovič-tier brand, and it is still clearly mine."

### 2.2 Success criteria (demo)
- Looks premium on a phone first (owner will probably open it on mobile via WhatsApp)
- Lighthouse performance 90+ on mobile for the deployed page (**VERIFY** with Lighthouse, do not claim without running it)
- One memorable "signature moment" (section 2.5)
- Zero lorem ipsum, zero fake testimonials, zero invented specs

### 2.3 Homepage sections (in order)

| # | Section | What it does | User actions |
|---|---|---|---|
| 1 | Announcement bar | Rotating message: international orders email, zero-cost EMI | Click email opens mailto; arrows or auto-rotate |
| 2 | Header | Logo centered, hamburger left, search/account/cart icons right (icons are visual only) | Hamburger opens full-screen menu overlay |
| 3 | USP strip | 8 claims in a compact marquee/grid (see section 1 list) | None; marquee pauses on hover |
| 4 | Hero | Full-viewport cinematic image/video of the Titan Series on the Interceptor. Headline "TITAN SERIES. FULL TITANIUM 2x2." Intro price: strike Rs. 80,000, now Rs. 70,000, with "Limited time introductory price" tag | CTA "Explore Titan Series" scrolls to featured section; secondary CTA "Find your exhaust" |
| 5 | Find your exhaust (fitment selector) | Three-step selector: Brand, Model, then shows matching systems | Select brand (Royal Enfield, KTM, Harley-Davidson X440), model, see result chips. Demo data only |
| 6 | Featured systems | 3 product cards: Titan Series, Limited Edition Scrambler Style, 2x2 Fat Cans | Hover: second image crossfade, "View" arrow. Click: demo toast |
| 7 | Signature moment | Pinned scroll: "Anatomy of a full system" (see 2.5) | Scroll-driven |
| 8 | Six things that make us stand apart | Replaces the current autoplay-less video block. Six numbered feature cards using the real claims | Hover reveals detail line |
| 9 | Sound | "Distinctive sound" band with a visual waveform. Audio only if client provides real recordings | Play/pause only if audio exists. **No fake audio** |
| 10 | KTM Adventure 390 accessories | 3 cards: Clip-On Crash Guards, Tail Rack, Radiator Guard | Same card behaviour as section 6 |
| 11 | Dealer and distributor CTA | "Become a dealer" band | Button opens demo toast |
| 12 | Instagram strip | Grid of 6 to 12 images from the brand's content | Hover zoom; link out to Instagram handle ssmotocorp |
| 13 | Footer | Policies links, social icons, payment method logos (Visa, Mastercard, Maestro, RuPay, Amex), copyright | Links are inert in demo |

### 2.4 Behaviour rules
- Every interactive element has hover, focus-visible, and active states
- Menu overlay closes on Esc and on outside click
- `prefers-reduced-motion` disables pinned scroll, parallax and marquee; show static layouts instead
- Prices shown in Indian format: Rs. 70,000 (use `Intl.NumberFormat('en-IN')`)

### 2.5 Signature moment (pick ONE, do it well)
**Default: "Anatomy of a full system."** Pinned section. As the user scrolls, a large product photo of the Titan exhaust stays fixed while 4 numbered callouts appear in sequence: 304 SS body, removable DB killer, repackable body, titanium heat tint. Uses the client's own photos only.

Alternative if the client provides audio: scroll-triggered sound waveform per bike. Do not build this without real recordings.

### 2.6 Content rules
- Use real product names and prices from section 5
- Real photos come from the client's CDN. **For the demo, download them locally into `/public/images`.** Do not hot-link. Optimise with `next/image`
- Missing assets get a clean placeholder block labelled "Photo needed", never stock photos of other brands' products

---

## 3. TRD — Technical Requirements

### 3.1 Stack
- Next.js App Router, TypeScript strict mode. Use the latest stable versions at build time (**VERIFY** with `npm view next version`, do not assume)
- Tailwind CSS for utilities plus CSS variables for design tokens
- Motion: GSAP + ScrollTrigger for the pinned signature section; Framer Motion (or CSS only) for small UI transitions. Do not use both for the same element
- Smooth scroll: Lenis, disabled under reduced motion
- Fonts: `next/font` (Google) so they self-host and do not block render
- Icons: lucide-react
- No state library. React state and URL-free UI only

### 3.2 Architecture
```
src/
  app/
    layout.tsx        // fonts, metadata, global CSS
    page.tsx          // composes sections
    globals.css       // tokens, resets
  components/
    layout/           // AnnouncementBar, Header, MenuOverlay, Footer
    sections/         // Hero, UspStrip, FitmentSelector, FeaturedSystems,
                      // Anatomy, SixThings, SoundBand, Accessories,
                      // DealerCta, InstaGrid
    ui/               // Button, ProductCard, Tag, Toast, SectionHeading
  data/
    products.ts       // typed static data
    fitment.ts
    usps.ts
  lib/
    format.ts         // INR formatter
    motion.ts         // shared easing, durations
public/
  images/ fonts/(none, next/font handles it)
```

### 3.3 Performance budget
- LCP image: preloaded, `priority`, correct `sizes`, AVIF/WebP via `next/image`
- Hero video (if used): under about 3 MB, muted, `playsInline`, poster image, loaded only on desktop or fast connections. Mobile gets the poster image
- No WebGL, no Three.js in v1. Indian mobile networks vary a lot and a heavy 3D scene can sink the first impression
- Animate only `transform` and `opacity`
- Core Web Vitals targets (Google's "good" thresholds): LCP under 2.5 s, CLS under 0.1, INP under 200 ms

### 3.4 Accessibility
- Semantic landmarks (`header`, `main`, `nav`, `footer`), one `h1`
- Text contrast checked in both yellow-on-black and black-on-yellow pairings (**VERIFY** with a contrast tool)
- Focus ring: 2px yellow outline with 2px offset
- All images have meaningful `alt`; decorative ones `alt=""`
- Marquee and auto-rotating bar are pausable

### 3.5 SEO and sharing (cheap and impressive)
- `metadata` with title, description, Open Graph image
- Title/description can reuse the live site's wording: "SS Motocorp designs and manufactures premium high-performance motorcycle exhaust systems, silencers and accessories in India"

### 3.6 Deployment
- Push to GitHub, import into Vercel, share the preview URL
- Add a small footer note: "Concept redesign by Vivek Sonawale" (owner should know it is a demo)

---

## 4. UI/UX Design Brief

### 4.1 Colour tokens
Replace estimates after the DevTools check in section 1.

```css
:root {
  --bg-0: #0a0a0b;
  --bg-1: #121214;
  --bg-2: #1c1c1f;
  --line: rgba(255, 255, 255, 0.09);

  --text: #f4f4ef;
  --text-muted: #a3a3a8;

  --volt: #e5f200;
  --volt-hover: #f1ff4d;
  --volt-dim: #b5bf00;
  --on-volt: #0a0a0b;

  --titanium-a: #5b4bff;
  --titanium-b: #c9a227;
}
```

Rules:
- Yellow is for action and emphasis only. If everything is yellow, nothing is. Target: yellow covers under about 10% of any viewport
- `--titanium-a/b` gradient is used only in the Titan Series moments (heat-tint look from the product photo), never as a general accent
- Backgrounds alternate `--bg-0` and `--bg-1` to separate sections without borders

### 4.2 Typography

Research summary (verified this session: Barlow is a superfamily with Normal, Semi Condensed and Condensed widths; Big Shoulders is a condensed variable family with weight axis 100 to 900 and is available via Google Fonts/Fontsource):

| Role | Recommended | Why | Fallback |
|---|---|---|---|
| Display / headlines | **Big Shoulders Display** (800 to 900, uppercase) | Narrow industrial gothic, matches the existing loud condensed voice, variable so one file | Barlow Condensed 700 to 800 |
| Body / UI | **Barlow** (400, 500, 600) | Same designer family as Barlow Condensed, low-contrast grotesque inspired by vehicle plates and signage, very readable at small sizes | Inter |
| Specs / labels / prices | **JetBrains Mono** or Barlow Semi Condensed 600 | Technical, gauge-like feel for numbers | system monospace |

Safer alternative (single family, lowest risk): Barlow Condensed for headlines plus Barlow for body. Cohesive and easy to get right. Choose this if the Big Shoulders hero looks too stylised once rendered.

Do not use more than 2 families plus the mono. Do not use Anton and Big Shoulders together.

Scale (fluid, based on `clamp`, ratio roughly 1.25):

```css
:root {
  --fs-hero: clamp(3rem, 1.6rem + 7vw, 8.5rem);
  --fs-h2: clamp(2.25rem, 1.4rem + 3.6vw, 5rem);
  --fs-h3: clamp(1.5rem, 1.2rem + 1.2vw, 2.25rem);
  --fs-body: clamp(1rem, 0.96rem + 0.2vw, 1.125rem);
  --fs-label: 0.75rem;
}
```

Settings (design judgement, tune by eye):
- Display: uppercase, line-height 0.9 to 1.0, letter-spacing about -0.01em to 0.02em
- Body: line-height 1.55 to 1.65, max line length 60 to 70 characters
- Labels: uppercase, letter-spacing about 0.12em, 12px
- Use `font-variant-numeric: tabular-nums` on prices and specs

### 4.3 Spacing and layout
- Base unit 8px. Allowed steps: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160
- Container max-width 1440px, gutters `clamp(20px, 4vw, 64px)`
- 12-column grid desktop, 4-column mobile, 24px gap (16px mobile)
- Section vertical padding `clamp(80px, 12vw, 160px)`
- Border radius: 2px to 4px (sharp, industrial). No pill buttons except small tags
- Cards: no heavy shadows. Use 1px `--line` border and a subtle glow on hover (`0 0 0 1px var(--volt)`)

### 4.4 Components
- **Button primary:** yellow fill, black uppercase text, 56px tall, hover brightens and a diagonal slash sweeps across
- **Button ghost:** 1px border, white text, hover fills white with black text
- **ProductCard:** 4:5 image, name in display font, price in mono, sale tag, crossfade second image on hover
- **Tag:** small uppercase label, yellow outline
- **SectionHeading:** tiny numbered label ("02 / FEATURED"), then big display heading
- **Toast:** bottom-center, "Demo only. Full store lives on ssmotocorp.com"

### 4.5 Motion
- Easing: `cubic-bezier(0.22, 1, 0.36, 1)`; durations 200 to 300 ms for UI, 600 to 900 ms for reveals
- Reveal: fade + 24px upward translate, staggered by 60 ms
- Hero: slow scale (1.05 to 1.0) on the image over 2 s on load
- One pinned section only (Anatomy). Everything else stays light
- Respect reduced motion

### 4.6 Screen structure (mobile first)
Mobile: single column, sticky slim header, product cards as horizontal snap-scroll carousels, 56px tap targets.
Desktop: 12-col grid, hero full-viewport with bottom-aligned text, featured systems in 3 columns, Anatomy section split 60/40.

---

## 5. Data Schema (static, no backend)

There is no database, auth or API in this demo. Data lives in typed TS modules.

```ts
export type Bike = "Royal Enfield" | "KTM" | "Harley-Davidson";

export interface Product {
  id: string;
  name: string;
  bike: Bike;
  model: string;
  category: "full-system" | "slip-on" | "accessory";
  priceInr: number;
  compareAtInr?: number;
  fromPrice?: boolean;
  badge?: "Sale" | "Limited Edition" | "New";
  images: [string, string];
  material?: "Titanium" | "304 Stainless Steel" | "MS Powder Coated";
}

export interface Usp {
  id: string;
  title: string;
  detail: string;
}

export interface FitmentOption {
  bike: Bike;
  models: { name: string; productIds: string[] }[];
}
```

Seed data (names and prices from the live site at the time of fetching; **VERIFY** again right before sending the demo, prices change):

| id | Name | Price (INR) |
|---|---|---|
| titan-2x2 | TITAN SERIES, Full Titanium 2 x 2 Full System Exhaust, Interceptor 650 / Continental GT650 | 70,000 (was 80,000) |
| scrambler-2x2 | LIMITED EDITION Scrambler Style 2 x 2 Full System Exhaust, Interceptor 650 / Continental GT650 | from 39,000 |
| fatcans-2x2 | 2 x 2 Full System Exhaust with FAT CANS, Interceptor 650 / Continental GT 650 | from 36,000 |
| adv390-guards | 2025 New KTM Adventure 390, Clip-On Crash Guards | 6,499 (was 6,999) |
| adv390-rack | 2025 New KTM Adventure 390, Tail Rack | 5,499 (was 5,999) |
| adv390-rad | 2025 New KTM Adventure 390, Radiator Guard | 1,900 |

Fitment selector brands and models (from the live site navigation): Royal Enfield (Interceptor & GT 650, Super Meteor 650, Bear 650, Shotgun 650, Himalayan 450), KTM (2025 Adventure 390, Old Adventure 390), Harley-Davidson X440. Only map products that actually exist; show "Coming soon" for the rest.

---

## 6. Reference websites (for inspiration, not copying)

Confirmed to exist this session (found via search):
- Akrapovič: https://www.akrapovic.com/ — the category benchmark for premium exhaust branding
- SC-Project shop: https://shop.sc-project.com/ — Italian MotoGP-linked brand, product-focused commerce layout
- Awwwards automotive category: https://www.awwwards.com/websites/automotive/ — browse current winners
- Porsche Motorsport Hub (AKQA), listed on Awwwards as an Honorable Mention (Aug 2026)
- Cadillac Formula 1 Team (Digitas UK), listed on Awwwards
- Scout Motors, listed on Awwwards: https://awwwards.com/sites/scout-motors

I did not visually inspect these. Open each one and note, in two lines each: how the hero is framed, how product cards behave, how they use motion. Then feed those notes to Antigravity. Things worth looking for:
- How much empty space the premium brands leave around a single product shot
- How rarely they use more than one accent colour
- Typographic scale contrast (huge headline, tiny label) 
- Where they put price and CTA on cards

Other brands worth checking yourself (named from general knowledge, not verified this session): Yoshimura, Arrow, Termignoni, Remus, Rizoma.

---

## 7. Build order for Antigravity

1. **Foundation:** scaffold Next.js + TS + Tailwind, tokens in `globals.css`, `next/font` setup, folder structure from 3.2. Acceptance: blank page renders in correct fonts and background.
2. **Data and UI kit:** `data/*`, Button, Tag, ProductCard, SectionHeading, Toast. Acceptance: a test page shows all components in all states.
3. **Layout shell:** AnnouncementBar, Header, MenuOverlay, Footer, UspStrip. Acceptance: keyboard navigable, Esc closes menu.
4. **Hero + FeaturedSystems + SixThings:** Acceptance: looks right at 375, 768, 1440 px widths.
5. **FitmentSelector + Accessories + DealerCta + InstaGrid + SoundBand.**
6. **Signature moment (Anatomy).** Acceptance: smooth at 60fps on a mid-range phone, falls back to static under reduced motion.
7. **Polish pass:** spacing audit against the 8px scale, contrast check, image optimisation, metadata, OG image.
8. **Verify and deploy:** run `npm run build`, run Lighthouse on the deployed URL, test on a real phone. Report what passed and what could not be verified.

Rules for the agent:
- Do not add features not listed here
- Do not invent product specs, dyno numbers, testimonials or awards
- Do not hot-link images from the client's CDN
- Ask before adding any dependency not listed in section 3.1

---

## 8. Open items (need answers from Vivek or the client)

- Logo as SVG (the screenshot logo is raster; a proper SVG makes the header crisp)
- Higher-resolution product photos, especially the Titan Series
- Any real sound recordings for the Sound section
- Whether the owner is ok with using his photos in the demo (assumed yes since it is his brand)
- Whether to pitch this as "new homepage" or "full store rebuild" (see risk below)

## 9. Risks

- **The live store is on Shopify with EMI apps and payment integrations.** This demo does not replace any of that. If the owner says "ship it", the real work is a theme rebuild or a headless Shopify build, which is a much bigger scope and price. Decide your pitch position before the meeting.
- Heavy animation can make the page worse on low-end Android phones. Keep the pinned section single and optional.
- Price and claim drift: the site's claims carry asterisks (warranty, BHP gain, openable body). Keep them. Do not strip the qualifiers for a cleaner look.