# Juku-Ops — Liquid Glass on SpaceX Black

A complete, reusable design pack for an AI/automation product brand built on a SpaceX-flavored aesthetic: true-black surfaces, electric mission-blue highlights, monospace spec readouts, and authentic refraction-based liquid glass.

Drop this into any new project and you'll be able to ship a brand-coherent landing page in a day. Copy / fork / adapt freely.

---

## 0. TL;DR — 60-Second Identity

| Pillar | Decision |
| --- | --- |
| **Mood** | Engineering-grade. Quiet confidence. The instrument panel of a clean spacecraft. |
| **Surface** | True black `#000`, no off-blacks. |
| **Primary ink** | Pure white `#FFFFFF`. |
| **Highlight** | Electric mission blue `#2A9FFF` — used sparingly. |
| **Atmosphere** | Deep mission blue `#1B5BB8` — backdrop only. |
| **Typography** | `Inter Tight` (display + body) + `JetBrains Mono` (specs / data). |
| **Glass** | Real refraction via SVG `feDisplacementMap`, chained into `backdrop-filter` on Chromium. |
| **Motion** | Slow, rare, deliberate. Per-word headline reveals. Parallax starfield. Magnetic CTAs. |
| **Headline voice** | Imperative + outcome. Two beats, one italic accent. |
| **Copy voice** | Operator-grade. Short. Concrete numbers. No buzzwords. |

---

## 1. Brand Spirit

Juku-Ops is an AI/automation studio for mid-market operators and government. The brand promise — *"Lift the hours. Ship what's missing. Run it for you."* — drives every visual choice:

- **Lift** = clarity, calm, white-space.
- **Ship** = engineering credibility, monospace specs, hard numbers.
- **Run it for you** = serene, always-on, gently animated.

The aesthetic anchors on SpaceX.com because that site nails the same posture: world-class engineering rendered as a calm, dark, declarative interface. We borrow the *posture*, not the iconography.

---

## 2. Color Tokens

```css
:root {
  /* Surfaces — true black with cool elevation */
  --bg-0: #000000;       /* canvas */
  --bg-1: #050608;       /* subtle elevation */
  --bg-2: #0A0C10;       /* card under-tint */
  --bg-3: #11131A;       /* inset surfaces */
  --bg-4: #1A1D26;       /* deepest elevation */

  /* Ink */
  --ink:        #FFFFFF; /* primary */
  --ink-body:   #C8CCD3; /* paragraph */
  --ink-dim:    #888C97; /* secondary copy */
  --ink-faint:  #5A5F69; /* labels, helper */

  /* Lines */
  --line-soft:   rgba(255, 255, 255, 0.04);
  --line:        rgba(255, 255, 255, 0.08);
  --line-strong: rgba(255, 255, 255, 0.18);

  /* Glass */
  --glass-bg:        rgba(255, 255, 255, 0.028);
  --glass-bg-strong: rgba(255, 255, 255, 0.055);
  --glass-border:    rgba(255, 255, 255, 0.11);

  /* Accent — mission blue is the *only* tactical color */
  --accent:        #2A9FFF;
  --accent-blue-2: #5BC0FF;
  --accent-deep:   #0A4FAB;
  --accent-glow:   rgba(42, 159, 255, 0.50);
  --accent-soft:   rgba(42, 159, 255, 0.10);

  /* Atmosphere — backdrop only, never on UI */
  --atmosphere:    #1B5BB8;
  --atmosphere-2:  #0E2A55;
}
```

### Usage rules
1. **One accent.** Electric blue. Never green, never amber, never magenta. The brand is monochrome with a single mission-blue temperature.
2. **White is structural, blue is tactical.** Use white for headings, paragraphs, primary CTAs, brand mark. Use blue for indicators, hover states, hero italic, mono labels, links, the gradient `−%` in pricing.
3. **No off-blacks.** Page canvas is `#000`. Cards float as glass on black, never as a separate dark grey card.
4. **Status colors are derivative, not branded.** Red used only for `example__block--problem` left-rail; never in nav, brand, or marketing copy.

