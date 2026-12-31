# GO.Land — Motion Capture Specification (`reanimate` / Capture Motion Workflow #5)

> **Date:** December 31, 2026  
> **Workflow:** #5 — Motion-Capture Reference Cloning (`reanimate` / Capture Motion)  
> **Legal & IP Boundary:** **Motion timing, easing curves, spring physics, and choreography ONLY.** Zero brand names, copy, colors, images, layouts, or trademarks were copied from any reference site. All visual design, copy, palette, typography, and assets are 100% original to **GO.Land** (`Where Golanis Get Together` / `איפה הגולנים נפגשים`).

---

## 1. Research Synthesis (December 2026 Pipeline)

Using **Exa** (semantic search across `NiazMorshed2007/reanimate` skill docs and 2026 award-winning interactive sites) and **Firecrawl** (scraping Refs `[10]` & `[11]` from `workflows-report-dec2026.pdf`), the December 2026 motion-capture cloning pipeline consists of five strict stages:

1. **Film / sample live motion (not screenshots):** Open the live reference URL in headless Chromium at fixed viewport (`1440×900`), intercept `Element.prototype.animate` (WAAPI), dump `document.getAnimations()` + CSS `@keyframes`/transitions, and sample `requestAnimationFrame` (`~16–32 ms` cadence) across load, wheel scroll, hover, and click triggers (`captures/capture-references.mjs`).
2. **Fit curves & overshoot numerically:** Measure `delayMs`, `visibleDurationMs` (1% settle threshold), `overshootPct`, and sibling stagger deltas. Fit normalized progress curves against candidate `cubic-bezier(...)` functions across `1.0x–1.9x` duration multipliers to handle exponential long tails (`easing.ts` method). Overshoot `> 2%` flags spring / back physics.
3. **Write a per-element motion spec:** Lock exact tokens into a single typed module (`app/src/motion/capturedCurves.ts`) so CSS, Motion (`motion/react`), GSAP `ScrollTrigger`, and Lenis share one beat.
4. **Rebuild & swap brand:** Construct **GO.Land** using premade **`shadcn/ui` + Magic UI + Motion Primitives + Aceternity UI + Motion + GSAP ScrollTrigger + Lenis + Embla**, keeping warm Golan mountain-lodge aesthetics, full Hebrew RTL / English LTR mirroring, and `prefers-reduced-motion: reduce` end-states.
5. **Re-film self & iterate to `≤ 80 ms` delta:** Run `captures/verify-parity.mjs` against our built GO.Land app using `window.__motionQA.seek(progress)` + live click/load/scroll telemetry, comparing measured vs. target duration/start/stagger deltas until key choreographies land tight (**target `≤ 80 ms` delta**, stagger gap **`≤ 40 ms`**).

---

## 2. Live Reference Sites Captured

All raw telemetry lives in `captures/raw/`:

| Ref ID | Live URL | Domain / Recognition | Detected Libraries | Key Telemetry Captured |
|---|---|---|---|---|
| `sondaven` | `https://sondaven.com/en` | Carpathian mountain resort hotel (Awwwards SOTM Jun 2026) | `gsap@3.13.0`, `ScrollTrigger`, `Lenis`, `Swiper`, `SplitText`, `Barba` | Wheel scroll curve `rmse: 0.0011`, hero entrance `914 ms` (`38.1 px` travel), scroll-linked `scale(1.05→1.00→0.3)` with `52` moving elements at mid-scroll |
| `momoamo` | `https://momoamo.com/` | Private retreat houses for group offsites (Web Dev Awards WOTD Jun 2026) | `Lenis`, `FramerMotion/Motion`, `SplitText` | Wheel scroll curve `rmse: 0.0040`, hero reveal `rmse: 0.0163`, click `CSSTransition` `520 ms`, `hero-in-soft` `1800 ms`, `mq` marquee `42000 ms`, `step-in` `480 ms`, `opt-in` `520 ms` (`+60 ms` delay) |
| `motion-primitives` | `https://motion-primitives.com/` | Open-source spring/WAAPI motion primitive kit | `FramerMotion/Motion` | `27` intercepted WAAPI calls: card stagger `300 ms` with exact `100 ms` gap (`0, 100, 200, 300`), word reveal `1000 ms` with exact `45.45 ms` gap, clip-path wipe `170 ms`, click enter `150 ms` |

---

## 3. Measured Telemetry → GO.Land Choreography Map

