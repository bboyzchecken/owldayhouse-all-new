# The Gang Technology — Design System

> Reverse-engineered from **https://thegang.tech** for use as a build reference with **Devin + Claude**.
> Companion files in this folder: `tokens.json` (machine-readable), `theme.css` (CSS variables), `tailwind.config.js` (drop-in theme).

---

## 0. How to use this with Devin / Claude

Paste the block below at the top of any build task so the agent stays on-brand:

```
You are building UI for The Gang Technology (thegang.tech), a Bangkok-based
software & data engineering company. Follow the design system in
thegang-design-system/ exactly:
- Import tokens from tokens.json; never hardcode colors/spacing — use tokens.
- Primary brand color is #193383 (navy). Light surfaces are white/#F5F7FB;
  the footer and CTA band are navy with white text.
- Headings use the display font; body uses the body font. Both MUST render Thai
  and Latin (the site is bilingual: English UI, Thai blog/content).
- Every section follows: EYEBROW label → large heading (1 word may be italic
  for emphasis) → short intro → optional CTA.
- Components and page templates are specified in DESIGN_SYSTEM.md §6–7. Reuse
  them; don't invent new patterns without flagging it.
- Quality floor: responsive to 360px, visible keyboard focus, prefers-reduced-
  motion respected, WCAG AA contrast.
```

### Confidence legend
- ✅ **Confirmed** — read directly from the live site.
- ⚠️ **Derived** — designed to match the brand; verify before brand-critical work.

> **Why some values are derived:** the live CSS bundle and computed styles could
> not be machine-read in this session (browser extension offline, raw HTML
> blocked). The **brand color `#193383` is confirmed** (it is the `theme-color`
> on every page), as is the **overall layout, component set, and content**.
> Exact **font faces, the full secondary palette, and precise spacing** are
> derived to harmonise with the confirmed material. To lock them to pixel-exact
> values, reconnect Chrome and ask for a styles pass.

---

## 1. Brand foundations

**Who:** The Gang Technology Co., Ltd. — full-service software + data + marketing partner, Bangkok.
**Positioning line (H1, home):** "Your Full-Service Software & Marketing Partner for Data-driven Transformation."
**Tagline:** "Empowering businesses through innovative technology solutions." · "TOGETHER TO BE BETTER".
**Personality:** confident, modern, technical-but-human, collaborative. Corporate-clean, not playful — except the **Career** page, which is intentionally warmer (emoji, casual copy).

### Logo ✅
- Two lockups: **dark logo** (`thegang-logo.png`) on light backgrounds; **white logo** (`thegang-logo-white.png`) on navy (footer, CTA band, mobile menu).
- Always pick the variant that keeps the wordmark legible; never put the dark logo on navy.

### Voice & tone
- UI / marketing: English, sentence-or-title case, active voice, benefit-led.
- Section labels (eyebrows) and some headings use **ALL CAPS** ("OUR SERVICES", "BENEFITS & PERKS", "CURRENT VACANCIES").
- Arrow affordances on links: `Learn more →`, `Read more →`, `View all →`.
- Blog/long-form content is **Thai**. All type must therefore support Thai glyphs.

---

## 2. Color

`#193383` is the anchor. The system is **monochromatic navy + neutrals**, with one brighter blue accent for links/highlights and standard semantic colors for forms.

| Token | Hex | Use | Conf. |
|---|---|---|---|
| `primary` | `#193383` | Brand, primary buttons, links, key headings | ✅ |
| `primary.hover` | `#142A6B` | Hover state | ⚠️ |
| `primary.active` | `#0F1F4E` | Active/pressed | ⚠️ |
| `blue.50` | `#EEF1FA` | Tints, hover fills | ⚠️ |
| `blue.100` | `#D8DFF3` | Subtle backgrounds, chips | ⚠️ |
| `blue.500` | `#2F4BA8` | Interactive mid-tone | ⚠️ |
| `accent` | `#2F7BFF` | Bright highlight, inline links | ⚠️ |
| `accent.soft` | `#EAF1FE` | Accent background wash | ⚠️ |
| `ink` | `#0E1320` | Headings / strongest text | ⚠️ |
| `body` | `#2B3242` | Default body text | ⚠️ |
| `muted` | `#5C6575` | Secondary text, captions | ⚠️ |
| `line` | `#E2E6EE` | Borders, dividers | ⚠️ |
| `surface` | `#FFFFFF` | Cards, base surface | ✅ |
| `surface.subtle` | `#F5F7FB` | Alternating section bg | ⚠️ |
| `dark` | `#0F1F4E` | Footer + CTA band bg | ⚠️ |
| `dark.alt` | `#142A6B` | Dark section variant | ⚠️ |
| `on-dark.muted` | `#AEB8D4` | Muted text on navy | ⚠️ |
| `success` | `#1FA971` | Form success / valid | ⚠️ |
| `error` | `#DC2B3A` | Form error / required | ⚠️ |
| `warning` | `#E0A100` | Warnings | ⚠️ |
| `info` | `#2F7BFF` | Informational | ⚠️ |