---

## 3. Typography

### Stack

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

```css
body {
  font-family: "Inter Tight", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}
.spec, .stat__value, .stat__label, .lane__num,
.example__foot-value, .compare__save, .tl__week {
  font-family: "JetBrains Mono", "SF Mono", Menlo, monospace;
}
```

### Scale

| Role | Size | Tracking | Weight |
| --- | --- | --- | --- |
| Hero h1 | `clamp(48px, 8.4vw, 124px)` | `-0.055em` | 700 |
| Section h2 | `clamp(34px, 4.4vw, 56px)` | `-0.035em` | 600 |
| Card h3 | 21–26px | `-0.02em` | 600 |
| Body | 15–17px | `-0.01em` | 400 |
| Kicker (tracked) | 10.5px | `0.32em` UPPERCASE | 600 |
| Spec label (mono) | 10–11px | `0.18em` UPPERCASE | 600 |

### Patterns

- **Hero headline:** two visible beats + one italic gradient accent.
  Example: `Lift the hours. <br/> Ship what's missing. <em>Run it for you.</em>`
- **Italic gradient:** the `<em>` runs a slow `aurora-text` keyframe across white → light blue → mission blue → white.
- **Spec readouts:** wrap stat values + labels in mono with bracketed prefixes: `[ HRS 01 ] 186K — Hours pulled back · last quarter`.
- **Kickers always tracked.** Microbar before the text via `::before` pseudo-element (1px × 14px blue line).

---

## 4. The Liquid Glass Recipe (5 Layers)

Liquid Glass on a SpaceX-black canvas is identical to the canonical recipe but tuned for low-luminance backgrounds.

### 4.1 SVG distortion field (in `<svg class="sr-only">` defs)
```html
<filter id="lg-water" x="-30%" y="-30%" width="160%" height="160%">
  <feTurbulence type="fractalNoise" baseFrequency="0.004 0.006" numOctaves="3" seed="9" result="noise"/>
  <feGaussianBlur in="noise" stdDeviation="2.5" result="softNoise"/>
  <feDisplacementMap in="SourceGraphic" in2="softNoise" scale="90"
                     xChannelSelector="R" yChannelSelector="G"/>
</filter>
<filter id="lg-card" x="-20%" y="-20%" width="140%" height="140%">
  <feTurbulence type="fractalNoise" baseFrequency="0.006 0.009" numOctaves="3" seed="5" result="noise"/>
  <feGaussianBlur in="noise" stdDeviation="2" result="softNoise"/>
  <feDisplacementMap in="SourceGraphic" in2="softNoise" scale="55"
                     xChannelSelector="R" yChannelSelector="G"/>
</filter>
```

### 4.2 Glass base
```css
.glass {
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: var(--radius-lg);
  isolation: isolate;
  overflow: hidden;
  backdrop-filter: blur(14px) saturate(170%);
  -webkit-backdrop-filter: blur(14px) saturate(170%);
  box-shadow:
    0 8px 30px rgba(0, 0, 0, 0.70),
    0 1px 0 rgba(255, 255, 255, 0.06) inset,
    0 0 0 1px rgba(255, 255, 255, 0.025) inset;
}
```

### 4.3 Real refraction (Chromium chain → fallback elsewhere)
```css
@supports (backdrop-filter: url(#x)) {
  .glass--card { backdrop-filter: url(#lg-card) blur(14px) saturate(170%); }
  .glass--strong { backdrop-filter: url(#lg-water) blur(16px) saturate(180%); }
}
@supports not (backdrop-filter: url(#x)) {
  .glass::after {
    content: "";
    position: absolute; inset: -8px;
    filter: url(#lg-card);
    opacity: 0.65;
    pointer-events: none;
    z-index: -1;
  }
}
```

### 4.4 Sheen layer (top inner glow)
```css
.glass::before {
  content: "";
  position: absolute; inset: 0;
  background: linear-gradient(160deg,
    rgba(255, 255, 255, 0.10) 0%,
    rgba(255, 255, 255, 0)   30%);
  pointer-events: none;
}
```

