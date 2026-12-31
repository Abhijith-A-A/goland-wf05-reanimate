import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { LanguageProvider } from '@/lib/i18n';
import { HeaderDock } from '@/components/HeaderDock';
import { HeroSection } from '@/components/HeroSection';
import { VenueDeckSection } from '@/components/VenueDeckSection';
import { BowlingAndArenas } from '@/components/BowlingAndArenas';
import { PartiesAndGroups } from '@/components/PartiesAndGroups';
import { FoodAndPrices } from '@/components/FoodAndPrices';
import { AboutContactFooter } from '@/components/AboutContactFooter';
import {
  AccessibilityDialog,
  NewsletterDialog,
  PartyDateDrawer,
} from '@/components/BookingDrawers';
import { LENIS_CONFIG, PARITY_TARGETS } from '@/motion/capturedCurves';

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __motionQA?: {
      seek: (progress: number) => { progress: number; scrollY: number; maxScroll: number };
      getTelemetry: () => {
        scrollY: number;
        maxScroll: number;
        lang: string;
        dir: string;
        targets: Array<{
          id: string;
          count: number;
          targetDurationMs: number;
          targetStaggerMs?: number;
          targetEasing: string;
        }>;
        activeAnimations: Array<{
          type: string;
          name: string;
          duration: number | string | undefined;
          delay: number | undefined;
          easing: string | undefined;
          playState: string;
        }>;
      };
      reset: () => void;
    };
  }
}

export function App() {
  const [partyDrawerOpen, setPartyDrawerOpen] = useState(false);
  const [partyPreset, setPartyPreset] = useState<'birthday' | 'barmitzvah' | 'event'>('birthday');
  const [newsletterOpen, setNewsletterOpen] = useState(false);
  const [accessibilityOpen, setAccessibilityOpen] = useState(false);

  const openPartyDrawer = (preset: 'birthday' | 'barmitzvah' | 'event' = 'birthday') => {
    setPartyPreset(preset);
    setPartyDrawerOpen(true);
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis: Lenis | null = null;
    let tickerFn: ((time: number) => void) | null = null;

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: LENIS_CONFIG.duration,
        easing: LENIS_CONFIG.easing,
        smoothWheel: LENIS_CONFIG.smoothWheel,
        touchMultiplier: LENIS_CONFIG.touchMultiplier,
      });

      lenis.on('scroll', ScrollTrigger.update);
      tickerFn = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    }

    // Subtle GSAP ScrollTrigger depth choreography on hearth section accent
    const ctx = gsap.context(() => {
      if (prefersReduced) return;
      const parallaxImgs = document.querySelectorAll('[data-scroll-parallax]');
      parallaxImgs.forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.25,
            },
          }
        );
      });
    });

    // Deterministic Motion QA Hook (Workflow #5 parity verification)
    window.__motionQA = {
      seek(progress: number) {
        const clamped = Math.max(0, Math.min(1, progress));
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        const scrollY = Math.round(maxScroll * clamped);
        if (lenis) {
          lenis.scrollTo(scrollY, { immediate: true, force: true });
        } else {
          window.scrollTo({ top: scrollY, behavior: 'instant' });
        }
        ScrollTrigger.update();
        return { progress: clamped, scrollY, maxScroll };
      },
      getTelemetry() {
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        const targets = PARITY_TARGETS.map((t) => ({
          id: t.id,
          count: document.querySelectorAll(t.selector).length,
          targetDurationMs: t.targetDurationMs,
          targetStaggerMs: 'targetStaggerMs' in t ? t.targetStaggerMs : undefined,
          targetEasing: t.targetEasing,
        }));
        const activeAnimations = (document.getAnimations as (opts?: { subtree?: boolean }) => Animation[])({ subtree: true })
          .slice(0, 60)
          .map((a) => {
            const eff = a.effect as KeyframeEffect | null;
            const timing = eff?.getTiming?.();
            const rawDur = timing?.duration;
            const duration =
              typeof rawDur === 'number' || typeof rawDur === 'string'
                ? rawDur
                : rawDur != null
                  ? String(rawDur)
                  : undefined;
            const anim = a as CSSAnimation & CSSTransition;
            return {
              type: a.constructor.name,
              name: anim.animationName || anim.transitionProperty || a.id || '',
              duration,
              delay: timing?.delay,
              easing: timing?.easing,
              playState: String(a.playState),
            };
          });
        return {
          scrollY: Math.round(window.scrollY),
          maxScroll,
          lang: document.documentElement.lang,
          dir: document.documentElement.dir,
          targets,
          activeAnimations,
        };
      },
      reset() {
        if (lenis) {
          lenis.scrollTo(0, { immediate: true, force: true });
        } else {
          window.scrollTo({ top: 0, behavior: 'instant' });
        }
        ScrollTrigger.update();
      },
    };

    return () => {
      delete window.__motionQA;
      ctx.revert();
      if (tickerFn) gsap.ticker.remove(tickerFn);
      lenis?.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <TooltipProvider>
        <LanguageProvider>
          <div className="min-h-screen w-full overflow-x-clip bg-background text-foreground selection:bg-lodge-amber-soft selection:text-lodge-basalt">
            <HeaderDock
              onOpenPartyDrawer={openPartyDrawer}
              onOpenNewsletter={() => setNewsletterOpen(true)}
              onOpenAccessibility={() => setAccessibilityOpen(true)}
            />

            <main>
              <HeroSection onOpenPartyDrawer={openPartyDrawer} />
              <VenueDeckSection />
              <BowlingAndArenas onOpenPartyDrawer={openPartyDrawer} />
              <PartiesAndGroups onOpenPartyDrawer={openPartyDrawer} />
              <FoodAndPrices />
              <AboutContactFooter
                onOpenAccessibility={() => setAccessibilityOpen(true)}
              />
            </main>

            <PartyDateDrawer
              open={partyDrawerOpen}
              onOpenChange={setPartyDrawerOpen}
              preset={partyPreset}
            />
            <NewsletterDialog
              open={newsletterOpen}
              onOpenChange={setNewsletterOpen}
            />
            <AccessibilityDialog
              open={accessibilityOpen}
              onOpenChange={setAccessibilityOpen}
            />
            <Toaster position="top-center" richColors />
          </div>
        </LanguageProvider>
      </TooltipProvider>
    </MotionConfig>
  );
}

export default App;
