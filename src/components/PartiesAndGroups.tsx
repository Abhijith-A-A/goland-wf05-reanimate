import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Cake,
  Check,
  GraduationCap,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { NumberTicker } from '@/components/ui/number-ticker';
import { BorderBeam } from '@/components/ui/border-beam';
import { useLanguage } from '@/lib/i18n';
import {
  CAMPS_DATA,
  GROUPS_DATA,
  PARTIES_DATA,
  SOLDIERS_DATA,
} from '@/data/siteConfig';
import { CapturedStaggerItem, OliveSprig, PhotoCurtain } from '@/components/LodgeMotion';
import { CAPTURED_CURVES, CAPTURED_TIMINGS_MS } from '@/motion/capturedCurves';
import { cn } from '@/lib/utils';

interface PartiesAndGroupsProps {
  onOpenPartyDrawer: (preset?: 'birthday' | 'barmitzvah' | 'event') => void;
}

export function PartiesAndGroups({ onOpenPartyDrawer }: PartiesAndGroupsProps) {
  const { lang, t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [addLaserMap, setAddLaserMap] = useState<Record<string, boolean>>({
    birthday: false,
    barmitzvah: false,
  });
  const [addCorpVR, setAddCorpVR] = useState(false);

  const corporateTotal = GROUPS_DATA.corporate.basePrice + (addCorpVR ? GROUPS_DATA.corporate.vrAddon : 0);

  return (
    <div className="overflow-x-clip">
      {/* PARTIES SECTION */}
      <section id="parties" className="scroll-mt-24 px-4 py-16 md:px-6 md:py-24">
        <div className="mx-auto max-w-7xl flex flex-col gap-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="flex flex-col gap-4 lg:col-span-5">
              <OliveSprig />
              <span className="font-script-locale text-2xl font-bold text-lodge-amber-deep">
                {t(PARTIES_DATA.tagline)}
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-lodge-basalt sm:text-5xl">
                {t(PARTIES_DATA.headline)}
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-lodge-muted">
                {t(PARTIES_DATA.body)}
              </p>
              <p className="text-sm leading-relaxed text-lodge-olive font-medium">
                {t(PARTIES_DATA.extraNote)}
              </p>
            </div>

            <div className="lg:col-span-7">
              <PhotoCurtain
                src="./images/party-loft-mezzanine.jpg"
                alt={
                  lang === 'he'
                    ? 'גלריית המסיבות העליונה של GO.Land משקיפה על המסלולים והבר'
                    : 'Upstairs mezzanine birthday party loft overlooking the bowling lanes and bar'
                }
                badge={lang === 'he' ? 'צילום להמחשה · גלריית מסיבות' : 'Placeholder · Party Loft'}
                caption={
                  lang === 'he'
                    ? 'אזור מסיבות שמור למעלה, עם נוף ישיר למסלולים.'
                    : 'Your own reserved upstairs party loft overlooking the lanes.'
                }
                aspectClass="aspect-[16/10]"
              />
            </div>
          </div>

          {/* Interactive Birthday & Bar Mitzvah Configurator Cards */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PARTIES_DATA.packages.map((pkg, idx) => {
              const withLaser = !!addLaserMap[pkg.id];
              const totalPrice = pkg.basePrice + (withLaser ? pkg.laserTagAddon : 0);
              const isFeatured = pkg.id === 'barmitzvah';

              return (
                <CapturedStaggerItem key={pkg.id} index={idx} gapMs={100}>
                  <Card
                    className={cn(
                      'lodge-surface lodge-hover-lift relative flex h-full flex-col justify-between overflow-clip rounded-[2rem] border p-0 gap-0',
                      isFeatured ? 'border-lodge-amber/50' : 'border-lodge-timber/20'
                    )}
                  >
                    <CardHeader className="gap-3 p-6 pb-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge
                          className={cn(
                            'rounded-full px-3 py-1 text-xs font-bold',
                            isFeatured
                              ? 'bg-lodge-amber-soft text-lodge-basalt'
                              : 'bg-lodge-olive-soft text-lodge-olive'
                          )}
                        >
                          <Cake className="size-3.5 me-1" aria-hidden="true" />
                          {t(pkg.duration)} · {t(pkg.capacity)}
                        </Badge>
                        <span className="text-xs font-semibold text-lodge-muted">
                          {lang === 'he' ? 'מחיר פתיחה' : 'Opening price'}
                        </span>
                      </div>

                      <CardTitle className="font-display text-2xl sm:text-3xl font-extrabold text-lodge-basalt">
                        {t(pkg.name)}
                      </CardTitle>

                      <div className="flex items-baseline gap-1.5 font-display text-4xl font-extrabold text-lodge-amber-deep tabular-nums">
                        <span>₪</span>
                        <NumberTicker value={totalPrice} className="text-lodge-amber-deep font-display font-extrabold" />
                      </div>
                    </CardHeader>

                    <CardContent className="flex flex-col gap-5 px-6 pb-5">
                      <ul className="flex flex-col gap-2.5">
                        {pkg.includes.map((item) => (
                          <li key={item.en} className="flex items-center gap-2.5 text-sm sm:text-base text-lodge-basalt/90">
                            <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-lodge-olive/15 text-lodge-olive">
                              <Check className="size-3.5" aria-hidden="true" />
                            </span>
                            <span>{t(item)}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Interactive Laser Tag Add-on Toggle */}
                      <motion.label
                        htmlFor={`addon-${pkg.id}`}
                        whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                        transition={{ duration: 0.14, ease: CAPTURED_CURVES.pressOut }}
                        className={cn(
                          'flex min-h-[54px] cursor-pointer items-center justify-between gap-3 rounded-2xl border px-4 py-3 transition-colors',
                          withLaser
                            ? 'border-lodge-terracotta/55 bg-lodge-terracotta/10'
                            : 'border-lodge-timber/20 bg-lodge-sand/55 hover:bg-lodge-sand'
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <Checkbox
                            id={`addon-${pkg.id}`}
                            checked={withLaser}
                            onCheckedChange={(checked) =>
                              setAddLaserMap((prev) => ({ ...prev, [pkg.id]: Boolean(checked) }))
                            }
                          />
                          <Label
                            htmlFor={`addon-${pkg.id}`}
                            className="cursor-pointer text-sm font-bold text-lodge-basalt"
                          >
                            {lang === 'he' ? 'הוספת משחק לייזר טאג לקבוצה' : 'Add laser tag game for the group'}
                          </Label>
                        </div>
                        <span className="shrink-0 text-sm font-extrabold text-lodge-terracotta tabular-nums">
                          +₪{pkg.laserTagAddon.toLocaleString()}
                        </span>
                      </motion.label>
                    </CardContent>

                    <CardFooter className="p-6 pt-1">
                      <Button
                        size="lg"
                        onClick={() => onOpenPartyDrawer(pkg.id)}
                        className="lodge-press min-h-[50px] w-full rounded-full bg-lodge-hearth text-base font-bold text-lodge-cream shadow-md hover:bg-lodge-amber-deep"
                      >
                        {lang === 'he' ? 'בדקו תאריך למסיבה' : 'Check a Date'}
                      </Button>
                    </CardFooter>

                    {isFeatured && (
                      <BorderBeam
                        size={110}
                        duration={11}
                        borderWidth={1.5}
                        colorFrom="#c98229"
                        colorTo="#3f5b3d"
                      />
                    )}
                  </Card>
                </CapturedStaggerItem>
              );
            })}
          </div>
        </div>
      </section>

      {/* GROUPS & EVENTS + SOLDIERS & IDF + CAMPS */}
      <section
        id="groups"
        className="scroll-mt-24 bg-lodge-sand/60 border-y border-lodge-timber/15 px-4 py-16 md:px-6 md:py-24"
      >
        <div className="mx-auto max-w-7xl flex flex-col gap-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="flex flex-col gap-4 lg:col-span-6">
              <span className="font-script-locale text-2xl font-bold text-lodge-olive">
                {t(GROUPS_DATA.tagline)}
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-lodge-basalt sm:text-5xl">
                {t(GROUPS_DATA.headline)}
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-lodge-muted">
                {t(GROUPS_DATA.intro)}
              </p>

              {/* Corporate Event Configurator Card */}
              <Card className="lodge-surface mt-2 rounded-3xl border-lodge-timber/20 p-5 gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-xl font-bold text-lodge-basalt">
                      {t(GROUPS_DATA.corporate.title)}
                    </h3>
                    <p className="text-xs font-semibold text-lodge-olive">
                      {t(GROUPS_DATA.corporate.meta)}
                    </p>
                  </div>
                  <div className="flex items-baseline gap-1 font-display text-3xl font-extrabold text-lodge-amber-deep tabular-nums">
                    <span>₪</span>
                    <NumberTicker value={corporateTotal} className="text-lodge-amber-deep font-display font-extrabold" />
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-lodge-muted">
                  {t(GROUPS_DATA.corporate.description)}
                </p>

                <label
                  htmlFor="corp-vr-addon"
                  className={cn(
                    'flex min-h-[50px] cursor-pointer items-center justify-between gap-3 rounded-2xl border px-4 py-2.5 transition-colors',
                    addCorpVR
                      ? 'border-lodge-cobalt/50 bg-lodge-cobalt/10'
                      : 'border-lodge-timber/20 bg-lodge-sand/50'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Checkbox
                      id="corp-vr-addon"
                      checked={addCorpVR}
                      onCheckedChange={(checked) => setAddCorpVR(Boolean(checked))}
                    />
                    <span className="text-sm font-bold text-lodge-basalt">
                      {lang === 'he' ? 'הוספת משחק VR לקבוצה' : 'Add a VR game for the group'}
                    </span>
                  </div>
                  <span className="text-sm font-extrabold text-lodge-cobalt tabular-nums">
                    +₪{GROUPS_DATA.corporate.vrAddon}
                  </span>
                </label>

                <p className="text-xs text-lodge-muted">{t(GROUPS_DATA.corporate.scaleNote)}</p>

                <Button
                  size="lg"
                  onClick={() => onOpenPartyDrawer('event')}
                  className="lodge-press min-h-[48px] w-full rounded-full bg-lodge-olive font-bold text-lodge-cream hover:bg-lodge-olive/90"
                >
                  <Users data-icon="inline-start" aria-hidden="true" />
                  {lang === 'he' ? 'תכננו אירוע חברה או קבוצה' : 'Plan a Group Event'}
                </Button>
              </Card>
            </div>

            <div className="flex flex-col gap-5 lg:col-span-6">
              <PhotoCurtain
                src="./images/olive-basalt-craft.jpg"
                alt={
                  lang === 'he'
                    ? 'אבן בזלת גולנית, עץ אלון ממוחזר וענף זית באור ערב חם'
                    : 'Volcanic Golan basalt stone, reclaimed oak beam, and fresh olive-leaf sprig'
                }
                badge={lang === 'he' ? 'אירועים וחסויות מקומיות' : 'Community & Sponsors'}
                aspectClass="aspect-[16/10]"
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <Card className="lodge-surface rounded-2xl p-5 gap-2 border-lodge-timber/18">
                  <Sparkles className="size-5 text-lodge-amber-deep" aria-hidden="true" />
                  <h3 className="font-display text-base font-bold text-lodge-basalt">
                    {lang === 'he' ? 'בתי ספר ותנועות נוער' : 'Schools & Youth Groups'}
                  </h3>
                  <p className="text-sm text-lodge-muted leading-relaxed">
                    {t(GROUPS_DATA.communityNote)}
                  </p>
                </Card>

                <Card className="lodge-surface rounded-2xl p-5 gap-2 border-lodge-timber/18">
                  <HeartHandshake className="size-5 text-lodge-olive" aria-hidden="true" />
                  <h3 className="font-display text-base font-bold text-lodge-basalt">
                    {lang === 'he' ? 'עסקים ונותני חסות' : 'Local Business Sponsors'}
                  </h3>
                  <p className="text-sm text-lodge-muted leading-relaxed">
                    {t(GROUPS_DATA.sponsorsNote)}
                  </p>
                </Card>
              </div>
            </div>
          </div>

          {/* Soldiers & IDF + Camps Split */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <motion.article
              id="soldiers"
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
              whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: CAPTURED_TIMINGS_MS.cardStaggerDuration / 1000, ease: CAPTURED_CURVES.crispEaseOut }}
              className="scroll-mt-24 lodge-surface flex flex-col justify-between gap-4 rounded-3xl border border-lodge-olive/35 p-6 sm:p-7"
            >
              <div className="flex flex-col gap-3">
                <Badge className="w-fit rounded-full bg-lodge-olive text-lodge-cream px-3 py-1 text-xs font-bold">
                  <ShieldCheck className="size-3.5 me-1" aria-hidden="true" />
                  {t(SOLDIERS_DATA.headline)}
                </Badge>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-lodge-basalt">
                  {t(SOLDIERS_DATA.tagline)}
                </h3>
                <p className="text-lg font-bold text-lodge-olive">
                  {t(SOLDIERS_DATA.discountCallout)}
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-lodge-muted">
                  {t(SOLDIERS_DATA.body)}
                </p>
                <p className="text-sm font-semibold text-lodge-basalt/90">
                  {t(SOLDIERS_DATA.units)}
                </p>
              </div>
              <Button
                variant="outline"
                onClick={() => onOpenPartyDrawer('event')}
                className="lodge-press min-h-[48px] w-fit rounded-full border-lodge-olive/40 font-bold text-lodge-olive hover:bg-lodge-olive-soft"
              >
                {lang === 'he' ? 'תיאום יום יחידה' : 'Plan a Unit Outing'}
              </Button>
            </motion.article>

            <motion.article
              id="camps"
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
              whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: CAPTURED_TIMINGS_MS.cardStaggerDuration / 1000, delay: 0.1, ease: CAPTURED_CURVES.crispEaseOut }}
              className="scroll-mt-24 lodge-surface flex flex-col justify-between gap-4 rounded-3xl border border-lodge-amber/40 p-6 sm:p-7"
            >
              <div className="flex flex-col gap-3">
                <Badge className="w-fit rounded-full bg-lodge-amber-soft text-lodge-basalt px-3 py-1 text-xs font-bold">
                  <GraduationCap className="size-3.5 me-1" aria-hidden="true" />
                  {t(CAMPS_DATA.headline)}
                </Badge>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-lodge-basalt">
                  {t(CAMPS_DATA.tagline)}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-lodge-muted">
                  {t(CAMPS_DATA.body)}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {CAMPS_DATA.grades.map((g) => (
                    <span
                      key={g}
                      dir="ltr"
                      className="rounded-full border border-lodge-timber/20 bg-lodge-sand px-3 py-1 text-xs font-bold text-lodge-basalt"
                    >
                      {lang === 'he' ? `כיתות ${g}` : `Grades ${g}`}
                    </span>
                  ))}
                </div>
                <p className="text-xs font-medium text-lodge-muted">{t(CAMPS_DATA.minPerGroup)}</p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-lodge-timber/15">
                <p className="font-display text-2xl font-extrabold text-lodge-amber-deep tabular-nums">
                  {CAMPS_DATA.price}{' '}
                  <span className="text-sm font-semibold text-lodge-muted">
                    {t(CAMPS_DATA.priceUnit)}
                  </span>
                </p>
                <Button
                  variant="outline"
                  onClick={() => onOpenPartyDrawer('event')}
                  className="lodge-press min-h-[48px] rounded-full border-lodge-amber-deep/40 font-bold text-lodge-amber-deep hover:bg-lodge-amber-soft/50"
                >
                  {lang === 'he' ? 'פרטים על קייטנות' : 'Ask about Camps'}
                </Button>
              </div>
            </motion.article>
          </div>
        </div>
      </section>
    </div>
  );
}