**Rules**
- Primary actions = filled `primary`. Secondary actions = outline `primary`.
- On navy backgrounds, buttons flip to **white fill / navy text**; body text is white, secondary text `on-dark.muted`.
- Keep accent usage sparse — it should read as a highlight, not a second brand color.
- Maintain WCAG AA: `primary` on white ≈ 9.7:1 (passes); never put `muted` text on `surface.subtle` below 4.5:1.

---

## 3. Typography ⚠️ (verify faces)

Bilingual requirement drives the choices — every face must cover **Thai + Latin**.

| Role | Family | Notes |
|---|---|---|
| Display / headings | `Anuphan, "Plus Jakarta Sans", system-ui` | Geometric, modern, Thai-capable |
| Body / UI | `"IBM Plex Sans Thai", Inter, system-ui` | Readable at small sizes, Thai-capable |
| Mono / data | `"IBM Plex Mono", ui-monospace` | Stat figures, code (dev brand) |

> Swap `--font-display` / `--font-body` once the live faces are confirmed; the rest of the system is font-agnostic.

### Type scale

| Token | Size | Line height | Weight | Role |
|---|---|---|---|---|
| `display-2xl` | 60px / 3.75rem | 1.05 | 800 | Hero headline (desktop) |
| `display-xl` | 48px / 3rem | 1.1 | 700 | Large hero / page title |
| `display-lg` | 36px / 2.25rem | 1.15 | 700 | Section title |
| `h1` | 32px | 1.2 | 700 | |
| `h2` | 24px | 1.25 | 700 | |
| `h3` | 20px | 1.3 | 600 | |
| `h4` | 18px | 1.4 | 600 | |
| `body-lg` | 18px | 1.6 | 400 | Lead paragraphs |
| `body` | 16px | 1.6 | 400 | Default |
| `body-sm` | 14px | 1.55 | 400 | Meta, dates |
| `caption` | 12px | 1.4 | 500 | Fine print |
| `eyebrow` | 13px | 1 | 600 | UPPERCASE, letter-spacing 0.12em |
| `button` | 15px | 1 | 600 | |

**Emphasis signature:** in display headings, a single keyword may be set **italic** to highlight it — e.g. "Ready to *Transform* Your Business?". Use once per heading, max.

---

## 4. Spacing, radius, elevation, motion

- **Spacing scale (8pt):** 4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64 · 80 · 96 · 128 px.
- **Section rhythm:** vertical padding **96px desktop / 56px mobile**. Alternate `surface` and `surface.subtle` between sections for separation.
- **Container:** max-width **1200px**, gutter 24px.
- **Radius:** sm 6 · md 10 · lg 16 · xl 24 · 2xl 32 · full. Buttons 10px (pill variant available), cards 16px.
- **Shadow:** `sm 0 1px 2px`, `md 0 4px 16px`, `lg 0 12px 32px` — all `rgba(15,31,78,·)` (navy-tinted). Focus ring `0 0 0 3px rgba(47,123,255,.45)`.
- **Breakpoints:** 640 / 768 / 1024 / 1280 / 1536.
- **Motion:** durations 150 / 250 / 400ms; easing `cubic-bezier(0.4,0,0.2,1)`. Signature motions: **stat count-up** from 0 on scroll-in, **fade-up reveal** on sections, **hover lift** (`translateY(-4px)` + `shadow.lg`) on cards. Respect `prefers-reduced-motion`.
- **z-index:** dropdown 1000 · sticky nav 1100 · overlay 1200 · modal 1300 · toast 1400.

