import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Clock, UtensilsCrossed } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/lib/i18n';
import { FOOD_DATA, PRICES_HOURS_DATA } from '@/data/siteConfig';
import { OliveSprig, PhotoCurtain } from '@/components/LodgeMotion';
import { CAPTURED_CURVES, CAPTURED_TIMINGS_MS } from '@/motion/capturedCurves';

export function FoodAndPrices() {
  const { lang, dir, t } = useLanguage();
  const prefersReduced = useReducedMotion();

  return (
    <div className="overflow-x-clip">
      {/* FOOD & BAR */}
      <section id="food" className="scroll-mt-24 px-4 py-16 md:px-6 md:py-24">
        <div className="mx-auto max-w-7xl grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="flex flex-col gap-5 lg:col-span-6">
            <OliveSprig />
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge className="rounded-full bg-lodge-olive text-lodge-cream px-3 py-1 text-xs font-bold">
                <UtensilsCrossed className="size-3.5 me-1" aria-hidden="true" />
                {lang === 'he' ? 'גלאט כשר · מועצה דתית גולן' : 'Glatt Kosher · Moatza Datit Golan'}
              </Badge>
            </div>
            <span className="font-script-locale text-2xl font-bold text-lodge-amber-deep">
              {t(FOOD_DATA.tagline)}
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-lodge-basalt sm:text-5xl">
              {t(FOOD_DATA.headline)}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-lodge-muted">
              {t(FOOD_DATA.body)}
            </p>

            {/* Tabbed Menu (shadcn/ui Tabs) */}
            <Tabs defaultValue="mains" dir={dir} className="w-full pt-1">
              <TabsList className="grid h-auto w-full grid-cols-2 rounded-2xl bg-lodge-sand/90 p-1.5">
                <TabsTrigger
                  value="mains"
                  className="min-h-[44px] rounded-xl text-sm font-bold data-[state=active]:bg-lodge-hearth data-[state=active]:text-lodge-cream"
                >
                  {lang === 'he' ? 'עיקריות' : 'Main items'}
                </TabsTrigger>
                <TabsTrigger
                  value="sides"
                  className="min-h-[44px] rounded-xl text-sm font-bold data-[state=active]:bg-lodge-hearth data-[state=active]:text-lodge-cream"
                >
                  {lang === 'he' ? 'תוספות, חטיפים ושתייה' : 'Sides, snacks & drinks'}
                </TabsTrigger>
              </TabsList>

              <TabsContent value="mains" className="mt-4">
                <div className="lodge-surface overflow-clip rounded-2xl p-1 sm:p-2">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-lodge-timber/15 hover:bg-transparent">
                        <TableHead className="text-start font-bold text-lodge-olive">
                          {lang === 'he' ? 'מנה' : 'Main items'}
                        </TableHead>
                        <TableHead className="text-end font-bold text-lodge-olive">
                          {lang === 'he' ? 'מחיר' : 'Price'}
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {FOOD_DATA.mains.map((row, idx) => (
                        <motion.tr
                          key={row.item.en}
                          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: CAPTURED_TIMINGS_MS.priceStaggerDuration / 1000,
                            delay: (idx * CAPTURED_TIMINGS_MS.priceStaggerGap) / 1000,
                            ease: CAPTURED_CURVES.crispEaseOut,
                          }}
                          className="border-b border-lodge-timber/12 last:border-0 hover:bg-lodge-sand/40"
                        >
                          <TableCell className="py-3.5 font-semibold text-lodge-basalt">
                            {t(row.item)}
                          </TableCell>
                          <TableCell className="py-3.5 text-end font-display font-bold text-lodge-amber-deep tabular-nums">
                            {row.price}
                          </TableCell>
                        </motion.tr>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </TabsContent>

              <TabsContent value="sides" className="mt-4">
                <div className="lodge-surface overflow-clip rounded-2xl p-1 sm:p-2">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-lodge-timber/15 hover:bg-transparent">
                        <TableHead className="text-start font-bold text-lodge-olive">
                          {lang === 'he' ? 'פריט' : 'Sides, snacks and drinks'}
                        </TableHead>
                        <TableHead className="text-end font-bold text-lodge-olive">
                          {lang === 'he' ? 'מחיר' : 'Price'}
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {FOOD_DATA.sides.map((row, idx) => (
                        <motion.tr
                          key={row.item.en}
                          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: CAPTURED_TIMINGS_MS.priceStaggerDuration / 1000,
                            delay: (idx * CAPTURED_TIMINGS_MS.priceStaggerGap) / 1000,
                            ease: CAPTURED_CURVES.crispEaseOut,
                          }}
                          className="border-b border-lodge-timber/12 last:border-0 hover:bg-lodge-sand/40"
                        >
                          <TableCell className="py-3 font-semibold text-lodge-basalt">
                            {t(row.item)}
                          </TableCell>
                          <TableCell className="py-3 text-end font-display font-bold text-lodge-amber-deep tabular-nums">
                            {row.price}
                          </TableCell>
                        </motion.tr>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </TabsContent>
            </Tabs>

            <p className="text-xs font-semibold text-lodge-olive">
              {t(FOOD_DATA.kosherNote)}
            </p>
          </div>

          <div className="lg:col-span-6">
            <PhotoCurtain
              src="./images/glatt-kosher-feast.jpg"
              alt={
                lang === 'he'
                  ? 'שולחן עץ עמוס בהמבורגר בשרי גלאט כשר, נקניקייה, צ׳יפס, טבעות בצל, שניצלונים, בירה ויין'
                  : 'Warm timber lodge table with Glatt kosher beef burger, hot dog, fries, onion rings, shnitzelonim, beer and wine'
              }
              badge={lang === 'he' ? 'מטבח בשרי גלאט כשר' : 'Glatt Kosher Meat Kitchen'}
              caption={
                lang === 'he'
                  ? 'מוגש בפינת האוכל או ישר למסלול הבאולינג.'
                  : 'Served in our dining area or delivered right to your lane.'
              }
              aspectClass="aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      {/* PRICES & HOURS */}
      <section
        id="prices"
        className="scroll-mt-24 bg-lodge-sand/55 border-y border-lodge-timber/15 px-4 py-16 md:px-6 md:py-24"
      >
        <div className="mx-auto max-w-7xl flex flex-col gap-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-lodge-basalt sm:text-5xl">
              {t(PRICES_HOURS_DATA.headline)}
            </h2>
            <p className="text-sm sm:text-base text-lodge-muted leading-relaxed">
              {t(PRICES_HOURS_DATA.peakDef)}
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Activity Pricing Table */}
            <div className="lg:col-span-7 lodge-surface overflow-clip rounded-3xl p-2 sm:p-4">
              <Table>
                <TableHeader>
                  <TableRow className="border-lodge-timber/20 hover:bg-transparent">
                    <TableHead className="text-start font-display text-sm font-bold text-lodge-olive">
                      {lang === 'he' ? 'פעילות' : 'Activity'}
                    </TableHead>
                    <TableHead className="text-end font-display text-sm font-bold text-lodge-olive">
                      {lang === 'he' ? 'מחיר' : 'Price'}
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {PRICES_HOURS_DATA.prices.map((row, idx) => (
                    <motion.tr
                      key={row.activity.en}
                      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
                      whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: CAPTURED_TIMINGS_MS.priceStaggerDuration / 1000,
                        delay: (idx * CAPTURED_TIMINGS_MS.priceStaggerGap) / 1000,
                        ease: CAPTURED_CURVES.crispEaseOut,
                      }}
                      className="border-b border-lodge-timber/12 last:border-0 hover:bg-lodge-sand/45"
                    >
                      <TableCell className="py-4 font-semibold text-lodge-basalt">
                        {t(row.activity)}
                      </TableCell>
                      <TableCell className="py-4 text-end text-sm sm:text-base font-bold text-lodge-amber-deep tabular-nums whitespace-nowrap">
                        {t(row.price)}
                      </TableCell>
                    </motion.tr>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Opening Hours Table */}
            <div className="lg:col-span-5 lodge-surface flex flex-col justify-between overflow-clip rounded-3xl p-2 sm:p-4">
              <Table>
                <TableHeader>
                  <TableRow className="border-lodge-timber/20 hover:bg-transparent">
                    <TableHead className="text-start font-display text-sm font-bold text-lodge-olive">
                      {lang === 'he' ? 'יום' : 'Day'}
                    </TableHead>
                    <TableHead className="text-start font-display text-sm font-bold text-lodge-olive">
                      {lang === 'he' ? 'שעות פעילות' : 'Hours'}
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {PRICES_HOURS_DATA.hours.map((row) => (
                    <TableRow
                      key={row.day.en}
                      className="border-b border-lodge-timber/12 last:border-0 hover:bg-lodge-sand/45"
                    >
                      <TableCell className="py-3.5 font-semibold text-lodge-basalt align-top whitespace-nowrap">
                        {t(row.day)}
                      </TableCell>
                      <TableCell className="py-3.5 text-sm font-medium text-lodge-muted">
                        {t(row.hours)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              <p className="mt-3 mx-2 mb-1 flex items-center gap-2 rounded-2xl bg-lodge-olive-soft/90 px-4 py-3 text-sm font-semibold text-lodge-olive">
                <Clock className="size-4 shrink-0" aria-hidden="true" />
                <span>{t(PRICES_HOURS_DATA.shabbatNote)}</span>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