### 4.5 Pointer-tracked highlight
```css
.glass--card { --mx: 50%; --my: 50%; }
.glass--card.is-hovering::after {
  content: "";
  position: absolute; inset: 0;
  background: radial-gradient(420px 420px at var(--mx) var(--my),
    rgba(91, 192, 255, 0.18) 0%,
    transparent 60%);
  pointer-events: none;
  mix-blend-mode: screen;
}
```

JS — pointer tracking:
```js
card.addEventListener('pointermove', e => {
  const r = card.getBoundingClientRect();
  card.style.setProperty('--mx', ((e.clientX - r.left) / r.width  * 100) + '%');
  card.style.setProperty('--my', ((e.clientY - r.top)  / r.height * 100) + '%');
  card.classList.add('is-hovering');
});
```

---

## 5. Backdrop System (4 layers + scroll progress)

Drop these inside `<body>` once. The order matters — they stack from back to front.

```html
<div class="scroll-progress" aria-hidden="true"></div>
<div class="backdrop" aria-hidden="true">
  <div class="starfield"></div>
  <span class="blob blob--lime"></span>
  <span class="blob blob--violet"></span>
  <div class="horizon"></div>
  <div class="grid-veil"></div>
  <div class="vignette"></div>
</div>
```

```css
.backdrop {
  position: fixed; inset: 0; z-index: -1; overflow: hidden;
  background:
    radial-gradient(1200px 800px at 50% 110%, rgba(27, 91, 184, 0.32), transparent 65%),
    radial-gradient(900px 600px at 8% -10%, rgba(42, 159, 255, 0.08), transparent 60%),
    radial-gradient(900px 600px at 95% 0%, rgba(91, 192, 255, 0.05), transparent 60%),
    linear-gradient(180deg, #000 0%, #02040A 45%, #050D1F 100%);
}

.starfield {
  position: absolute; inset: 0;
  background-image:
    radial-gradient(1px 1px at 12% 22%, rgba(255,255,255,0.85), transparent 40%),
    radial-gradient(1px 1px at 38% 78%, rgba(255,255,255,0.70), transparent 40%),
    /* ...10+ pinpricks total, see styles.css for full list ... */
    radial-gradient(2px 2px at 6% 64%, rgba(91,192,255,0.65), transparent 40%);
  background-size: 360px 360px, 540px 540px, 720px 720px;
  background-repeat: repeat;
  opacity: 0.55;
  animation: starfield-drift 240s linear infinite;
  mask-image: radial-gradient(ellipse at 50% 30%, black 30%, transparent 90%);
}
@keyframes starfield-drift {
  0%   { background-position: 0 0, 0 0, 0 0; }
  100% { background-position: 360px -180px, -540px 360px, 720px -540px; }
}

.horizon {
  position: absolute; left: 0; right: 0; bottom: 38%; height: 1px;
  background: linear-gradient(90deg,
    transparent, rgba(91,192,255,0.45) 50%, transparent);
  filter: blur(0.6px);
}

.scroll-progress {
  position: fixed; left: 0; top: 0; height: 2px; width: 0%;
  background: linear-gradient(90deg, var(--accent) 0%, var(--accent-blue-2) 100%);
  box-shadow: 0 0 18px var(--accent-glow);
  z-index: 100;
  transition: width 80ms linear;
}
```

Width is updated from JS on scroll (see `script.js`).

---

## 6. Component Library

### 6.1 Buttons (SpaceX-style pill + shine sweep)

```html
<a class="btn btn--primary btn--lg">Book a discovery call <span aria-hidden="true">&rarr;</span></a>
<a class="btn btn--ghost btn--lg">See the cost breakdown</a>
```

