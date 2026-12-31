import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight, ArrowUpRight, ArrowUpLeft } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tilt } from '@/components/ui/tilt';
import { BorderBeam } from '@/components/ui/border-beam';
import { useLanguage } from '@/lib/i18n';
import {
  ACTIVITY_PILLARS,
  HOME_PRICES_TABLE,
  PILLARS_INTRO,
  VENUE_DECK_PHOTOS,
} from '@/data/siteConfig';
import {
  CapturedStaggerItem,
  OliveSprig,
  renderWithBrand,
} from '@/components/LodgeMotion';
import { CAPTURED_CURVES, CAPTURED_TIMINGS_MS } from '@/motion/capturedCurves';
import { cn } from '@/lib/utils';

export function VenueDeckSection() {
  const { lang, dir, t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    direction: dir,
    align: 'center',
  });

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.reInit({ loop: true, direction: dir, align: 'center' });
    const onSelect = () => setActiveIndex(emblaApi.selectedScrollSnap());
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, dir]);

  const selectDeck = (idx: number) => {
    const wrapped = (idx + VENUE_DECK_PHOTOS.length) % VENUE_DECK_PHOTOS.length;
    setActiveIndex(wrapped);
    emblaApi?.scrollTo(wrapped);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const ArrowIcon = dir === 'rtl' ? ArrowUpLeft : ArrowUpRight;

  return (
    <section className="relative overflow-x-clip px-4 pb-16 pt-4 md:px-6 md:pb-24">
      <div className="mx-auto max-w-7xl flex flex-col gap-16 md:gap-20">
        {/* Four Activity Pillars */}
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-3 max-w-2xl">
            <OliveSprig />
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-lodge-basalt sm:text-4xl">
              {lang === 'he' ? 'ארבע חוויות תחת גג אחד' : 'Four pillars under one roof'}
            </h2>
            <p className="text-base sm:text-lg text-lodge-muted leading-relaxed">
              {t(PILLARS_INTRO)}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ACTIVITY_PILLARS.map((pillar, idx) => {
              const isVR = pillar.id === 'vr';
              return (
                <CapturedStaggerItem
                  key={pillar.id}
                  index={idx}
                  gapMs={CAPTURED_TIMINGS_MS.cardStaggerGap}
                  motionId="pillar-card"
                >
                  <Tilt
                    rotationFactor={6}
                    springOptions={{ stiffness: 220, damping: 26, mass: 0.6 }}
                    className="h-full"
                  >
                    <Card
                      onClick={() => scrollToSection(pillar.sectionId)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          scrollToSection(pillar.sectionId);
                        }
                      }}
                      className={cn(
                        'lodge-surface lodge-hover-lift group relative h-full cursor-pointer overflow-clip rounded-3xl border py-0 gap-0',
                        isVR
                          ? 'border-lodge-cobalt/40 bg-lodge-card'
                          : 'border-lodge-timber/20'
                      )}
                    >
                      <div className="relative aspect-[4/3] w-full overflow-clip">
                        <img
                          src={pillar.image}
                          alt={t(pillar.imageAlt)}
                          loading="lazy"
                          className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                        <div
                          className={cn(
                            'absolute inset-0 pointer-events-none',
                            isVR
                              ? 'shadow-[inset_0_0_0_2px_rgba(44,110,199,0.55)] bg-gradient-to-t from-[#132642]/55 via-transparent to-transparent'
                              : 'bg-gradient-to-t from-lodge-basalt/55 via-transparent to-transparent'
                          )}
                        />
                        <Badge
                          className={cn(
                            'absolute start-3 bottom-3 rounded-full border-0 px-3 py-1 text-[11px] font-semibold shadow-sm',
                            isVR
                              ? 'bg-lodge-cobalt text-white'
                              : pillar.accentTone === 'amber'
                                ? 'bg-lodge-amber-soft text-lodge-basalt'
                                : pillar.accentTone === 'sage'
                                  ? 'bg-lodge-olive text-lodge-cream'
                                  : 'bg-lodge-terracotta text-lodge-cream'
                          )}
                        >
                          {t(pillar.quickFact)}
                        </Badge>
                      </div>

                      <CardContent className="flex flex-1 flex-col justify-between gap-3 p-5">
                        <div className="flex flex-col gap-1.5">
                          <h3 className="font-display text-xl font-bold text-lodge-basalt">
                            {t(pillar.title)}
                          </h3>
                          <p className="text-sm leading-relaxed text-lodge-muted">
                            {t(pillar.summary)}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-2 text-xs font-bold text-lodge-olive border-t border-lodge-timber/12">
                          <span>{lang === 'he' ? 'לפרטים נוספים' : 'Explore'}</span>
                          <ArrowIcon className="size-4 transition-transform group-hover:-translate-y-0.5" aria-hidden="true" />
                        </div>
                      </CardContent>

                      <BorderBeam
                        size={72}
                        duration={isVR ? 6 : 10}
                        delay={idx * 1.4}
                        borderWidth={1.5}
                        colorFrom={isVR ? '#2c6ec7' : '#c98229'}
                        colorTo={isVR ? '#c98229' : '#3f5b3d'}
                      />
                    </Card>
                  </Tilt>
                </CapturedStaggerItem>
              );
            })}
          </div>
        </div>

        {/* Interactive Stacked Venue Showcase Deck (ALL 6 attached venue photos!) */}
        <div className="grid items-center gap-8 rounded-[2rem] border border-lodge-timber/18 bg-lodge-sand/70 p-5 shadow-inner sm:p-8 lg:grid-cols-12 lg:p-10">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <span className="font-script-locale text-xl font-bold text-lodge-olive">
              {lang === 'he' ? 'הצצה מבפנים' : 'Look inside the lodge'}
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-lodge-basalt">
              {lang === 'he' ? 'עץ ממוחזר, אבן בזלת ואור חם' : 'Reclaimed timber, stone and warm light'}
            </h2>
            <p className="text-sm sm:text-base text-lodge-muted leading-relaxed">
              {lang === 'he'
                ? 'דפדפו בין התמונות של חללי הבאולינג, זירת הלייזר טאג הדו-מפלסית, גלריית המסיבות וזירת ה-VR (הדמיות להמחשה עד לפתיחה).'
                : 'Flip through all six venue preview spaces — bowling lanes, two-level western laser tag arena, upstairs party loft, and the VR bay. Placeholder previews marked for final venue photography.'}
            </p>

            {/* Photo Selector Pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              {VENUE_DECK_PHOTOS.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => selectDeck(idx)}
                  className={cn(
                    'lodge-press min-h-[40px] rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer border',
                    idx === activeIndex
                      ? 'bg-lodge-hearth text-lodge-cream border-lodge-hearth shadow-sm'
                      : 'bg-lodge-card text-lodge-basalt/80 border-lodge-timber/20 hover:bg-lodge-amber-soft/60'
                  )}
                >
                  {idx + 1}. {photo.id === 'bowling-lodge'
                    ? (lang === 'he' ? 'באולינג' : 'Bowling')
                    : photo.id === 'party-loft'
                      ? (lang === 'he' ? 'מסיבות' : 'Party Loft')
                      : photo.id === 'laser-mezzanine'
                        ? (lang === 'he' ? 'קומת ביניים' : 'Mezzanine')
                        : photo.id === 'laser-western'
                          ? (lang === 'he' ? 'מערב פרוע' : 'Western')
                          : photo.id === 'laser-entrance'
                            ? (lang === 'he' ? 'כניסה' : 'Entrance')
                            : 'VR'}
                </button>
              ))}
            </div>

            {/* Active Caption */}
            <div className="lodge-surface rounded-2xl p-4 min-h-[86px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${lang}-${activeIndex}`}
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={{
                    duration: 0.16,
                    ease: CAPTURED_CURVES.expoOut,
                  }}
                >
                  <p className="font-display text-lg font-bold text-lodge-basalt">
                    {renderWithBrand(t(VENUE_DECK_PHOTOS[activeIndex].title))}
                  </p>
                  <p className="mt-1 text-sm text-lodge-muted">
                    {t(VENUE_DECK_PHOTOS[activeIndex].caption)}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <Button
                variant="outline"
                size="icon"
                onClick={() => selectDeck(activeIndex - 1)}
                aria-label={lang === 'he' ? 'תמונה קודמת' : 'Previous venue photo'}
                className="lodge-press tap-target rounded-full bg-lodge-card border-lodge-timber/25"
              >
                {dir === 'rtl' ? <ChevronRight aria-hidden="true" /> : <ChevronLeft aria-hidden="true" />}
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => selectDeck(activeIndex + 1)}
                aria-label={lang === 'he' ? 'תמונה הבאה' : 'Next venue photo'}
                className="lodge-press tap-target rounded-full bg-lodge-card border-lodge-timber/25"
              >
                {dir === 'rtl' ? <ChevronLeft aria-hidden="true" /> : <ChevronRight aria-hidden="true" />}
              </Button>
              <span className="ms-1 text-xs font-bold tabular-nums text-lodge-muted">
                {activeIndex + 1} / {VENUE_DECK_PHOTOS.length}
              </span>
            </div>
          </div>

          {/* Desktop Stacked Card Deck (520ms cubic-bezier(0.16, 1, 0.3, 1)) */}
          <div className="hidden lg:block lg:col-span-7">
            <div className="relative h-[400px] w-full max-w-2xl mx-auto">
              {VENUE_DECK_PHOTOS.map((photo, idx) => {
                const offset = (idx - activeIndex + VENUE_DECK_PHOTOS.length) % VENUE_DECK_PHOTOS.length;
                const isFront = offset === 0;
                const stackPos = Math.min(offset, 3);
                return (
                  <motion.div
                    key={photo.id}
                    data-motion-id={isFront ? 'venue-deck-card' : undefined}
                    onClick={() => selectDeck(idx)}
                    style={{
                      transformOrigin: 'center bottom',
                      zIndex: VENUE_DECK_PHOTOS.length - offset,
                    }}
                    animate={
                      prefersReduced
                        ? { opacity: isFront ? 1 : 0, scale: 1, x: 0, y: 0, rotate: 0 }
                        : {
                            scale: 1 - stackPos * 0.055,
                            x: (dir === 'rtl' ? -1 : 1) * stackPos * 20,
                            y: stackPos * 14,
                            rotate: (dir === 'rtl' ? -1 : 1) * (stackPos === 0 ? 0 : stackPos % 2 === 0 ? -2.2 : 2.2),
                            opacity: offset > 3 ? 0 : 1 - stackPos * 0.14,
                          }
                    }
                    transition={{
                      duration: CAPTURED_TIMINGS_MS.venueDeckTransition / 1000,
                      ease: CAPTURED_CURVES.expoOut,
                    }}
                    className={cn(
                      'lodge-frame absolute inset-0 cursor-pointer rounded-[1.75rem] border-2 bg-lodge-hearth',
                      isFront ? 'border-lodge-amber/55 shadow-2xl' : 'border-lodge-cream/40'
                    )}
                  >
                    <img
                      src={photo.src}
                      alt={t(photo.title)}
                      className="size-full object-cover"
                    />
                    <span className="absolute start-4 top-4 z-10 rounded-full bg-lodge-hearth/80 px-3 py-1 text-xs font-semibold text-lodge-cream backdrop-blur-xs border border-white/15">
                      {t(photo.tag)}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Mobile Embla Swipe Carousel (buttery native touch gestures) */}
          <div className="lg:hidden overflow-clip" ref={emblaRef}>
            <div className="flex gap-3">
              {VENUE_DECK_PHOTOS.map((photo) => (
                <div key={photo.id} className="min-w-0 flex-[0_0_88%] sm:flex-[0_0_78%]">
                  <div className="lodge-frame aspect-[16/11] w-full rounded-2xl">
                    <img
                      src={photo.src}
                      alt={t(photo.title)}
                      loading="lazy"
                      className="size-full object-cover"
                    />
                    <span className="absolute start-3 top-3 z-10 rounded-full bg-lodge-hearth/80 px-2.5 py-0.5 text-[11px] font-semibold text-lodge-cream backdrop-blur-xs">
                      {t(photo.tag)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Home "No Surprises at the Door" Quick Pricing Table */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4 flex flex-col gap-2">
            <h2 className="font-display text-3xl font-extrabold text-lodge-basalt">
              {t(HOME_PRICES_TABLE.heading)}
            </h2>
            <p className="text-base text-lodge-muted leading-relaxed">
              {t(HOME_PRICES_TABLE.subtitle)}
            </p>
          </div>
          <div className="lg:col-span-8 lodge-surface overflow-clip rounded-3xl p-2 sm:p-4">
            <Table>
              <TableHeader>
                <TableRow className="border-lodge-timber/20 hover:bg-transparent">
                  <TableHead className="text-start font-display text-sm font-bold text-lodge-olive">
                    {lang === 'he' ? 'פעילות' : 'Activity'}
                  </TableHead>
                  <TableHead className="text-start font-display text-sm font-bold text-lodge-olive">
                    {lang === 'he' ? 'מחיר / פרטים' : 'Price / details'}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {HOME_PRICES_TABLE.rows.map((row, idx) => (
                  <motion.tr
                    key={idx}
                    data-motion-id="price-row"
                    initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
                    whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: CAPTURED_TIMINGS_MS.priceStaggerDuration / 1000,
                      delay: (idx * CAPTURED_TIMINGS_MS.priceStaggerGap) / 1000,
                      ease: CAPTURED_CURVES.crispEaseOut,
                    }}
                    className="border-b border-lodge-timber/12 last:border-0 transition-colors hover:bg-lodge-sand/45"
                  >
                    <TableCell className="py-4 font-semibold text-lodge-basalt">
                      {t(row.activity)}
                    </TableCell>
                    <TableCell className="py-4 text-sm sm:text-base font-medium text-lodge-amber-deep tabular-nums">
                      {t(row.details)}
                    </TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </section>
  );
}