---

## 5. Layout primitives

- **Eyebrow + heading + intro** is the universal section opener.
- **12-column** mental model; common grids: services 2-up, why-us/benefits 4-up (2-up tablet, 1-up mobile), team C-level 3-up, blog 4-up, team gallery dense masonry.
- Content blocks alternate **text-left / media-right** then mirror.
- Sticky top navigation; everything else flows in stacked full-width sections.

---

## 6. Component catalog

Each entry: what it is → anatomy → states/notes.

### 6.1 Top navigation ✅
Sticky bar: logo (left) · links `Home / Services / Blog / Team / Contact / 👋 Career` (center-right) · **Get In Touch** primary button (right). Mobile: hamburger → full-screen navy overlay with white logo + stacked links. States: active link emphasized; transparent-over-hero → solid on scroll (optional).

### 6.2 Buttons
- **Primary:** navy fill, white text, radius 10px, padding 14×24, weight 600. Hover → `primary.hover`, lift none, focus ring.
- **Secondary:** transparent, navy text + 1px navy border. Hover → `accent.soft` fill.
- **On-dark:** white fill, navy text (used on navy CTA band).
- **Uppercase CTA variant:** `GET A CONSULTATION`, `VIEW JOB OPENINGS` — same shapes, letterspaced caps.
- Optional trailing `→` for navigational CTAs.

### 6.3 Arrow link
Text link in `primary`/`accent` with trailing `→`; underline-on-hover or arrow nudge `translateX(4px)`.

### 6.4 Eyebrow label
Uppercase 13px, letter-spacing 0.12em, color `primary`. Sits directly above a section heading.

### 6.5 Stat counter ✅
Large number (display weight, `mono` optional) + small caps label beneath. Animates 0→value on scroll. Examples: `99+ Team Members`, `4 Disciplines`, `1 Vision`; home: `crew / clients / projects`.

### 6.6 Service card ✅
Title → description → `Learn more →`. On the Services page, paired with a big **01 / 02** numeral and a bulleted capability list. Numerals are a real sequence device — keep them only where order matters.

### 6.7 Feature / "Why choose us" card ✅
Icon (SVG, navy) → `h3` title → 1–2 line description. 4-up grid. Examples: Innovative Solutions, Experienced Team, Collaborative Approach, Reliable Support.

### 6.8 Blog card ✅
Cover image (16:9) → date (`body-sm`, muted) → title (`h3`, clamp 2 lines) → excerpt (clamp 2–3 lines) → `Read more →`. Hover lift. Grid 4-up → 1-up mobile.

### 6.9 Team member card ✅
Portrait (rounded, consistent crop) → name (`h4`) → role (`body-sm`, muted). C-Level shown as labeled cards; wider team as a dense portrait gallery (no labels).

### 6.10 Benefit card ✅
Icon → benefit title → qualifier line (e.g. "10,000THB/Year", "600THB/Month"). Compact, many per grid. Include the disclaimer footnote pattern beneath the grid.

### 6.11 Job/vacancy card ✅
Title (`h3`) → meta `Full Time · {Department}` → **View Position** link/button. Sits under filter pills.

### 6.12 Filter pills / tabs ✅
Pill row: `All / Software / Operations / Marketing` (career) — selected pill = navy fill/white; rest = outline. Also used as content tabs (`Mission / Vision / Story` on home about block).

### 6.13 Contact info card ✅
Leading SVG icon (location/email/phone/time) → label/value. Grouped beside an embedded map (`.webp` static map image + "View on Google Maps" link).

### 6.14 Logo cloud ✅
"Trusted by leading organisations" + greyscale partner logos row.

### 6.15 Forms & inputs ✅
- **Contact form:** standard fields + **consent checkbox** with inline link to Privacy Policy (required) → `CONTACT FOR CONSULTATION` submit → **success modal** ("Your submission was successful…").
- **Job application form:** Resume upload (PDF/DOC/DOCX) + optional additional docs (PDF/DOC/DOCX/JPG/PNG) + consent (links to Recruitment Privacy Policy) → `Submit Application` → success modal.
- Input style ⚠️: surface white, 1px `line` border, radius 10px, padding 12×16, label above, focus → `primary` border + focus ring, error → `error` border + helper text, required marked with `*`.