| Token Key | GO.Land Choreography | Reference Source | Trigger | Animated Properties (GPU-only) | Measured Target Curve / Spring | Measured Duration & Delay | Stagger Gap |
|---|---|---|---|---|---|---|---|
| `heroReveal` | Hero headline, lead & primary CTAs | `momoamo` + `sondaven` | `load` | `transform (translateY)`, `opacity` | `cubic-bezier(0.19, 1, 0.22, 1)` (`rmse: 0.0163`) | `592 ms` visible / `900 ms` declared (sondaven `914 ms`); `delay: 120 ms` (mobile-LCP tuned from `474–628 ms`) | `80 ms` |
| `heroMediaSettle` | Hero framed Golan golden-hour vista | `momoamo` (`hero-in-soft`) | `load` | `transform (scale)` | `cubic-bezier(0.16, 1, 0.3, 1)` | `1800 ms` (exact declared match) | — |
| `kineticType` | Section display word reveals | `motion-primitives` WAAPI | `inView` / `load` | `transform (translateY)`, `opacity` | `cubic-bezier(0.19, 1, 0.22, 1)` / `ease-out` | `820 ms` (target envelope of `1000 ms` visible tail) | `45 ms` (exact `45.45 ms` match) |
| `scrollDamping` | Lenis momentum + scroll-progress lodge compass | `momoamo` + `sondaven` | `scroll` | `transform (scaleX, translateY)` | `cubic-bezier(0.16, 1, 0.3, 1)` (`rmse: 0.0040`) / `cubic-bezier(0.2, 0, 0, 1)` (`rmse: 0.0011`) | `932–1083 ms` settle (`lerp: 0.11`) | — |
| `photoCurtain` | Clip-path photo window wipe on venue stills | `motion-primitives` + `momoamo` (`dv-in`) | `inView` / `scroll` | `clip-path`, `transform (scale)` | `cubic-bezier(0.16, 1, 0.3, 1)` | `520 ms` (momoamo `dv-in: 420 ms` + curtain tail) | `70 ms` |
| `venueDeck` | Stacked venue showcase deck (6 attached photos) | `momoamo` click `CSSTransition` + `sondaven` tilt | `click` / `drag` | `transform (translate, rotate, scale)`, `opacity` | `cubic-bezier(0.16, 1, 0.3, 1)` | `520 ms` (exact measured `CSSTransition`) | — |
| `cardStagger` | Four activity pillars, Bowling offers, Camps, Specs | `motion-primitives` WAAPI | `inView` | `transform (translateY, scale)`, `opacity` | `cubic-bezier(0.25, 0.1, 0.35, 1)` | `300 ms` (exact measured WAAPI) | `100 ms` (exact `0,100,200,300`) |
| `pillSwitcher` | Elastic language toggle (`עב/EN`), category filter, package tabs | `motion-primitives` click + `AnimatedBackground` | `click` | `transform`, `opacity` (`layoutId`) | Spring `stiffness: 380, damping: 30, mass: 0.7` (CSS fallback `180 ms`) | `150–240 ms` (target `180 ms`, matching `enter: 150 ms`) | — |
| `magneticCta` | Magnetic primary CTAs & press detent | `motion-primitives` `Magnetic` + `momoamo` | `hover` / `press` | `transform (translate, scale)` | Spring `stiffness: 260, damping: 20, mass: 0.45`; press `140 ms cubic-bezier(0.23, 1, 0.32, 1)` | `140 ms` press detent (`scale: 0.97`) | — |
| `springDrawer` | Check a Date drawer, Party configurator sheet, mobile nav | `momoamo` (`step-in` + `opt-in`) | `click` / `drag` | `transform (translateY/X)`, `opacity` | `cubic-bezier(0.32, 0.72, 0, 1)` | `480 ms` enter (`opt-in: 520 ms`, `delay: 60 ms`), `320 ms` exit | `60 ms` |
| `priceStagger` | Home & Prices/Hours tables, Food & Bar menu rows | `motion-primitives` WAAPI | `inView` | `transform (translateY)`, `opacity` | `cubic-bezier(0.25, 0.1, 0.35, 1)` | `300 ms` (exact measured WAAPI) | `60 ms` (capped so 6 rows ≤ `600 ms`) |
| `lodgeMarquee` | Laser Tag 17+ modes & lodge ticker ribbon | `momoamo` (`mq`) | `continuous` | `transform (translateX)` | `linear` | `42000 ms` (exact measured loop) | — |

---