```css
.btn {
  position: relative; overflow: hidden;
  display: inline-flex; align-items: center; gap: 8px;
  padding: 14px 26px;
  font: 700 12px/1 "Inter Tight", sans-serif;
  letter-spacing: 0.20em; text-transform: uppercase;
  border-radius: var(--radius-pill);
  border: 1px solid var(--line-strong);
  background: rgba(255, 255, 255, 0.04);
  color: var(--ink);
  text-decoration: none;
  transition: transform .2s, background .2s, border-color .2s, box-shadow .2s, color .2s;
  cursor: pointer;
}
.btn::after {
  content: ""; position: absolute; top: 0; left: -120%;
  width: 60%; height: 100%;
  background: linear-gradient(110deg,
    transparent, rgba(255,255,255,0.55) 50%, transparent);
  transform: skewX(-18deg);
  transition: left .9s cubic-bezier(.16,1,.3,1);
}
.btn:hover::after { left: 220%; }

.btn--primary {
  color: #000; font-weight: 700;
  background: #FFFFFF;
  border: 1px solid #FFFFFF;
  box-shadow:
    0 8px 22px rgba(255, 255, 255, 0.18),
    0 0 0 1px rgba(255, 255, 255, 0.5) inset;
}
.btn--primary:hover {
  border-color: var(--accent);
  box-shadow:
    0 14px 36px rgba(42, 159, 255, 0.38),
    0 0 0 1px rgba(42, 159, 255, 0.7) inset;
}
```

### 6.2 Kicker (microbar + tracked uppercase)

```html
<span class="kicker">Operations automation</span>
```

```css
.kicker {
  display: inline-flex; align-items: center; gap: 10px;
  font-size: 10.5px; letter-spacing: 0.32em; text-transform: uppercase;
  color: var(--ink-body); font-weight: 600;
  border: 1px solid var(--line-strong);
  padding: 7px 14px; border-radius: var(--radius-pill);
}
.kicker::before {
  content: ""; display: inline-block;
  width: 14px; height: 1px;
  background: var(--accent);
  box-shadow: 0 0 8px var(--accent-glow);
}
```

### 6.3 Stat (mono spec readout)

```html
<li class="stat">
  <span class="stat__label">[ HRS 01 ]</span>
  <span class="stat__value" data-count="186" data-suffix="K">0</span>
  <span class="stat__sub">Hours pulled back · last quarter</span>
</li>
```

Animated by JS counter (see §8).

### 6.4 Cost Comparison Card

```html
<article class="glass glass--card compare">
  <header class="compare__head">
    <span class="compare__type">Document automation</span>
    <span class="compare__chip">Lift</span>
  </header>
  <div class="compare__save">−68%</div>
  <div class="compare__body">
    <div class="compare__row compare__row--market">
      <span class="compare__label">Market</span>
      <span class="compare__detail">4–6 months · $180–280k</span>
    </div>
    <div class="compare__arrow">↓</div>
    <div class="compare__row compare__row--us">
      <span class="compare__label">Juku-Ops</span>
      <span class="compare__detail">3 weeks · ~$58–90k</span>
    </div>
  </div>
</article>
```

The `.compare__save` element runs a white→ice-blue gradient text fill (see styles.css).

### 6.5 Example Card (Problem / Solution / Timeframe)

```html
<article class="glass glass--card example">
  <header class="example__head">
    <span class="chip chip--sector">Insurance carrier</span>
    <span class="chip chip--time">6 weeks</span>
  </header>
  <h3>Claims document intake</h3>
  <div class="example__block example__block--problem">
    <span class="example__label">The current way</span>
    <p>Four staff routing inbound claim PDFs and emails for full days...</p>
  </div>
  <div class="example__block example__block--solution">
    <span class="example__label">What we'd ship</span>
    <p>Document classifier + auto-router. Reads each incoming, identifies type...</p>
  </div>
  <footer class="example__foot">
    <span class="example__foot-label">Live in</span>
    <span class="example__foot-value">6 weeks</span>
  </footer>
</article>
```

The problem block has a red 2px left rail; the solution block has a blue 2px left rail. Visually the eye reads top-to-bottom as a state-change diagram.

### 6.6 Lane (segmented offerings)