### 6.16 Modal / dialog ✅
Centered card over a dimmed overlay (`overlay` z-index), title + body + **Close**. Used for form success.

### 6.17 CTA band ✅
Full-width **navy** section, white logo/text, eyebrow ("Ready to Start?") → big heading with one italic word ("Ready to *Transform* Your Business?") → kicker "TOGETHER TO BE BETTER" → two buttons (white-fill primary + outline-white). High-emphasis, appears near page ends.

### 6.18 Footer ✅
Navy background, 4 columns:
1. White logo + blurb + social icons (Facebook, LinkedIn, TikTok, Instagram).
2. **Navigation** links.
3. **Contact Us** (address, phone).
4. **Certified** (DBD Registered badge).
Bottom row: `© 2026 The Gang Technology Co., Ltd.` · Privacy Policy · Cookie Settings.

---

## 7. Page templates (section order)

**Home** — Nav → Hero (eyebrow `Technology Partner · Bangkok` / H1 / sub / `Get Started` + `View all Services`) → logo cloud → "What we do" about block (image + Mission/Vision/Story tabs + `Explore Our Services`) → stat counters → Core Services (2 cards) → Recent Blog Posts (4 cards + `View all →`) → CTA band → Footer.

**Services** — Nav → Hero (`What We Offer` / `OUR SERVICES` / intro / `GET A CONSULTATION` + illustration) → numbered service blocks (01, 02, each: title, paragraph, capability bullets) → "Why choose us" 4-card grid → Footer.

**Team** — Nav → Hero (`The Gang — Our People` / `Meet the Minds & Makers` / intro + stats `99+ / 4 / 1`) → C-Level card grid → full team portrait gallery → Footer.

**Contact** — Nav → Hero (`Get In Touch` / `GET A CONSULTATION` / intro) → two-column: contact form + (map image + contact info cards) → success modal → Footer.

**Career (list)** — Nav → Hero (`👋 Come join us` / `We build things together.` / intro / `See open roles`) → culture chip row (emoji tags) → `CURRENT VACANCIES` with filter pills + job cards → `BENEFITS & PERKS` grid + disclaimer → `ACTIVITIES` photo gallery → Footer. *(Warmer, more playful tone than the rest of the site.)*

**Career (detail)** — Nav → breadcrumb `All Positions` → badges `{Department}` `Full Time` → title → Responsibilities list (`…`) → Requirements list (`…`) → "Ready to join us?" recap → application form (uploads + consent) → success modal → Footer.

**Blog post** — Nav → `Back to Blog` → title → date → hero image → article body (`h2` section heads + inline images, generous line-height, Thai text) → Footer.

**Privacy Policy / Recruitment Privacy Policy** — Nav → prose legal page (single column, ~720px measure, `h2`/`h3` + body) → Footer.

---

## 8. Accessibility & quality floor
- Contrast WCAG AA min (navy-on-white passes comfortably; check muted-on-subtle).
- Visible keyboard focus on every interactive element (use `--focus-ring`).
- Respect `prefers-reduced-motion` (disable count-up/reveal/lift).
- Responsive down to **360px**; nav collapses to overlay; grids reflow 4→2→1.
- Forms: labels tied to inputs, required marked, errors announced, consent required before submit.
- Images need `alt`; decorative SVGs `aria-hidden`.

---

## 9. UX writing rules
- Buttons say the action ("Get In Touch", "Apply Now", "View Position"), kept consistent through the flow.
- Eyebrows label the section's purpose ("What We Offer", "Why Join Us", "Life at The Gang").
- Success/empty states give direction, in the product's voice, no apology ("Your submission was successful. We will reach back to you as soon as possible.").
- English for chrome; Thai is first-class for content — never clip Thai ascenders/descenders with tight line-heights (keep ≥1.55 on Thai body).

---

## 10. Open items to confirm (for a pixel-exact pass)
1. Exact **font families** (display + body) and weights actually loaded.
2. Full **secondary/accent palette** and any gradient usage.
3. Precise **button radius** (rounded vs pill) and input styling.
4. Real **section background alternation** and container width.
5. Hover/scroll **animation specifics**.

> Reconnect the Chrome extension and ask for a "styles extraction pass" — I'll read computed CSS + custom properties live and upgrade every ⚠️ to ✅.
