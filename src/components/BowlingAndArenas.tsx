import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Calendar, Clock, Crosshair, Gamepad2, Sparkles, Trophy, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Marquee } from '@/components/ui/marquee';
import { AnimatedBackground } from '@/components/ui/animated-background';
import { BorderBeam } from '@/components/ui/border-beam';
import { useLanguage } from '@/lib/i18n';
import { BOWLING_DATA, LASER_TAG_DATA, VR_DATA } from '@/data/siteConfig';
import {
  BrushDivider,
  CapturedStaggerItem,
  PhotoCurtain,
} from '@/components/LodgeMotion';
import {
  CAPTURED_CURVES,
  CAPTURED_SPRINGS,
  CAPTURED_TIMINGS_MS,
} from '@/motion/capturedCurves';
import { cn } from '@/lib/utils';

interface BowlingAndArenasProps {
  onOpenPartyDrawer: (preset?: 'birthday' | 'barmitzvah' | 'event') => void;
}

const LASER_VIEWS = [
  {
    id: 'western',
    src: './images/laser-tag-western.jpg',
    label: { he: 'רחוב המערב הפרוע', en: 'Western Main Street' },
    tag: { he: 'צילום להמחשה · זירה מעוצבת', en: 'Placeholder · Western Arena' },
  },
  {
    id: 'mezzanine',
    src: './images/laser-tag-mezzanine.jpg',
    label: { he: 'מבט משני מפלסים', en: 'Two-Level Mezzanine' },
    tag: { he: 'צילום להמחשה · קומת ביניים', en: 'Placeholder · Mezzanine' },
  },
  {
    id: 'entrance',
    src: './images/laser-tag-entrance.jpg',
    label: { he: 'הכניסה לזירה', en: 'Timber Arena Entrance' },
    tag: { he: 'צילום להמחשה · כניסה', en: 'Placeholder · Entrance' },
  },
];