```html
<article class="glass glass--card glass--strong lane">
  <header class="lane__head">
    <span class="lane__num">Route 01</span>
    <span class="lane__name">Lift the hours</span>
  </header>
  <h3>Take repetitive computer work off your team's plate.</h3>
  <p class="lane__lede">...</p>
  <div class="lane__sub">
    <article class="lane__product">
      <header class="lane__product-head">
        <span class="lane__product-num">A</span>
        <h4>Process Lifters</h4>
      </header>
      <p>Document classification, data entry, system-to-system sync...</p>
      <span class="lane__product-tag">Invoices · claims · statements · exports</span>
    </article>
    <!-- ...second productized offering ... -->
  </div>
</article>
```

Inside each lane, two productized cards (A/B/C/D) sit on a faint divider. Hover lights the border and faintly tints the background blue.

### 6.7 Timeline

Vertical rail with chronological cards. The active step gets `tl__dot--live` (pulsing blue dot) and `tl__card--highlight` (electric-blue border).

### 6.8 Chips

```css
.chip { /* base pill, has pseudo dot */ }
.chip--live    { /* electric blue, pulsing dot */ }
.chip--building { /* ice blue, static dot */ }
.chip--sector  { /* neutral pill, no dot */ }
.chip--time    { /* electric-blue mono pill, no dot */ }
```

---

## 7. Motion System

A small palette of motion primitives. Use them sparingly.

| Primitive | Trigger | Duration | Easing |
| --- | --- | --- | --- |
| Per-word headline reveal | Page load | 0.9s × stagger 0.10s | `cubic-bezier(.16,1,.3,1)` |
| Aurora text gradient drift | Persistent | 14s ease-in-out infinite | — |
| Card reveal on scroll | IntersectionObserver | 0.7s | `cubic-bezier(.2,.7,.2,1)` |
| Card pointer tilt | Pointer move | RAF | — (linear track) |
| Card lens highlight | Pointer move | RAF | — |
| Magnetic CTA pull | Pointer move on `.btn--primary` | RAF | — |
| Button shine sweep | `::after` on hover | 0.9s | quart-out |
| Starfield drift | Persistent | 240s linear infinite | — |
| Star twinkle | Persistent (3 stars only) | 6s ease-in-out infinite | — |
| Backdrop parallax | Scroll | RAF, factor `-0.04` to `-0.10` | — |
| Scroll-progress bar | Scroll | 80ms linear | — |
| Scroll cue line drop | Persistent | 2.4s ease-in-out infinite | — |
| Stat counter | Reveal | 1.5s | cubic-out |

All motion respects `prefers-reduced-motion: reduce` — animations and parallax are disabled, all reveal targets snap to final state immediately.

### Hero reveal cascade (CSS-driven)

```css
.hero__title .word { opacity: 0; transform: translateY(28px) skewY(2deg); animation: word-rise .9s cubic-bezier(.16,1,.3,1) forwards; }
.hero__title .word:nth-child(1)  { animation-delay: 0.10s; }
/* ...up to nth-child(12)... */
.hero__sub[data-reveal].is-in    { transition-delay: 1.05s; }
.hero__cta[data-reveal].is-in    { transition-delay: 1.25s; }
.hero__stats .stat:nth-child(1)[data-reveal].is-in { transition-delay: 1.40s; }
/* ...etc... */
.scroll-cue { opacity: 0; animation: fade-in-cue 0.8s 1.6s forwards; }
```

Time budget: hero finishes settling around 2.0s. Anything slower feels theatrical, anything faster feels frantic.

---

## 8. Voice & Copy Patterns

Juku-Ops speaks like a senior engineer briefing a calm CEO. No jargon, no buzzwords, no hedging.

### Headline patterns
- **Two-beat imperative + italic outcome:** "Lift the hours. Ship what's missing. *Run it for you.*"
- **Declarative product description:** "Operations automation, end to end."
- **Tracked microcopy + concrete number:** "—68% — versus market quote, every time."

### Section heading pattern
Kicker (uppercase, tracked, mono indicator) → big white headline → 1–2 sentence dim-grey lede.

### Card copy pattern
Title (h3) → 1 sentence problem → 1 sentence solution → 1 number. Total 3–5 lines.

