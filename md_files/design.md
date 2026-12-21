# SS MOTOCORP — design.md (Silencer-First Visual Spec)

> Companion to `plan.md`. Where this file and `plan.md` section 2.3 / section 4 disagree, **design.md wins**.
> Core change: the hero product is the **silencer / exhaust**, not the motorcycle. The bike is context, the exhaust is the star.

---

## 1. Reference analysis

Two concept designs were supplied. They are inspiration for patterns, not templates to copy.

### Reference A — light "Ducati Diavel V4" concept
What it does well (take these):
- One product, huge, centred, on a soft elliptical "stage" with a floor shadow
- Neighbouring products peek in from the left and right edges, which tells the user "this is a carousel" without a label
- Row of **spec tiles** under the hero: icon, bold value, small label. Scannable in two seconds
- **Variant swatches** (colour dots) with a mini preview of the variant
- Big price top-right, big name top-left, tiny descriptor under each
- Pill navigation, one primary dark "Order" button

What to reject:
- Light grey background and red accent. Our direction is dark + electric yellow
- Rounded, soft, friendly corner radius (about 16 to 24px). Ours is sharper, industrial (2 to 6px on cards, pills only for nav and tags)
- Generic spec values like fuel type and mileage. Our tiles must carry silencer facts (section 6.2)

### Reference B — dark "Moto Speed" concept
What it does well (take these):
- **Ghost word** behind the product ("PERFECTED"), huge, very low contrast, partly covered by the product. Gives depth without any 3D engine
- Condensed bold headline in white, small calm body copy beside it, generous negative space
- **Film grain / noise** on the dark surface. Makes flat black feel like material
- Minimal chrome: tiny logo, one menu pill, vertical dot pagination on the left
- Price block with a small label, two CTAs (one filled, one text)

What to reject:
- Low-contrast grey on grey for secondary text. We use yellow and white for anything that must be read
- Heavy laptop mockup framing. Ship the site itself

### Combined recipe
Reference B's atmosphere (dark, grain, ghost word) + Reference A's structure (product stage, carousel peek, spec tiles, variant swatches) + SS Motocorp's yellow as the single accent.

---

## 2. Visual language

| Element | Spec |
|---|---|
| Mood | Garage at night, one spotlight on a metal object |
| Surfaces | Near-black, layered: `--bg-0` page, `--bg-1` panels, `--bg-2` tiles |
| Lighting | One soft top-down spotlight cone behind the product (radial gradient, about 6 to 10% white at centre fading to transparent) |
| Texture | Fine film grain over everything, low opacity (about 4 to 6%), static PNG/SVG noise tile, no animation |
| Depth | Ghost word behind product, product shadow ellipse on a floor line, subtle vignette |
| Accent | `--volt` yellow only on actions, key numbers, active states, thin rules |
| Metal | Let the product photography supply the shine. Do not add fake gloss overlays |

### Signature visual: the "Stage"
A reusable `SilencerStage` component:
1. Background spotlight (radial gradient)
2. Ghost word (series name, uppercase, 14 to 22vw, `rgba(255,255,255,0.05)`)
3. Product cut-out image, large, slightly rotated to a 3/4 angle if the photo allows
4. Floor ellipse: a thin 1px `--line` ellipse plus a blurred black shadow under the product
5. Yellow hairline under the stage, 1px, 40% opacity

---

## 3. Tokens

Colour hex values for yellow are estimates until verified in DevTools (see plan.md section 1).

```css
:root {
  --bg-0: #0a0a0b;
  --bg-1: #121214;
  --bg-2: #1a1a1d;
  --bg-3: #232327;
  --line: rgba(255, 255, 255, 0.09);
  --line-strong: rgba(255, 255, 255, 0.18);

  --text: #f4f4ef;
  --text-muted: #a3a3a8;
  --ghost: rgba(255, 255, 255, 0.05);

  --volt: #e5f200;
  --volt-hover: #f1ff4d;
  --volt-dim: #b5bf00;
  --on-volt: #0a0a0b;

  --heat-a: #5b4bff;
  --heat-b: #c9a227;

  --radius-sm: 2px;
  --radius-md: 6px;
  --radius-pill: 999px;

  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
}
```

---

## 4. Typography

| Role | Font | Settings |
|---|---|---|
| Hero headline, product name | Big Shoulders Display | weight 800 to 900, uppercase, line-height 0.9, tracking 0 to 0.02em |
| Ghost word | Big Shoulders Display | weight 900, uppercase, line-height 0.8 |
| Body, buttons, nav | Barlow | 400 / 500 / 600, line-height 1.6 |
| Spec values, prices, labels | JetBrains Mono (or Barlow Semi Condensed 600) | tabular numbers, labels uppercase with 0.12em tracking |

Fallback pairing if Big Shoulders feels too stylised: Barlow Condensed (headline) + Barlow (body).

Fluid sizes:

