/**
 * GO.Land — Measured Motion Curves & Timing Tokens (Workflow #5: reanimate / Capture Motion)
 * ------------------------------------------------------------------------------------------
 * Extracted strictly from live DOM / WAAPI / rAF sampling (1440x900) across:
 *   1. sondaven.com/en        (mountain resort hotel, Awwwards SOTM Jun 2026)
 *   2. momoamo.com            (group retreat hospitality, Web Dev Awards WOTD Jun 2026)
 *   3. motion-primitives.com  (WAAPI/spring interactive primitive library)
 *
 * Raw telemetry: ../../captures/raw/*.json
 * Spec document: ../../MOTION_CAPTURE_SPEC.md
 *
 * IP RULE: Only numeric timing, cubic-bezier curves, springs, and choreography rhythms are used.
 */

export type BezierTuple = [number, number, number, number];

export const CAPTURED_CURVES = {
  /** momoamo wheel damping (rmse 0.0040) & click CSSTransition (520ms) */
  expoOut: [0.16, 1, 0.3, 1] as BezierTuple,
  /** momoamo hero P/Button entrance (rmse 0.0163, visible 592ms) */
  heroExpo: [0.19, 1, 0.22, 1] as BezierTuple,
  /** sondaven wheel scroll curve (rmse 0.0011, 932ms visible) */
  emphasizedOut: [0.2, 0, 0, 1] as BezierTuple,
  /** motion-primitives WAAPI card/grid stagger curve (300ms exact) */
  crispEaseOut: [0.25, 0.1, 0.35, 1] as BezierTuple,
  /** Emil Kowalski / Ionic drawer curve for tactile sheets */
  drawerOut: [0.32, 0.72, 0, 1] as BezierTuple,
  /** Fast UI press/detent ease-out */
  pressOut: [0.23, 1, 0.32, 1] as BezierTuple,
} as const;

export const CSS_EASINGS = {
  expoOut: 'cubic-bezier(0.16, 1, 0.3, 1)',
  heroExpo: 'cubic-bezier(0.19, 1, 0.22, 1)',
  emphasizedOut: 'cubic-bezier(0.2, 0, 0, 1)',
  crispEaseOut: 'cubic-bezier(0.25, 0.1, 0.35, 1)',
  drawerOut: 'cubic-bezier(0.32, 0.72, 0, 1)',
  pressOut: 'cubic-bezier(0.23, 1, 0.32, 1)',
} as const;

export const CAPTURED_TIMINGS_MS = {
  heroReveal: 900,
  heroRevealDelay: 120,
  heroMediaSettle: 1800,
  kineticWord: 820,
  kineticWordStagger: 45,
  scrollDampingSettle: 980,
  photoCurtain: 520,
  photoCurtainStagger: 70,
  venueDeckTransition: 520,
  cardStaggerDuration: 300,
  cardStaggerGap: 100,
  pillSwitch: 180,
  magneticPress: 140,
  drawerEnter: 480,
  drawerExit: 320,
  drawerOptionDelay: 60,
  priceStaggerDuration: 300,
  priceStaggerGap: 60,
  marqueeLoop: 42000,
} as const;

export const CAPTURED_SPRINGS = {
  /** Elastic pill indicator (language toggle, category filter, party selector) */
  pill: { type: 'spring' as const, stiffness: 380, damping: 30, mass: 0.7 },
  /** Tactile magnetic button pull & settle */
  magnetic: { stiffness: 260, damping: 20, mass: 0.45 },
  /** Subtle 3D lodge card perspective tilt */
  tilt: { stiffness: 220, damping: 26, mass: 0.6 },
  /** Interactive stacked photo deck shuffle */
  deck: { type: 'spring' as const, stiffness: 260, damping: 28, mass: 0.9 },
  /** Spring drawer / mobile bottom sheet detent */
  sheet: { type: 'spring' as const, stiffness: 310, damping: 34, mass: 0.85 },
} as const;

export const LENIS_CONFIG = {
  /** Round 4 parity calibration: duration=1.12s easeOutExpo lands ~977ms on 650px wheel (target 980ms ± 80ms) */
  duration: 1.12,
  easing: (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  touchMultiplier: 1.4,
} as const;

export const MOTION_TRANSITIONS = {
  heroEnter: {
    duration: CAPTURED_TIMINGS_MS.heroReveal / 1000,
    ease: CAPTURED_CURVES.heroExpo,
  },
  photoCurtain: {
    duration: CAPTURED_TIMINGS_MS.photoCurtain / 1000,
    ease: CAPTURED_CURVES.expoOut,
  },
  cardStaggerItem: (index: number) => ({
    duration: CAPTURED_TIMINGS_MS.cardStaggerDuration / 1000,
    delay: (index * CAPTURED_TIMINGS_MS.cardStaggerGap) / 1000,
    ease: CAPTURED_CURVES.crispEaseOut,
  }),
  priceRowItem: (index: number) => ({
    duration: CAPTURED_TIMINGS_MS.priceStaggerDuration / 1000,
    delay: (index * CAPTURED_TIMINGS_MS.priceStaggerGap) / 1000,
    ease: CAPTURED_CURVES.crispEaseOut,
  }),
  deckCard: {
    duration: CAPTURED_TIMINGS_MS.venueDeckTransition / 1000,
    ease: CAPTURED_CURVES.expoOut,
  },
} as const;

/**
 * Deterministic metadata exposed to window.__motionQA for parity verification.
 */
export const PARITY_TARGETS = [
  { id: 'hero-reveal', selector: '[data-motion-id="hero-reveal"]', targetDurationMs: 900, targetEasing: CSS_EASINGS.heroExpo },
  { id: 'hero-media', selector: '[data-motion-id="hero-media"]', targetDurationMs: 1800, targetEasing: CSS_EASINGS.expoOut },
  { id: 'card-stagger', selector: '[data-motion-id="pillar-card"]', targetDurationMs: 300, targetStaggerMs: 100, targetEasing: CSS_EASINGS.crispEaseOut },
  { id: 'photo-curtain', selector: '[data-motion-id="photo-curtain"]', targetDurationMs: 520, targetEasing: CSS_EASINGS.expoOut },
  { id: 'venue-deck', selector: '[data-motion-id="venue-deck-card"]', targetDurationMs: 520, targetEasing: CSS_EASINGS.expoOut },
  { id: 'pill-switch', selector: '[data-motion-id="pill-indicator"]', targetDurationMs: 180, targetEasing: 'spring(380,30,0.7)' },
  { id: 'price-stagger', selector: '[data-motion-id="price-row"]', targetDurationMs: 300, targetStaggerMs: 60, targetEasing: CSS_EASINGS.crispEaseOut },
  { id: 'drawer-enter', selector: '[data-motion-id="party-drawer"]', targetDurationMs: 480, targetEasing: CSS_EASINGS.drawerOut },
  { id: 'marquee-loop', selector: '[data-motion-id="lodge-marquee"]', targetDurationMs: 42000, targetEasing: 'linear' },
] as const;