### Forbidden words
- "Cutting-edge", "innovative", "revolutionary", "best-in-class", "synergy", "leverage" (as a verb), "unleash", "world-class".
- "AI-powered" without an explanation. ("AI accelerates the boilerplate so seniors ship the work" — fine. "AI-powered platform" — banned.)

### Numbers
Always concrete. `60–75%`, `4–10 weeks`, `~$58–90k`, `186K hours`. Ranges allowed; vagueness banned.

---

## 9. Do / Don't

### Do
- Use white-as-ink, blue-as-tactical-highlight.
- Layer real refraction (`feDisplacementMap`) on glass — fall back to extruded blur on Firefox/Safari.
- Use mono only on numbers, labels, status. Body text stays Inter Tight.
- Animate slowly. Most things should breathe at 14–240s.
- Bracket spec labels: `[ HRS 01 ]`. It's the SpaceX engineering tell.

### Don't
- Don't add a second accent color (no green, no amber). Mission blue is enough.
- Don't use off-blacks for backgrounds (`#0A0A0A` looks tired next to true black glass).
- Don't put body copy in mono. It hurts readability.
- Don't use modal-style heavy drop shadows on cards. The shadow is `0 8px 30px rgba(0,0,0,0.70)` — calibrated, no more.
- Don't use the atmospheric blob colors (`--atmosphere`) anywhere on UI. They are backdrop-only.
- Don't animate everything. The starfield drifts. The headline reveals. The rest stays still until you touch it.

---

## 10. Starter HTML

Bare minimum to land the brand on a new page. ~120 lines total.

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>Juku-Ops — Lift the hours. Ship what's missing. Run it for you.</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css" />
</head>
<body>

<svg class="sr-only" aria-hidden="true">
  <defs>
    <filter id="lg-water" x="-30%" y="-30%" width="160%" height="160%">
      <feTurbulence type="fractalNoise" baseFrequency="0.004 0.006" numOctaves="3" seed="9" result="n"/>
      <feGaussianBlur in="n" stdDeviation="2.5" result="sn"/>
      <feDisplacementMap in="SourceGraphic" in2="sn" scale="90" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <filter id="lg-card" x="-20%" y="-20%" width="140%" height="140%">
      <feTurbulence type="fractalNoise" baseFrequency="0.006 0.009" numOctaves="3" seed="5" result="n"/>
      <feGaussianBlur in="n" stdDeviation="2" result="sn"/>
      <feDisplacementMap in="SourceGraphic" in2="sn" scale="55" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <symbol id="logo-mark" viewBox="0 0 36 36">
      <circle cx="18" cy="18" r="14" fill="none" stroke="currentColor" stroke-width="1.6" opacity="0.5"/>
      <circle cx="18" cy="11" r="2.6" fill="currentColor"/>
    </symbol>
  </defs>
</svg>

<div class="scroll-progress" aria-hidden="true"></div>
<div class="backdrop" aria-hidden="true">
  <div class="starfield"></div>
  <span class="blob blob--lime"></span>
  <span class="blob blob--violet"></span>
  <div class="horizon"></div>
  <div class="grid-veil"></div>
  <div class="vignette"></div>
</div>

<header class="nav">
  <div class="nav__inner glass glass--pill">
    <a href="#top" class="brand"><svg class="brand__mark"><use href="#logo-mark"/></svg><span class="brand__word">Juku-Ops</span></a>
    <nav class="nav__links">
      <a href="#what-we-build">What we build</a>
      <a href="#pricing">Pricing</a>
      <a href="#examples">Examples</a>
      <a href="#who">Who we work with</a>
    </nav>
    <a href="#contact" class="btn btn--primary">Discovery call</a>
  </div>
</header>