```css
:root {
  --fs-ghost: clamp(6rem, 3rem + 20vw, 22rem);
  --fs-hero: clamp(3rem, 1.6rem + 7vw, 8rem);
  --fs-h2: clamp(2.25rem, 1.4rem + 3.6vw, 5rem);
  --fs-h3: clamp(1.5rem, 1.2rem + 1.2vw, 2.25rem);
  --fs-price: clamp(2rem, 1.4rem + 2.4vw, 4rem);
  --fs-body: clamp(1rem, 0.96rem + 0.2vw, 1.125rem);
  --fs-label: 0.75rem;
}
```

---

## 5. Layout and spacing

- 8px base unit. Steps: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160
- Container max 1440px, gutters `clamp(20px, 4vw, 64px)`
- Desktop 12 columns, mobile 4 columns, gap 24px / 16px
- Section padding `clamp(80px, 12vw, 160px)`
- Spec tiles: 16px gap, 24px inner padding, `--bg-2` fill, 1px `--line` border, radius 6px
- Tap targets minimum 48px, primary buttons 56px

---

## 6. The silencer showcase (this replaces the plain hero and "featured systems" from plan.md)

One continuous, full-viewport-plus section that works as the hero AND the product configurator.

### 6.1 Desktop wireframe

```
+--------------------------------------------------------------------------+
| [menu pill]            SS MOTOCORP logo             [search][user][cart] |
+--------------------------------------------------------------------------+
| TITAN SERIES                                          Rs. 70,000         |
| Full Titanium 2 x 2 System                  [strike] Rs. 80,000          |
| For Interceptor 650 / GT 650                 Limited time intro price    |
|                                                                          |
|   o        G H O S T   W O R D   "T I T A N"        o  (vertical dots)   |
|  prev   [        SILENCER CUT-OUT ON STAGE        ]   next              |
|  peek   [        spotlight + floor ellipse        ]   peek              |
|                                                                          |
|                       [  <-   ->  ]                                      |
+--------------------------------------------------------------------------+
| [Material] [DB Killer] [Sound Note] [Tuning] [Body] [Warranty*]   [Finish|
|  tiles in 2 rows x 3                                               swatches + CTA]
+--------------------------------------------------------------------------+
```

### 6.2 Spec tiles (silencer-specific)
Only use facts already published on ssmotocorp.com. **Never invent weight, dB, or horsepower numbers.**

| Tile | Value | Label |
|---|---|---|
| Material | 304 Stainless Steel (Titan Series: Titanium) | Body |
| DB Killer | Removable | Noise control |
| Sound | Distinctive | Sound note |
| Tuning | None needed | Even for full system |
| Body | Repackable* | Openable exhaust body |
| Warranty | Lifetime* | On 304 SS body |

Optional 7th tile: "5+ BHP*" with label "In full systems". Keep the asterisk and a small footnote line: "*Terms apply. See warranty and product pages."

Tile anatomy: line icon (lucide), value in bold display or mono, label in muted small caps. Hover: border becomes `--volt`, icon turns yellow, 200ms.

### 6.3 Carousel behaviour
- Items (real products, see plan.md section 5): Titan Series 2x2, Limited Edition Scrambler 2x2, 2x2 Fat Cans, Adaptable Slip-On Silencer pair (Fat Cans, from Rs. 21,500)
- Active item centred and full size. Previous and next items peek at the edges at about 35% scale, 40% opacity, slightly blurred
- Controls: pill with left/right arrows centred under the stage. Keyboard arrows work. Swipe works on mobile
- Switching item: ghost word crossfades, product slides 80px with a 500ms ease-out, price and name update with a small vertical text roll, spec tiles update values with a 200ms fade
- Vertical dot pagination on the left (desktop only), active dot yellow
- Auto-advance: off. The owner should control the demo

### 6.4 Finish selector (swatches)
Dots at the right end of the tile row, like Reference A's colour picker, plus a small preview thumbnail of the exhaust in that finish.

| Swatch | Meaning |
|---|---|
| Polished steel | Mirror-finish 304 SS |
| Black | Black finish (the live site lists a black-finish slip-on for the Shotgun 650) |
| Titanium heat-tint | Blue/gold gradient (Titan Series look) |

**VERIFY with the client** which finishes exist per model. If only one finish exists for a product, hide the selector for it. Do not show a swatch for a finish you do not have a photo of. No invented price deltas.

### 6.5 CTAs
- Primary: "Explore this system" (yellow, scrolls to the Six Things section)
- Secondary text button: "Check my bike fitment" (scrolls to Fitment Selector)
- Demo behaviour: product-level actions show the Toast "Demo only. Full store lives on ssmotocorp.com"

### 6.6 Mobile (375px design width)
- Order: ghost word, stage with product, name, price, dots, controls, tiles (2 columns), swatches, CTAs
- Peeking neighbours reduced to 12% visible slivers
- Tiles become 2 x 3 grid; swatches go on their own row
- Ghost word 28vw max, stays behind the product

---

## 7. Other sections (silencer-focused adjustments)

