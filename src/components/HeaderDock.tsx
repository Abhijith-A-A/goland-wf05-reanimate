import React, { useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import {
  Menu,
  Phone,
  MessageCircle,
  CalendarHeart,
  ChevronDown,
  MapPin,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerTrigger,
} from '@/components/ui/drawer';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { AnimatedBackground } from '@/components/ui/animated-background';
import { useLanguage } from '@/lib/i18n';
import {
  NAV_ITEMS,
  FOOTER_NAV_ITEMS,
  OPENING_BANNER,
  SITE_META,
} from '@/data/siteConfig';
import { BrandName } from '@/components/LodgeMotion';
import { CAPTURED_SPRINGS, CAPTURED_TIMINGS_MS, CAPTURED_CURVES } from '@/motion/capturedCurves';
import { cn } from '@/lib/utils';

interface HeaderDockProps {
  onOpenPartyDrawer: (preset?: 'birthday' | 'barmitzvah' | 'event') => void;
  onOpenNewsletter: () => void;
  onOpenAccessibility: () => void;
}

export function HeaderDock({
  onOpenPartyDrawer,
  onOpenNewsletter,
  onOpenAccessibility,
}: HeaderDockProps) {
  const { lang, setLang, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const primaryNav = NAV_ITEMS.slice(0, 6);
  const secondaryNav = [...NAV_ITEMS.slice(6), ...FOOTER_NAV_ITEMS];

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    if (id === 'accessibility') {
      onOpenAccessibility();
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Top Opening Summer 2028 Banner */}
      {OPENING_BANNER.enabled && (
        <div className="relative z-40 bg-lodge-olive text-lodge-cream border-b border-lodge-hearth/15">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:text-sm">
            <p className="font-medium leading-snug">
              <strong className="font-bold text-lodge-amber-soft">
                {t(OPENING_BANNER.headline)}
              </strong>{' '}
              <span className="text-lodge-cream/90">{t(OPENING_BANNER.subcopy)}</span>
            </p>
            <button
              type="button"
              onClick={onOpenNewsletter}
              className="lodge-press inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-lodge-amber-soft px-3.5 py-1 text-xs font-bold text-lodge-basalt hover:bg-lodge-amber hover:text-lodge-cream cursor-pointer"
            >
              <CalendarHeart className="size-3.5" aria-hidden="true" />
              <span>{lang === 'he' ? 'הרשמה + מועדון ימי הולדת' : 'Join List & Birthday Club'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Sticky Header + Lodge Compass Scroll Progress */}
      <header className="sticky top-0 z-40 w-full border-b border-lodge-timber/12 bg-lodge-cream/90 backdrop-blur-md">
        <motion.div
          aria-hidden="true"
          data-motion-id="scroll-compass"
          style={{ scaleX: smoothProgress }}
          className="h-[3px] w-full origin-left bg-gradient-to-r from-lodge-olive via-lodge-amber to-lodge-terracotta rtl:origin-right"
        />

        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 md:h-[72px] md:px-6">
          {/* Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="lodge-press flex min-h-[48px] shrink-0 items-center gap-2.5 rounded-xl px-1"
            aria-label="GO.Land home"
          >
            <span className="flex size-9 items-center justify-center rounded-full bg-lodge-hearth text-lodge-amber shadow-md ring-2 ring-lodge-amber/35">
              <span className="brand-wordmark text-sm font-extrabold tracking-tighter">G</span>
            </span>
            <span className="flex flex-col leading-none">
              <BrandName className="text-xl text-lodge-basalt" />
              <span className="font-script-locale text-xs text-lodge-olive">
                {t(SITE_META.tagline)}
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label={lang === 'he' ? 'ניווט ראשי' : 'Primary navigation'}
            className="hidden lg:flex items-center gap-0.5"
          >
            {primaryNav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className="lodge-press rounded-full px-3 py-2 text-sm font-medium text-lodge-basalt/85 hover:bg-lodge-sand/80 hover:text-lodge-basalt whitespace-nowrap"
              >
                {t(item.label)}
              </a>
            ))}

            <Popover>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  className="lodge-press inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-lodge-basalt/85 hover:bg-lodge-sand/80 hover:text-lodge-basalt cursor-pointer whitespace-nowrap"
                >
                  <span>{lang === 'he' ? 'עוד' : 'More'}</span>
                  <ChevronDown className="size-3.5" aria-hidden="true" />
                </button>
              </PopoverTrigger>
              <PopoverContent
                align="end"
                className="w-56 rounded-2xl border-lodge-timber/20 bg-lodge-card p-2 shadow-xl"
              >
                <div className="flex flex-col gap-0.5">
                  {secondaryNav.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className="rounded-xl px-3 py-2 text-sm font-medium text-lodge-basalt hover:bg-lodge-sand/80"
                    >
                      {t(item.label)}
                    </a>
                  ))}
                </div>
              </PopoverContent>
            </Popover>
          </nav>

          {/* Right/End Controls: Elastic Language Switcher + CTA + Mobile Drawer Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              role="group"
              aria-label={lang === 'he' ? 'החלפת שפה' : 'Switch language'}
              className="relative inline-flex items-center rounded-full border border-lodge-timber/20 bg-lodge-sand/90 p-1 shadow-inner"
            >
              {(['he', 'en'] as const).map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    data-id={code}
                    data-motion-id={active ? 'pill-indicator' : undefined}
                    onClick={() => setLang(code)}
                    className={cn(
                      'relative inline-flex h-[34px] w-[42px] items-center justify-center rounded-full text-xs font-bold transition-colors cursor-pointer select-none',
                      active ? 'text-lodge-cream' : 'text-lodge-basalt/75 hover:text-lodge-basalt'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="header-lang-pill"
                        transition={CAPTURED_SPRINGS.pill}
                        className="absolute inset-0 rounded-full bg-lodge-hearth shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{code === 'he' ? 'עב' : 'EN'}</span>
                  </button>
                );
              })}
            </div>

            <Button
              size="sm"
              onClick={() => onOpenPartyDrawer('birthday')}
              className="hidden sm:inline-flex lodge-press min-h-[40px] rounded-full bg-lodge-amber-deep px-4 text-sm font-semibold text-lodge-cream shadow-md hover:bg-lodge-amber"
            >
              {lang === 'he' ? 'בדקו תאריך' : 'Check a Date'}
            </Button>

            {/* Mobile Drawer Trigger (Vaul spring sheet) */}
            <Drawer open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <DrawerTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label={lang === 'he' ? 'פתח תפריט' : 'Open menu'}
                  className="lg:hidden tap-target rounded-full border-lodge-timber/25 bg-lodge-card text-lodge-basalt shadow-sm"
                >
                  <Menu aria-hidden="true" />
                </Button>
              </DrawerTrigger>
              <DrawerContent
                data-motion-id="party-drawer"
                className="max-h-[88vh] rounded-t-3xl border-t border-lodge-timber/20 bg-lodge-cream px-5 pb-8 pt-2 text-lodge-basalt"
              >
                <DrawerHeader className="flex flex-row items-center justify-between px-0 pb-3 text-start">
                  <div>
                    <DrawerTitle className="font-display text-xl font-bold text-lodge-basalt">
                      <BrandName />
                    </DrawerTitle>
                    <DrawerDescription className="text-sm text-lodge-muted">
                      {t(SITE_META.address)}
                    </DrawerDescription>
                  </div>
                  <DrawerClose asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="tap-target rounded-full"
                      aria-label={lang === 'he' ? 'סגור' : 'Close'}
                    >
                      <X aria-hidden="true" />
                    </Button>
                  </DrawerClose>
                </DrawerHeader>

                <div className="grid grid-cols-2 gap-2 py-2">
                  {[...NAV_ITEMS, ...FOOTER_NAV_ITEMS].map((item, idx) => (
                    <motion.a
                      key={item.id}
                      href={`#${item.id}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: CAPTURED_TIMINGS_MS.drawerEnter / 1000,
                        delay: (idx * 25) / 1000,
                        ease: CAPTURED_CURVES.drawerOut,
                      }}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className="lodge-press flex min-h-[48px] items-center rounded-xl border border-lodge-timber/15 bg-lodge-card px-3.5 text-sm font-semibold text-lodge-basalt shadow-xs active:bg-lodge-sand"
                    >
                      {t(item.label)}
                    </motion.a>
                  ))}
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <a
                    href={SITE_META.phoneHref}
                    className="lodge-press inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-lodge-olive px-4 text-sm font-semibold text-lodge-cream shadow-sm"
                  >
                    <Phone className="size-4" aria-hidden="true" />
                    <span>{lang === 'he' ? 'התקשרו' : 'Call'}</span>
                  </a>
                  <a
                    href={SITE_META.wazeHref}
                    target="_blank"
                    rel="noreferrer"
                    className="lodge-press inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-lodge-sand px-4 text-sm font-semibold text-lodge-basalt border border-lodge-timber/20"
                  >
                    <MapPin className="size-4" aria-hidden="true" />
                    <span>Waze</span>
                  </a>
                </div>
              </DrawerContent>
            </Drawer>
          </div>
        </div>
      </header>

      {/* Mobile Thumb-Zone Bottom Dock (390×844 ergonomics, 48x48+ tap targets) */}
      <nav
        aria-label={lang === 'he' ? 'קיצורי דרך לנייד' : 'Mobile quick actions'}
        className="fixed inset-x-3 bottom-3 z-40 flex items-center justify-between gap-1 rounded-2xl border border-lodge-cream/25 bg-lodge-hearth/95 p-1.5 text-lodge-cream shadow-2xl backdrop-blur-md md:hidden"
      >
        <a
          href="#bowling"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('bowling');
          }}
          className="lodge-press flex min-h-[48px] flex-1 flex-col items-center justify-center rounded-xl text-[11px] font-semibold text-lodge-cream/90 hover:bg-white/10"
        >
          <span>{lang === 'he' ? 'פעילויות' : 'Play'}</span>
        </a>
        <button
          type="button"
          onClick={() => onOpenPartyDrawer('birthday')}
          className="lodge-press flex min-h-[48px] flex-1 flex-col items-center justify-center rounded-xl bg-lodge-amber px-2 text-[11px] font-bold text-lodge-basalt shadow-sm cursor-pointer"
        >
          <span>{lang === 'he' ? 'בדקו תאריך' : 'Check Date'}</span>
        </button>
        <a
          href={SITE_META.phoneHref}
          className="lodge-press flex min-h-[48px] min-w-[48px] flex-col items-center justify-center rounded-xl text-[11px] font-semibold text-lodge-cream/90 hover:bg-white/10"
          aria-label={lang === 'he' ? 'חיוג ל-GO.Land' : 'Call GO.Land'}
        >
          <Phone className="size-4" aria-hidden="true" />
          <span className="mt-0.5">{lang === 'he' ? 'חייגו' : 'Call'}</span>
        </a>
        <a
          href={SITE_META.whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="lodge-press flex min-h-[48px] min-w-[48px] flex-col items-center justify-center rounded-xl bg-[#25D366] text-[#112618] font-bold text-[11px]"
          aria-label="WhatsApp GO.Land"
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          <span className="mt-0.5">WA</span>
        </a>
      </nav>

      {/* Persistent Floating WhatsApp Button (Desktop & Tablet — visible on every view!) */}
      <motion.a
        href={SITE_META.whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label={lang === 'he' ? 'שלחו הודעת WhatsApp ל-GO.Land' : 'Chat with GO.Land on WhatsApp'}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.6, ease: CAPTURED_CURVES.expoOut }}
        className="lodge-press hidden md:inline-flex fixed bottom-6 end-6 z-40 items-center gap-2.5 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-bold text-[#0e2616] shadow-[0_12px_30px_-8px_rgba(37,211,102,0.6)] ring-2 ring-white/80 hover:brightness-105"
      >
        <MessageCircle className="size-5 fill-current/15" aria-hidden="true" />
        <span dir="ltr">{SITE_META.phoneDisplay}</span>
      </motion.a>
    </>
  );
}