<main id="top">
  <section class="hero">
    <span class="kicker">Operations automation</span>
    <h1 class="hero__title">
      <span class="word">Lift</span> <span class="word">the</span> <span class="word">hours.</span><br/>
      <span class="word">Ship</span> <span class="word">what's</span> <span class="word">missing.</span>
      <em><span class="word">Run</span> <span class="word">it</span> <span class="word">for</span> <span class="word">you.</span></em>
    </h1>
    <p class="hero__sub">Juku-Ops designs, deploys, and operates custom automation for the businesses keeping the world running. AI does the heavy lifting under the hood; senior engineers ship the work. Delivered in <strong>4–10 weeks</strong>, at <strong>60–75% below</strong> traditional development shops.</p>
    <div class="hero__cta">
      <a href="#contact" class="btn btn--primary btn--lg">Book a discovery call <span>&rarr;</span></a>
      <a href="#pricing"  class="btn btn--ghost btn--lg">See the cost breakdown</a>
    </div>
    <ul class="hero__stats" role="list">
      <li class="stat">
        <span class="stat__label">[ HRS 01 ]</span>
        <span class="stat__value" data-count="186" data-suffix="K">0</span>
        <span class="stat__sub">Hours pulled back · last quarter</span>
      </li>
      <!-- ...3 more stats... -->
    </ul>
    <a href="#what-we-build" class="scroll-cue">
      <span class="scroll-cue__line"></span>
      <span class="scroll-cue__txt">SCROLL</span>
    </a>
  </section>
  <!-- ...sections... -->
</main>
<script src="script.js"></script>
</body>
</html>
```

---

## 11. Designer / Dev Checklist

Before you ship a Juku-Ops-brand page, run through this:

### Visual
- [ ] Page canvas is `#000`, not `#0A0A0A` or `#08090D`.
- [ ] Only one accent color used (mission blue). No green, no amber, no magenta on UI.
- [ ] Headlines are Inter Tight 600–700, kicker + spec readouts are JetBrains Mono.
- [ ] Section h2 has white→soft-white gradient text fill.
- [ ] Hero italic uses the white→ice→blue→white aurora gradient.
- [ ] Glass cards have authentic refraction (SVG filter chain on Chromium, pseudo-element fallback elsewhere).
- [ ] No body copy in monospace. Mono only on numbers, labels, statuses, brackets.

### Backdrop
- [ ] Starfield present (multi-layer radial-gradient repeat, 0.55 opacity).
- [ ] Horizon line (1px gradient) at ~38% from bottom.
- [ ] Two atmospheric glow blobs (mission blue) drifting.
- [ ] Scroll-progress bar at top, 2px high, blue gradient with glow.

### Motion
- [ ] Hero headline reveals per-word in 0.10s stagger.
- [ ] Hero sub/CTA/stats cascade after the headline finishes.
- [ ] Pointer-tracked highlight + 2° tilt on `.glass--card`.
- [ ] Magnetic pull on `.btn--primary` (12% / 18% factors).
- [ ] Scroll cue line drops every 2.4s under hero.
- [ ] All animations turn off under `prefers-reduced-motion: reduce`.

### Copy
- [ ] No banned words ("synergy", "leverage" as verb, "best-in-class").
- [ ] Concrete numbers everywhere (no "many" / "several" / "a lot").
- [ ] Headlines are imperative or declarative, never aspirational.
- [ ] Card copy fits in 3–5 lines.

### Accessibility
- [ ] Color contrast: white on `#000` = 21:1, mission blue on `#000` = 7.8:1 (passes AA large + AAA normal).
- [ ] All decorative elements (`backdrop`, `starfield`, `horizon`, `vignette`) have `aria-hidden="true"`.
- [ ] Reduced motion respected (animations off, transforms reset).
- [ ] Focus states visible on all interactive elements.

---

## 12. Credits

The liquid glass technique is adapted from the open-source community lineage:
- **bergice/liquidglass** — for the `feDisplacementMap` discovery on the web.
- **ektogamat/apple-liquid-glass** — for the multi-layer composition pattern.
- **imggion/liquid-glass-generator** — for the parameterized turbulence reference.

The SpaceX-flavored aesthetic is observational reference only — no SpaceX assets, fonts, or trademarks are used.

---

*Juku-Ops Liquid Glass Design Pack — v1.0 — 2026-05-04.*
*Free to fork, adapt, and rebrand. Attribution appreciated, never required.*