| Section | Adjustment |
|---|---|
| USP strip | Keep as a slim marquee under the header. Mono type, yellow separators |
| Fitment selector | Pill-shaped dropdown row: Brand, Model, Result. Result shows the silencer cards from the carousel set that fit. Style the pills like Reference A's nav pills, in dark |
| Six things that make us stand apart | 3 x 2 grid of numbered tiles ("01" to "06"), each with a close-up crop of the metal. Ghost numeral behind each |
| Anatomy (pinned signature moment) | Use a silencer as the pinned object. Callouts: 304 SS body, removable DB killer, repackable body, heat-tint titanium. Same stage styling as 6.1 |
| Sound | Keep the waveform band. Audio only with real recordings |
| KTM Adventure 390 accessories | Secondary section. Smaller cards, no stage. Keeps the site honest about the full catalogue without diluting the silencer story |
| Dealer CTA, Insta grid, Footer | As in plan.md |

---

## 8. Component list

| Component | Notes |
|---|---|
| `SilencerStage` | Spotlight, ghost word, product image, floor ellipse. Props: `ghostWord`, `image`, `alt` |
| `GhostWord` | Pure CSS text, `aria-hidden`, `user-select: none` |
| `GrainOverlay` | Fixed full-screen, `pointer-events: none`, low opacity noise tile |
| `ProductCarousel` | Scroll-snap on mobile, controlled index on desktop |
| `SpecTile` | Icon, value, label, hover state |
| `FinishSwatch` | 28px dot, 2px ring in `--volt` when active, `aria-pressed` |
| `PillNav` | Nav items as pills, active one filled |
| `PriceBlock` | Label, strike-through compare price, main price in mono |
| `Button` (primary, ghost, text) | As plan.md 4.4 |
| `Toast` | Demo-only message |

---

## 9. Motion

- Durations: UI 200 to 300ms, stage transitions 500 to 700ms, reveals 600 to 900ms
- Easing: `--ease-out`
- Ghost word: very slow horizontal drift (about 2 to 4% of its width over scroll distance), transform only
- Product: slight upward float on hover (6px), shadow ellipse scales in sync
- Tiles stagger in at 60ms intervals
- Grain overlay is static. Do not animate it, it costs performance and distracts
- `prefers-reduced-motion`: no drift, no float, no stagger; instant crossfades

---

## 10. Imagery requirements (the biggest risk to this design)

The stage only works if the silencer images are **clean cut-outs with a transparent background**. The live site mostly has lifestyle photos of exhausts mounted on bikes. The product shots in the "You may also like" row (silencer pair on a light background) are the closest to usable.

Needed per product:
- 1 hero cut-out PNG/WebP with transparency, about 2400px wide, 3/4 angle
- 1 close-up detail crop (weld, DB killer, end cap) for the Six Things tiles
- Consistent lighting direction across all cut-outs (light from top-left)

Process:
- Ask the client for original studio photos on plain backgrounds (best)
- Otherwise remove backgrounds yourself. The open-source `rembg` Python tool is one option (**VERIFY** current install and license before relying on it), or an online background remover
- Add a soft shadow in CSS, do not bake shadows into the cut-out
- Save as WebP/AVIF through `next/image`. Name files `titan-2x2-hero.webp`, `titan-2x2-detail-1.webp`

If a cut-out is not available for a product, use a framed photo card instead of the stage and mark it "Cut-out needed" in the code comments. Do not use stock photos of other brands' exhausts.

---

## 11. Accessibility

- Ghost words are `aria-hidden`. The product name in the real `h1`/`h2` carries the meaning
- Yellow on black and black on yellow both used for text, **VERIFY** contrast with a checker
- Carousel: buttons labelled ("Previous system", "Next system"), live region announces the new product name
- Swatches have text labels for screen readers ("Black finish")
- Focus ring: 2px `--volt`, 2px offset
- Grain overlay must not reduce text contrast below AA: keep opacity low and test

---

## 12. Do and Don't

Do:
- Keep one accent colour
- Let the product dominate: at least 55% of the hero viewport height
- Use real claims, with asterisks
- Test on a real phone

Don't:
- Add 3D/WebGL in v1
- Show numbers we cannot source (weight, dB, dyno)
- Use more than 2 font families plus the mono
- Mix rounded-pill cards with sharp industrial cards
- Put the motorcycle photo larger than the silencer in the hero

---

## 13. Acceptance checklist

- [ ] Hero shows a silencer cut-out on the Stage with ghost word at 375px, 768px and 1440px
- [ ] Carousel switches between 4 products with keyboard, swipe and buttons
- [ ] Spec tiles change per product and contain only sourced facts
- [ ] Finish selector hidden for products without verified finishes
- [ ] Grain overlay present, text still readable
- [ ] No layout shift when images load (set explicit aspect ratios)
- [ ] Reduced-motion mode works
- [ ] `npm run build` passes; Lighthouse run on deployed URL and results reported honestly