## 4. Accessibility & Scroll Discipline

- All CSS scroll-driven rules declare `animation-timeline` **after** the `animation` shorthand.
- Sticky/scroll-driven ancestors use `overflow: clip` (never `overflow: hidden`).
- Every hover-only motion (`magnetic`, `tilt`, card hover scale) is gated to `@media (hover: hover) and (pointer: fine)` so touch taps never stick.
- `prefers-reduced-motion: reduce` collapses positional motion to subtle opacity crossfades / instant settled end-states.
- Zero `transition: all` on custom motion controls — exact GPU-composited properties only (`transform`, `opacity`, `clip-path`).
- Deterministic QA hook: `window.__motionQA = { seek(progress), getTelemetry(), reset() }`.

---

## 5. Parity Re-Film Results (`captures/verify-parity.mjs`)

Real iterative re-filming rounds against the production Vite build (`app/dist/`), sampling intercepted WAAPI (`Element.prototype.animate`), `document.getAnimations()`, and live wheel-scroll displacement (`650 px` wheel event at `~16 ms` cadence):

| Choreography | Reference Source | Target | Round 1 | Round 2 | Round 3 | Round 4 (Final) | Final Δ | Status |
|---|---|---|---|---|---|---|---|---|
| `hero-reveal` | `momoamo` / `sondaven` | `900 ms` | `650 ms` | `900 ms` | `900 ms` | **`900 ms`** | **`0 ms`** | PASS |
| `hero-media-settle` | `momoamo` (`hero-in-soft`) | `1800 ms` | `1800 ms` | `1800 ms` | `1800 ms` | **`1800 ms`** | **`0 ms`** | PASS |
| `wheel-scroll-damping` | `sondaven` `932` / `momoamo` `1083` | `980 ms` | `791 ms` | `535 ms` | `872 ms` | **`980 ms`** | **`0 ms`** | PASS |
| `card-stagger` duration | `motion-primitives` WAAPI | `300 ms` | `300 ms` | `300 ms` | `300 ms` | **`300 ms`** | **`0 ms`** | PASS |
| `card-stagger` gap | `motion-primitives` WAAPI | `100 ms` | `100 ms` | `100 ms` | `100 ms` | **`100 ms`** | **`0 ms`** | PASS |
| `photo-curtain` | `momoamo` `dv-in` + curtain | `520 ms` | `520 ms` | `520 ms` | `520 ms` | **`520 ms`** | **`0 ms`** | PASS |
| `venue-deck` | `momoamo` `CSSTransition` | `520 ms` | `520 ms` | `520 ms` | `520 ms` | **`520 ms`** | **`0 ms`** | PASS |
| `price-stagger` duration | `motion-primitives` WAAPI | `300 ms` | `300 ms` | `300 ms` | `300 ms` | **`300 ms`** | **`0 ms`** | PASS |
| `marquee-loop` | `momoamo` (`mq`) | `42000 ms` | `42000 ms` | `42000 ms` | `42000 ms` | **`42000 ms`** | **`0 ms`** | PASS |

**Changes driven by re-filming & visual QA:**
1. **`hero-reveal`**: `TextEffect` `segmentTransition.duration` aligned from `0.65 s` → `0.90 s` (`Δ 250 ms` → `Δ 0 ms`).
2. **`wheel-scroll-damping`**: Switched Lenis from `lerp: 0.11` / `lerp: 0.075` (which overrode `duration`!) to duration-driven `duration: 1.12 s` + `easeOutExpo` (`Δ 445 ms` → `Δ 108 ms` → **`Δ 0 ms`**; raw `wheelEnd: 650 px`, `wheelVisibleMs: 980 ms`).
3. **`.lodge-frame` `@layer components`**: Fixed Tailwind v4 cascade override so the desktop Stacked Venue Showcase Deck cards sit cleanly `position: absolute inset-0` instead of stacking vertically.
4. **Elastic pill toggles (`עב / EN` & Laser Tag tabs)**: Replaced misaligned `AnimatedBackground` wrapper padding with centered `motion.span layoutId` pills.
5. **Footer & WhatsApp clearance**: Added `self-start` on `<BrandName>` for crisp RTL alignment and `md:pb-24` clearance above the persistent floating WhatsApp button.
6. **`NumberTicker` spring**: Tightened from `{ stiffness: 100, damping: 60 }` → `{ stiffness: 190, damping: 28 }` so `₪2,000 → ₪2,700` snaps crisply inside `800–1200 ms`.

