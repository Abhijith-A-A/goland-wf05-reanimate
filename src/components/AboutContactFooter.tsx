import React, { useState } from 'react';
import { toast } from 'sonner';
import {
  Accessibility,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { useLanguage } from '@/lib/i18n';
import {
  ABOUT_DATA,
  BIRTHDAY_MONTHS,
  FOOTER_NAV_ITEMS,
  NAV_ITEMS,
  OPENING_BANNER,
  SITE_META,
} from '@/data/siteConfig';
import {
  BrandName,
  BrushDivider,
  OliveSprig,
  renderWithBrand,
} from '@/components/LodgeMotion';

interface AboutContactFooterProps {
  onOpenAccessibility: () => void;
}

export function AboutContactFooter({ onOpenAccessibility }: AboutContactFooterProps) {
  const { lang, dir, t } = useLanguage();

  // Contact form state
  const [contact, setContact] = useState({
    name: '',
    phone: '',
    email: '',
    plan: '',
    date: '',
  });
  const [contactSent, setContactSent] = useState(false);

  // Newsletter / Birthday Club state (Home & Footer section)
  const [news, setNews] = useState({
    name: '',
    email: '',
    phone: '',
    birthdayClub: false,
    birthMonth: '',
  });
  const [newsSent, setNewsSent] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.name.trim() || !contact.phone.trim() || !contact.email.trim()) {
      toast.error(
        lang === 'he'
          ? 'נא למלא שם, טלפון ואימייל.'
          : 'Please enter your name, phone number, and email.'
      );
      return;
    }
    setContactSent(true);
    toast.success(
      lang === 'he'
        ? `הפנייה מוכנה לשליחה אל ${SITE_META.email}. תודה!`
        : `Inquiry logged for ${SITE_META.email}. Thank you!`
    );
  };

  const handleNewsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!news.name.trim() || !news.email.trim()) {
      toast.error(
        lang === 'he'
          ? 'נא למלא שם וכתובת אימייל.'
          : 'Please fill in your name and email address.'
      );
      return;
    }
    if (news.birthdayClub && !news.birthMonth) {
      toast.error(
        lang === 'he'
          ? 'בחרו את חודש יום ההולדת של הילד/ה.'
          : "Please select the child's birthday month."
      );
      return;
    }
    setNewsSent(true);
    toast.success(
      lang === 'he'
        ? 'נרשמתם לעדכוני הפתיחה לקיץ 2028!'
        : "You're on the Summer 2028 list!"
    );
  };

  const contactMailto = `mailto:${SITE_META.email}?subject=${encodeURIComponent(
    `GO.Land Inquiry from ${contact.name || 'Guest'}`
  )}&body=${encodeURIComponent(
    `Name: ${contact.name}\nPhone: ${contact.phone}\nEmail: ${contact.email}\nPreferred Date: ${contact.date}\nPlanning: ${contact.plan}`
  )}`;

  const scrollTo = (id: string) => {
    if (id === 'accessibility') {
      onOpenAccessibility();
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* ABOUT US */}
      <section id="about" className="scroll-mt-24 px-4 py-16 md:px-6 md:py-24 overflow-x-clip">
        <div className="mx-auto max-w-4xl text-center flex flex-col items-center gap-5">
          <OliveSprig className="h-6 w-20" />
          <span className="font-script-locale text-2xl font-bold text-lodge-amber-deep">
            {t(ABOUT_DATA.tagline)}
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-lodge-basalt sm:text-5xl">
            {t(ABOUT_DATA.headline)}
          </h2>
          <div className="flex flex-col gap-4 text-base sm:text-lg leading-relaxed text-lodge-muted max-w-3xl">
            {ABOUT_DATA.paragraphs.map((p, idx) => (
              <p key={idx}>{renderWithBrand(t(p))}</p>
            ))}
          </div>
          <div className="mt-2 inline-flex flex-wrap items-center justify-center gap-3">
            <span className="rounded-full border border-lodge-olive/25 bg-lodge-olive-soft px-4 py-2 text-xs sm:text-sm font-bold text-lodge-olive">
              {lang === 'he' ? 'אלן וחנה פרזין · תושבי הגולן' : 'Alan & Chana Frazin · Golan Founders'}
            </span>
            <span className="rounded-full border border-lodge-amber/35 bg-lodge-amber-soft px-4 py-2 text-xs sm:text-sm font-bold text-lodge-basalt">
              {lang === 'he' ? '10% מתזרים חיובי לצדקה' : '10% positive cash flow to charity'}
            </span>
          </div>
        </div>
      </section>

      {/* CONTACT & MAP */}
      <section
        id="contact"
        className="scroll-mt-24 bg-lodge-sand/60 border-t border-lodge-timber/15 px-4 py-16 md:px-6 md:py-24 overflow-x-clip"
      >
        <div className="mx-auto max-w-7xl flex flex-col gap-10">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-lodge-basalt sm:text-5xl">
              {lang === 'he' ? 'צור קשר והגעה' : 'Contact'}
            </h2>
            <p className="text-base sm:text-lg text-lodge-muted">
              {renderWithBrand(t(SITE_META.address))}
            </p>
            <p className="text-xs sm:text-sm font-medium text-lodge-olive">
              {t(SITE_META.wixBookingsNote)}
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Map + Quick Links */}
            <div className="flex flex-col gap-5 lg:col-span-6">
              <div className="lodge-frame aspect-[16/10] w-full rounded-3xl bg-lodge-hearth/10">
                <iframe
                  title={lang === 'he' ? 'מפת הגעה אל GO.Land בקניון דלק, קצרין' : 'Map to GO.Land at Delek Mall, Katzrin'}
                  src={SITE_META.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="size-full border-0"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={SITE_META.wazeHref}
                  target="_blank"
                  rel="noreferrer"
                  className="lodge-press inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl bg-lodge-hearth px-4 text-sm font-bold text-lodge-cream shadow-sm hover:bg-lodge-amber-deep"
                >
                  <Navigation className="size-4" aria-hidden="true" />
                  <span>{lang === 'he' ? 'פתיחה ב-Waze' : 'Open in Waze'}</span>
                  <ExternalLink className="size-3.5 opacity-75" aria-hidden="true" />
                </a>
                <a
                  href={SITE_META.googleMapsHref}
                  target="_blank"
                  rel="noreferrer"
                  className="lodge-press inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl border border-lodge-timber/25 bg-lodge-card px-4 text-sm font-bold text-lodge-basalt shadow-xs hover:bg-lodge-sand"
                >
                  <MapPin className="size-4 text-lodge-olive" aria-hidden="true" />
                  <span>{lang === 'he' ? 'פתיחה ב-Google Maps' : 'Open in Google Maps'}</span>
                </a>
              </div>

              <div className="lodge-surface flex flex-col gap-3 rounded-3xl p-5">
                <a
                  href={SITE_META.phoneHref}
                  className="lodge-press flex min-h-[44px] items-center gap-3 text-sm sm:text-base font-semibold text-lodge-basalt hover:text-lodge-olive"
                >
                  <Phone className="size-4 text-lodge-olive shrink-0" aria-hidden="true" />
                  <span dir="ltr">{SITE_META.phoneDisplay}</span>
                </a>
                <a
                  href={SITE_META.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="lodge-press flex min-h-[44px] items-center gap-3 text-sm sm:text-base font-semibold text-lodge-basalt hover:text-[#167a3b]"
                >
                  <MessageCircle className="size-4 text-[#1e9e4f] shrink-0" aria-hidden="true" />
                  <span>WhatsApp · <span dir="ltr">{SITE_META.phoneDisplay}</span></span>
                </a>
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="lodge-press flex min-h-[44px] items-center gap-3 text-sm sm:text-base font-semibold text-lodge-basalt hover:text-lodge-amber-deep"
                >
                  <Mail className="size-4 text-lodge-amber-deep shrink-0" aria-hidden="true" />
                  <span dir="ltr">{SITE_META.email}</span>
                </a>
                <Separator className="my-1 bg-lodge-timber/15" />
                <div className="flex flex-wrap gap-2">
                  {SITE_META.socials.map((soc) => (
                    <a
                      key={soc.id}
                      href={soc.href}
                      target="_blank"
                      rel="noreferrer"
                      dir="ltr"
                      className="rounded-full border border-lodge-timber/20 bg-lodge-sand/70 px-3 py-1.5 text-xs font-bold text-lodge-basalt hover:bg-lodge-amber-soft"
                    >
                      {soc.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <Card className="lodge-surface rounded-3xl border-lodge-timber/20 p-6 sm:p-8 lg:col-span-6">
              {contactSent ? (
                <div className="flex h-full min-h-[300px] flex-col items-center justify-center gap-4 text-center">
                  <CheckCircle2 className="size-12 text-lodge-olive" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-bold text-lodge-basalt">
                    {lang === 'he' ? 'הפרטים שלכם מוכנים לשליחה' : 'Your message is ready to send'}
                  </h3>
                  <p className="max-w-md text-sm text-lodge-muted">
                    {lang === 'he'
                      ? `כל הפניות מופנות אל ${SITE_META.email}. ניתן ללחוץ כאן לפתיחה ישירה באפליקציית המייל או לשלוח לנו הודעה ב-WhatsApp.`
                      : `Every form targets ${SITE_META.email}. Open your mail app below to dispatch it directly, or ping us on WhatsApp.`}
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <a
                      href={contactMailto}
                      className="lodge-press inline-flex min-h-[48px] items-center gap-2 rounded-full bg-lodge-olive px-5 text-sm font-bold text-lodge-cream"
                    >
                      <Mail className="size-4" aria-hidden="true" />
                      <span>{lang === 'he' ? 'שליחה במייל' : 'Send via Email'}</span>
                    </a>
                    <Button
                      variant="outline"
                      onClick={() => setContactSent(false)}
                      className="min-h-[48px] rounded-full"
                    >
                      {lang === 'he' ? 'שליחת פנייה נוספת' : 'Send another'}
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="flex flex-col gap-4" noValidate>
                  <h3 className="font-display text-2xl font-bold text-lodge-basalt">
                    {lang === 'he' ? 'דברו איתנו' : 'Send us a note'}
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="c-name">{lang === 'he' ? 'שם' : 'Name'}</Label>
                      <Input
                        id="c-name"
                        required
                        value={contact.name}
                        onChange={(e) => setContact({ ...contact, name: e.target.value })}
                        placeholder={lang === 'he' ? 'השם המלא שלכם' : 'Your name'}
                        className="min-h-[48px] rounded-xl bg-white"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="c-phone">{lang === 'he' ? 'טלפון' : 'Phone'}</Label>
                      <Input
                        id="c-phone"
                        type="tel"
                        required
                        dir="ltr"
                        value={contact.phone}
                        onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                        placeholder="+972-50-000-0000"
                        className="min-h-[48px] rounded-xl bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="c-email">{lang === 'he' ? 'אימייל' : 'Email'}</Label>
                      <Input
                        id="c-email"
                        type="email"
                        required
                        dir="ltr"
                        value={contact.email}
                        onChange={(e) => setContact({ ...contact, email: e.target.value })}
                        placeholder="you@example.com"
                        className="min-h-[48px] rounded-xl bg-white"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="c-date">{lang === 'he' ? 'תאריך מועדף' : 'Preferred date'}</Label>
                      <Input
                        id="c-date"
                        type="date"
                        value={contact.date}
                        onChange={(e) => setContact({ ...contact, date: e.target.value })}
                        className="min-h-[48px] rounded-xl bg-white"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="c-plan">
                      {lang === 'he' ? 'מה אתם מתכננים?' : "What you're planning"}
                    </Label>
                    <Textarea
                      id="c-plan"
                      rows={4}
                      value={contact.plan}
                      onChange={(e) => setContact({ ...contact, plan: e.target.value })}
                      placeholder={
                        lang === 'he'
                          ? 'יום הולדת, בר מצווה, ערב צוות, יום יחידה...'
                          : 'Birthday party, bar mitzvah, corporate outing, IDF unit evening...'
                      }
                      className="rounded-xl bg-white"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="lodge-press min-h-[50px] rounded-full bg-lodge-amber-deep font-bold text-lodge-cream shadow-md hover:bg-lodge-amber"
                  >
                    <Send data-icon="inline-start" aria-hidden="true" />
                    {lang === 'he' ? 'שליחה אל GO.Land' : 'Send to GO.Land'}
                  </Button>
                </form>
              )}
            </Card>
          </div>
        </div>
      </section>

      <BrushDivider fill="#2b221c" />

      {/* FOOTER + NEWSLETTER & BIRTHDAY CLUB */}
      <footer
        id="newsletter"
        className="lodge-hearth-band scroll-mt-24 px-4 pb-28 pt-16 text-lodge-cream md:px-6 md:pb-24"
      >
        <div className="mx-auto max-w-7xl flex flex-col gap-12">
          {/* Newsletter & Birthday Club Sign-Up */}
          <div className="grid gap-8 rounded-[2rem] border border-lodge-amber/30 bg-black/25 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="flex flex-col gap-2 lg:col-span-5">
              <span className="font-script-locale text-2xl font-bold text-lodge-amber">
                {t(OPENING_BANNER.headline)}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-lodge-cream">
                {lang === 'he' ? 'רשימת הפתיחה ומועדון ימי ההולדת' : 'Join our opening list & Birthday Club'}
              </h2>
              <p className="text-sm text-lodge-cream/80 leading-relaxed">
                {t(OPENING_BANNER.subcopy)}
              </p>
            </div>

            <div className="lg:col-span-7">
              {newsSent ? (
                <div className="flex items-center gap-3 rounded-2xl border border-lodge-olive/50 bg-lodge-olive/25 p-5 text-lodge-cream">
                  <CheckCircle2 className="size-6 shrink-0 text-lodge-amber-soft" aria-hidden="true" />
                  <p className="text-sm font-semibold">
                    {lang === 'he'
                      ? `תודה! רשמנו אתכם עבור ${SITE_META.email}. ניפגש בקיץ 2028.`
                      : `You're on the list! Target inbox: ${SITE_META.email}. See you Summer, 2028.`}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleNewsSubmit} className="flex flex-col gap-3" noValidate>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <Input
                      required
                      aria-label={lang === 'he' ? 'שם' : 'Name'}
                      placeholder={lang === 'he' ? 'שם מלא' : 'Name'}
                      value={news.name}
                      onChange={(e) => setNews({ ...news, name: e.target.value })}
                      className="min-h-[48px] rounded-xl border-white/20 bg-white/10 text-white placeholder:text-white/55"
                    />
                    <Input
                      required
                      type="email"
                      dir="ltr"
                      aria-label={lang === 'he' ? 'אימייל' : 'Email'}
                      placeholder={lang === 'he' ? 'email@example.com' : 'Email'}
                      value={news.email}
                      onChange={(e) => setNews({ ...news, email: e.target.value })}
                      className="min-h-[48px] rounded-xl border-white/20 bg-white/10 text-white placeholder:text-white/55"
                    />
                    <Input
                      type="tel"
                      dir="ltr"
                      aria-label={lang === 'he' ? 'טלפון' : 'Phone'}
                      placeholder={lang === 'he' ? 'טלפון' : 'Phone'}
                      value={news.phone}
                      onChange={(e) => setNews({ ...news, phone: e.target.value })}
                      className="min-h-[48px] rounded-xl border-white/20 bg-white/10 text-white placeholder:text-white/55"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <label
                      htmlFor="footer-bday-club"
                      className="flex cursor-pointer items-center gap-2.5 text-sm text-lodge-cream/90"
                    >
                      <Checkbox
                        id="footer-bday-club"
                        checked={news.birthdayClub}
                        onCheckedChange={(checked) =>
                          setNews({ ...news, birthdayClub: Boolean(checked) })
                        }
                        className="border-lodge-amber/70 data-[state=checked]:bg-lodge-amber data-[state=checked]:text-lodge-basalt"
                      />
                      <span>{t(OPENING_BANNER.birthdayClubLabel)}</span>
                    </label>

                    {news.birthdayClub && (
                      <div className="w-full sm:w-52">
                        <Select
                          dir={dir}
                          value={news.birthMonth}
                          onValueChange={(val) => setNews({ ...news, birthMonth: val })}
                        >
                          <SelectTrigger className="min-h-[44px] rounded-xl border-white/25 bg-white/10 text-white">
                            <SelectValue placeholder={lang === 'he' ? 'חודש יום הולדת' : "Child's birthday month"} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              {BIRTHDAY_MONTHS.map((m) => (
                                <SelectItem key={m.value} value={m.value}>
                                  {t(m.label)}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </div>
                    )}

                    <Button
                      type="submit"
                      className="lodge-press min-h-[48px] rounded-full bg-lodge-amber px-6 font-bold text-lodge-basalt hover:bg-lodge-amber-soft"
                    >
                      {lang === 'he' ? 'הצטרפו עכשיו' : 'Join the list'}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Footer Links & Accessibility Notice */}
          <div className="grid gap-8 md:grid-cols-12">
            <div className="flex flex-col items-start gap-2 md:col-span-4">
              <BrandName className="self-start text-2xl text-lodge-cream" />
              <p className="font-script-locale text-lg text-lodge-amber-soft">
                {t(SITE_META.tagline)}
              </p>
              <p className="text-xs text-lodge-cream/70 mt-1">
                {renderWithBrand(t(SITE_META.address))}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 md:col-span-5">
              <div className="flex flex-col gap-2">
                <p className="text-xs font-bold text-lodge-amber-soft">
                  {lang === 'he' ? 'ניווט ראשי' : 'Explore'}
                </p>
                {NAV_ITEMS.slice(0, 5).map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.id);
                    }}
                    className="text-sm text-lodge-cream/80 hover:text-lodge-amber-soft"
                  >
                    {t(item.label)}
                  </a>
                ))}
              </div>
              <div className="flex flex-col gap-2">
                <p className="text-xs font-bold text-lodge-amber-soft">
                  {lang === 'he' ? 'מידע נוסף' : 'More'}
                </p>
                {FOOTER_NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.id);
                    }}
                    className="text-sm text-lodge-cream/80 hover:text-lodge-amber-soft"
                  >
                    {t(item.label)}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2.5 md:col-span-3">
              <button
                type="button"
                onClick={onOpenAccessibility}
                className="lodge-press inline-flex min-h-[44px] w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 text-xs font-bold text-lodge-cream hover:bg-white/15 cursor-pointer"
              >
                <Accessibility className="size-4 text-lodge-amber-soft" aria-hidden="true" />
                <span>{lang === 'he' ? 'הצהרת נגישות' : 'Accessibility Statement'}</span>
              </button>
              <p className="text-xs text-lodge-cream/70 break-words">
                {SITE_META.accessibilityCoordinatorPlaceholder}
              </p>
            </div>
          </div>

          <Separator className="bg-white/12" />

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-lodge-cream/65">
            <p>
              © 2026–2028 <BrandName className="text-lodge-cream/90" /> · {t(SITE_META.tagline)}
            </p>
            <p>{lang === 'he' ? 'התמונות מסומנות להמחשה עד לפתיחה' : 'Venue images are placeholders marked for final photography.'}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