export function BowlingAndArenas({ onOpenPartyDrawer }: BowlingAndArenasProps) {
  const { lang, t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [laserView, setLaserView] = useState<'western' | 'mezzanine' | 'entrance'>('western');
  const activeLaser = LASER_VIEWS.find((v) => v.id === laserView) || LASER_VIEWS[0];

  return (
    <>
      {/* BOWLING SECTION — Warm Daylight Lodge Paper */}
      <section
        id="bowling"
        className="scroll-mt-24 overflow-x-clip bg-lodge-sand/55 px-4 py-16 md:px-6 md:py-24 border-t border-lodge-timber/12"
      >
        <div className="mx-auto max-w-7xl flex flex-col gap-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="flex flex-col gap-4 lg:col-span-5">
              <span className="font-script-locale text-2xl font-bold text-lodge-amber-deep">
                {t(BOWLING_DATA.tagline)}
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-lodge-basalt sm:text-5xl">
                {t(BOWLING_DATA.headline)}
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-lodge-muted">
                {t(BOWLING_DATA.body)}
              </p>
              <div className="pt-2">
                <Button
                  size="lg"
                  onClick={() => onOpenPartyDrawer('event')}
                  className="lodge-press min-h-[48px] rounded-full bg-lodge-olive px-6 font-bold text-lodge-cream shadow-md hover:bg-lodge-olive/90"
                >
                  <Calendar data-icon="inline-start" aria-hidden="true" />
                  {lang === 'he' ? 'הזמינו מסלול או מסיבה' : 'Reserve a Lane or Party'}
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              <PhotoCurtain
                src="./images/bowling-lanes-lodge.jpg"
                alt={lang === 'he' ? 'מסלולי הבאולינג ב-GO.Land' : 'GO.Land bowling lanes'}
                badge={lang === 'he' ? 'צילום להמחשה · אולם' : 'Placeholder · Hall'}
                aspectClass="aspect-[4/3]"
              />
              <PhotoCurtain
                src="./images/bowling-pins-amber.jpg"
                alt={lang === 'he' ? 'כדור באולינג מתגלגל לעבר הפינים באור חם' : 'Bowling ball rolling down oiled maple lane under warm Edison lights'}
                badge={lang === 'he' ? 'אווירת הערב' : 'Evening light'}
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>

          {/* 4 Bowling Offers */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BOWLING_DATA.offers.map((offer, idx) => (
              <CapturedStaggerItem key={offer.id} index={idx} gapMs={85}>
                <Card className="lodge-surface lodge-hover-lift h-full rounded-3xl border-lodge-timber/20 p-0 gap-0 overflow-clip">
                  <CardHeader className="pb-2 pt-5 px-5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-3xl font-extrabold text-lodge-amber-deep tabular-nums">
                        {offer.price}
                      </span>
                      <Badge variant="secondary" className="rounded-full bg-lodge-sand text-lodge-basalt/85 text-xs">
                        {t(offer.unit)}
                      </Badge>
                    </div>
                    <CardTitle className="font-display text-lg font-bold text-lodge-basalt pt-2">
                      {t(offer.title)}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-2 px-5 pb-5">
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-lodge-olive">
                      <Clock className="size-3.5 shrink-0" aria-hidden="true" />
                      <span>{t(offer.schedule)}</span>
                    </p>
                    <p className="text-sm leading-relaxed text-lodge-muted">
                      {t(offer.description)}
                    </p>
                  </CardContent>
                </Card>
              </CapturedStaggerItem>
            ))}
          </div>
        </div>
      </section>

      {/* Brushstroke Transition into Warm Basalt Hearth Band */}
      <BrushDivider fill="#2b221c" />

      <div className="lodge-hearth-band overflow-x-clip px-4 py-16 md:px-6 md:py-24">
        <div className="mx-auto max-w-7xl flex flex-col gap-20 md:gap-28">
          {/* VR ARENA — Framed Cobalt Accent Inside Warm Lodge */}
          <section id="vr" className="scroll-mt-24 grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="relative rounded-[2rem] border border-lodge-cobalt/40 bg-[#1a2230]/80 p-3 shadow-[0_0_55px_-18px_rgba(44,110,199,0.55)]">
                <PhotoCurtain
                  src="./images/vr-virtual-quest.jpg"
                  alt={
                    lang === 'he'
                      ? 'נוף מתוך עולם ההרפתקאות המשותף של זירת ה-VR'
                      : 'Inside the shared virtual-reality quest world'
                  }
                  badge={lang === 'he' ? 'עולם וירטואלי משותף' : 'Shared virtual world'}
                  aspectClass="aspect-[16/10]"
                />
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {VR_DATA.specs.map((spec) => (
                    <div
                      key={spec.label.en}
                      className="rounded-2xl border border-lodge-cobalt/25 bg-lodge-hearth/80 px-4 py-3"
                    >
                      <p className="text-xs text-lodge-cream/65">{t(spec.label)}</p>
                      <p className="font-display text-sm sm:text-base font-bold text-lodge-amber-soft tabular-nums">
                        {t(spec.value)}
                      </p>
                    </div>
                  ))}
                </div>
                <BorderBeam
                  size={110}
                  duration={9}
                  borderWidth={1.5}
                  colorFrom="#2c6ec7"
                  colorTo="#c98229"
                />
              </div>
            </div>

            <div className="flex flex-col gap-5 lg:col-span-6 order-1 lg:order-2">
              <span className="font-script-locale text-2xl font-bold text-[#7ab3ff]">
                {t(VR_DATA.tagline)}
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-lodge-cream sm:text-5xl">
                {t(VR_DATA.headline)}
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-lodge-cream/85">
                {t(VR_DATA.body)}
              </p>

              <div className="flex flex-col gap-3 pt-1">
                {VR_DATA.modes.map((mode, idx) => (
                  <CapturedStaggerItem key={mode.title.en} index={idx} gapMs={80}>
                    <div className="flex items-start gap-3.5 rounded-2xl border border-lodge-cream/12 bg-white/5 p-4">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-lodge-cobalt/25 text-[#8cc0ff]">
                        <Gamepad2 className="size-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display text-base font-bold text-lodge-cream">
                          {t(mode.title)}
                        </h3>
                        <p className="text-sm text-lodge-cream/75">{t(mode.desc)}</p>
                      </div>
                    </div>
                  </CapturedStaggerItem>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  size="lg"
                  onClick={() => onOpenPartyDrawer('event')}
                  className="lodge-press min-h-[48px] rounded-full bg-lodge-cobalt px-6 font-bold text-white shadow-lg hover:bg-lodge-cobalt/90"
                >
                  <Sparkles data-icon="inline-start" aria-hidden="true" />
                  {t(VR_DATA.ctas.book)}
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => onOpenPartyDrawer('birthday')}
                  className="lodge-press min-h-[48px] rounded-full border-lodge-cream/30 bg-transparent px-5 font-semibold text-lodge-cream hover:bg-white/10"
                >
                  {t(VR_DATA.ctas.addToParty)}
                </Button>
              </div>
            </div>
          </section>

          {/* LASER TAG — Framed Western Timber & Terracotta Accent */}
          <section id="laser-tag" className="scroll-mt-24 flex flex-col gap-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="flex flex-col gap-5 lg:col-span-5">
                <span className="font-script-locale text-2xl font-bold text-lodge-amber">
                  {t(LASER_TAG_DATA.tagline)}
                </span>
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-lodge-cream sm:text-5xl">
                  {t(LASER_TAG_DATA.headline)}
                </h2>
                <p className="text-base sm:text-lg leading-relaxed text-lodge-cream/85">
                  {t(LASER_TAG_DATA.body)}
                </p>
                <p className="text-sm font-semibold text-lodge-amber-soft">
                  {t(LASER_TAG_DATA.subnote)}
                </p>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  {LASER_TAG_DATA.specs.map((spec) => (
                    <div
                      key={spec.label.en}
                      className="rounded-2xl border border-lodge-amber/20 bg-white/5 px-4 py-3"
                    >
                      <p className="text-xs text-lodge-cream/65">{t(spec.label)}</p>
                      <p className="font-display text-sm sm:text-base font-bold text-lodge-cream">
                        {t(spec.value)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Button
                    size="lg"
                    onClick={() => onOpenPartyDrawer('event')}
                    className="lodge-press min-h-[48px] rounded-full bg-lodge-amber px-6 font-bold text-lodge-basalt hover:bg-lodge-amber-soft"
                  >
                    <Crosshair data-icon="inline-start" aria-hidden="true" />
                    {t(LASER_TAG_DATA.ctas.book)}
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => onOpenPartyDrawer('birthday')}
                    className="lodge-press min-h-[48px] rounded-full border-lodge-cream/30 bg-transparent px-5 font-semibold text-lodge-cream hover:bg-white/10"
                  >
                    {t(LASER_TAG_DATA.ctas.addToParty)}
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => onOpenPartyDrawer('event')}
                    className="lodge-press min-h-[48px] rounded-full px-4 text-sm font-semibold text-lodge-amber-soft hover:bg-white/10"
                  >
                    <Trophy data-icon="inline-start" aria-hidden="true" />
                    {t(LASER_TAG_DATA.ctas.tournaments)}
                  </Button>
                </div>
              </div>

              {/* Elastic Pill Tabbed Laser Tag Gallery */}
              <div className="flex flex-col gap-4 lg:col-span-7">
                <div className="inline-flex flex-wrap gap-1.5 rounded-full border border-lodge-cream/15 bg-black/25 p-1.5 w-fit">
                  {LASER_VIEWS.map((view) => {
                    const active = laserView === view.id;
                    return (
                      <button
                        key={view.id}
                        type="button"
                        onClick={() => setLaserView(view.id as 'western' | 'mezzanine' | 'entrance')}
                        className={cn(
                          'relative inline-flex min-h-[40px] items-center justify-center rounded-full px-4 text-xs sm:text-sm font-bold cursor-pointer transition-colors whitespace-nowrap',
                          active ? 'text-white' : 'text-lodge-cream/75 hover:text-white'
                        )}
                      >
                        {active && (
                          <motion.span
                            layoutId="laser-view-pill"
                            transition={CAPTURED_SPRINGS.pill}
                            className="absolute inset-0 rounded-full bg-lodge-terracotta shadow-sm"
                          />
                        )}
                        <span className="relative z-10">{t(view.label)}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="lodge-frame relative aspect-[16/10] w-full rounded-[1.75rem] border border-lodge-amber/35 bg-black/40 shadow-2xl">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeLaser.id}
                      src={activeLaser.src}
                      alt={t(activeLaser.label)}
                      initial={prefersReduced ? { opacity: 0 } : { opacity: 0.25, scale: 1.04 }}
                      animate={prefersReduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
                      transition={{
                        duration: CAPTURED_TIMINGS_MS.photoCurtain / 1000,
                        ease: CAPTURED_CURVES.expoOut,
                      }}
                      className="size-full object-cover"
                    />
                  </AnimatePresence>
                  <span className="absolute start-4 top-4 z-10 rounded-full bg-lodge-hearth/85 px-3 py-1 text-xs font-semibold text-lodge-amber-soft backdrop-blur-xs">
                    {t(activeLaser.tag)}
                  </span>
                </div>
              </div>
            </div>

            {/* Magic UI Marquee (42s linear loop matching captured momoamo mq rhythm!) */}
            <div className="rounded-3xl border border-lodge-cream/12 bg-black/20 p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between gap-2 px-1">
                <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-lodge-amber-soft">
                  <Users className="size-4" aria-hidden="true" />
                  <span>{t(LASER_TAG_DATA.gameModesIntro)}</span>
                </p>
                <span className="text-xs text-lodge-cream/60 tabular-nums">17+</span>
              </div>
              <div data-motion-id="lodge-marquee" dir="ltr" className="overflow-clip">
                <Marquee pauseOnHover className="[--duration:42s] [--gap:0.75rem]">
                  {LASER_TAG_DATA.gameModes.map((mode) => (
                    <span
                      key={mode.en}
                      className="inline-flex items-center rounded-full border border-lodge-amber/30 bg-lodge-hearth px-4 py-2 text-sm font-semibold text-lodge-cream shadow-sm whitespace-nowrap"
                    >
                      {t(mode)}
                    </span>
                  ))}
                </Marquee>
              </div>
            </div>
          </section>
        </div>
      </div>

      <BrushDivider fill="#2b221c" flip />
    </>
  );
}
