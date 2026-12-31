import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDownLeft, ArrowDownRight, CalendarCheck, MapPin, Phone, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Magnetic } from '@/components/ui/magnetic';
import { ShimmerButton } from '@/components/ui/shimmer-button';
import { TextEffect } from '@/components/ui/text-effect';
import { useLanguage } from '@/lib/i18n';
import { HERO_COPY, SITE_META } from '@/data/siteConfig';
import { BrandName, OliveSprig } from '@/components/LodgeMotion';
import {
  CAPTURED_CURVES,
  CAPTURED_SPRINGS,
  CAPTURED_TIMINGS_MS,
} from '@/motion/capturedCurves';

interface HeroSectionProps {
  onOpenPartyDrawer: (preset?: 'birthday' | 'barmitzvah' | 'event') => void;
}

export function HeroSection({ onOpenPartyDrawer }: HeroSectionProps) {
  const { lang, dir, t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const ArrowIcon = dir === 'rtl' ? ArrowDownLeft : ArrowDownRight;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative overflow-x-clip px-4 pb-12 pt-5 md:px-6 md:pb-24 md:pt-14"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Copy Column */}
        <div
          data-motion-id="hero-reveal"
          className="flex flex-col items-start gap-3.5 sm:gap-5 lg:col-span-6"
        >
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: CAPTURED_TIMINGS_MS.cardStaggerDuration / 1000,
              ease: CAPTURED_CURVES.crispEaseOut,
            }}
            className="inline-flex items-center gap-2 rounded-full border border-lodge-olive/25 bg-lodge-olive-soft/90 px-3.5 py-1.5 text-xs font-semibold text-lodge-olive shadow-xs"
          >
            <OliveSprig className="h-3.5 w-10" />
            <span>{lang === 'he' ? 'קניון דלק, קצרין · קיץ 2028' : 'Delek Mall, Katzrin · Summer 2028'}</span>
          </motion.div>

          <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-lodge-basalt sm:text-5xl xl:text-[3.7rem]">
            <BrandName className="block text-[1.06em]" />
            <TextEffect
              key={lang}
              per="word"
              as="span"
              preset="fade-in-blur"
              speedReveal={1.4}
              segmentTransition={{
                duration: CAPTURED_TIMINGS_MS.heroReveal / 1000,
                ease: CAPTURED_CURVES.heroExpo,
              }}
              className="font-script-locale mt-1 block text-[0.76em] font-bold text-lodge-olive"
            >
              {t(SITE_META.tagline)}
            </TextEffect>
          </h1>

          <motion.p
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: CAPTURED_TIMINGS_MS.heroReveal / 1000,
              delay: CAPTURED_TIMINGS_MS.heroRevealDelay / 1000,
              ease: CAPTURED_CURVES.heroExpo,
            }}
            className="max-w-xl text-lg font-medium leading-relaxed text-lodge-basalt/90 sm:text-xl"
          >
            {t(HERO_COPY.lead)}
          </motion.p>

          <motion.p
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: CAPTURED_TIMINGS_MS.heroReveal / 1000,
              delay: (CAPTURED_TIMINGS_MS.heroRevealDelay + 80) / 1000,
              ease: CAPTURED_CURVES.heroExpo,
            }}
            className="max-w-xl text-base leading-relaxed text-lodge-muted"
          >
            {t(HERO_COPY.secondary)}
          </motion.p>

          {/* Primary Magnetic CTAs */}
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: CAPTURED_TIMINGS_MS.heroReveal / 1000,
              delay: (CAPTURED_TIMINGS_MS.heroRevealDelay + 160) / 1000,
              ease: CAPTURED_CURVES.heroExpo,
            }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <Magnetic intensity={0.28} range={90} springOptions={CAPTURED_SPRINGS.magnetic}>
              <ShimmerButton
                onClick={() => onOpenPartyDrawer('birthday')}
                shimmerColor="#f7dfa5"
                shimmerSize="0.08em"
                background="#9f6318"
                borderRadius="9999px"
                className="lodge-press min-h-[50px] gap-2 px-6 py-3 text-sm sm:text-base font-bold text-lodge-cream shadow-lg"
              >
                <CalendarCheck className="size-4" aria-hidden="true" />
                <span>{t(HERO_COPY.ctas.bookParty)}</span>
              </ShimmerButton>
            </Magnetic>

            <Magnetic intensity={0.22} range={80} springOptions={CAPTURED_SPRINGS.magnetic}>
              <Button
                variant="outline"
                size="lg"
                onClick={() => onOpenPartyDrawer('event')}
                className="lodge-press min-h-[50px] rounded-full border-lodge-timber/30 bg-lodge-card px-5 text-sm sm:text-base font-bold text-lodge-basalt shadow-sm hover:bg-lodge-sand"
              >
                <Users data-icon="inline-start" aria-hidden="true" />
                {t(HERO_COPY.ctas.planEvent)}
              </Button>
            </Magnetic>

            <Button
              variant="ghost"
              size="lg"
              onClick={() => scrollTo('prices')}
              className="lodge-press min-h-[48px] rounded-full px-4 text-sm sm:text-base font-semibold text-lodge-olive hover:bg-lodge-olive-soft"
            >
              <span>{t(HERO_COPY.ctas.seePrices)}</span>
              <ArrowIcon data-icon="inline-end" aria-hidden="true" />
            </Button>
          </motion.div>

          {/* Neighborly Quick Links (mobile-first tap-to-call, Waze, Maps) */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-sm font-medium text-lodge-muted">
            <a
              href={SITE_META.phoneHref}
              className="lodge-press inline-flex min-h-[44px] items-center gap-1.5 hover:text-lodge-basalt"
            >
              <Phone className="size-4 text-lodge-olive" aria-hidden="true" />
              <span dir="ltr">{SITE_META.phoneDisplay}</span>
            </a>
            <a
              href={SITE_META.wazeHref}
              target="_blank"
              rel="noreferrer"
              className="lodge-press inline-flex min-h-[44px] items-center gap-1.5 hover:text-lodge-basalt"
            >
              <MapPin className="size-4 text-lodge-amber-deep" aria-hidden="true" />
              <span>{lang === 'he' ? 'ניווט ב-Waze' : 'Open in Waze'}</span>
            </a>
          </div>
        </div>

        {/* Framed Editorial Media Stack (NO full-page background!) */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-xl lg:max-w-none">
            {/* Primary Framed Golan Heights Golden-Hour Vista */}
            <motion.figure
              data-motion-id="hero-media"
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0.25, clipPath: 'inset(8% 0% 8% 0% round 28px)' }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 28px)' }}
              transition={{
                duration: CAPTURED_TIMINGS_MS.heroReveal / 1000,
                ease: CAPTURED_CURVES.expoOut,
              }}
              className="lodge-frame aspect-[16/11] w-full rounded-[1.75rem] bg-lodge-hearth/15"
            >
              <img
                src="./images/golan-golden-hour-hero.jpg"
                alt={
                  lang === 'he'
                    ? 'גבעות הגולן בשעת זהב עם עצי אלון, סלעי בזלת והכנרת באופק'
                    : 'Golan Heights rolling hills at golden hour with oak trees, basalt boulders, and the Sea of Galilee'
                }
                className="hero-media-settle size-full object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-lodge-basalt/80 via-lodge-basalt/35 to-transparent px-5 pb-4 pt-12 text-xs sm:text-sm font-medium text-lodge-cream/95">
                {lang === 'he' ? 'רמת הגולן · בשעת זהב' : 'Golan Heights · Golden Hour'}
              </figcaption>
            </motion.figure>

            {/* Secondary Overlapping Inset Lodge Frame */}
            <motion.figure
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24, rotate: dir === 'rtl' ? 2 : -2 }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, rotate: dir === 'rtl' ? 1.5 : -1.5 }}
              transition={{
                duration: CAPTURED_TIMINGS_MS.photoCurtain / 1000,
                delay: 0.36,
                ease: CAPTURED_CURVES.expoOut,
              }}
              className="lodge-frame -mt-12 ms-auto me-2 w-[62%] max-w-[300px] aspect-[16/10] rounded-2xl border-[3px] border-lodge-cream shadow-2xl sm:-mt-16 sm:me-5 sm:w-[52%]"
            >
              <img
                src="./images/bowling-lanes-lodge.jpg"
                alt={
                  lang === 'he'
                    ? 'עשרה מסלולי באולינג מעץ ואבן בתוך GO.Land'
                    : 'GO.Land timber and stone bowling lanes with Golan hills outside'
                }
                className="size-full object-cover"
              />
              <span className="absolute start-2.5 top-2.5 z-10 rounded-full bg-lodge-hearth/85 px-2.5 py-0.5 text-[11px] font-semibold text-lodge-amber-soft backdrop-blur-xs">
                {lang === 'he' ? '10 מסלולים' : '10 Lanes'}
              </span>
            </motion.figure>
          </div>
        </div>
      </div>
    </section>
  );
}
