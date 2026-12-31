import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { CalendarHeart, CheckCircle2, Mail, Send } from 'lucide-react';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useLanguage } from '@/lib/i18n';
import {
  ACCESSIBILITY_DATA,
  BIRTHDAY_MONTHS,
  OPENING_BANNER,
  SITE_META,
} from '@/data/siteConfig';
import { BrandName, renderWithBrand } from '@/components/LodgeMotion';

interface PartyDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  preset?: 'birthday' | 'barmitzvah' | 'event';
}

export function PartyDateDrawer({ open, onOpenChange, preset = 'birthday' }: PartyDrawerProps) {
  const { lang, dir, t } = useLanguage();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    partyType: preset,
    date: '',
    children: '20',
  });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setForm((prev) => ({ ...prev, partyType: preset }));
    if (open) setSent(false);
  }, [preset, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error(
        lang === 'he' ? 'נא למלא שם ומספר טלפון.' : 'Please enter your name and phone number.'
      );
      return;
    }
    setSent(true);
    toast.success(
      lang === 'he'
        ? `פניית התאריך הוכנה עבור ${SITE_META.email}`
        : `Date check prepared for ${SITE_META.email}`
    );
  };

  const mailto = `mailto:${SITE_META.email}?subject=${encodeURIComponent(
    `GO.Land Check a Date: ${form.partyType}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nPhone: ${form.phone}\nType: ${form.partyType}\nDate: ${form.date}\nChildren/Guests: ${form.children}`
  )}`;

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent
        data-motion-id="party-drawer"
        className="mx-auto max-w-xl rounded-t-3xl border-t border-lodge-timber/25 bg-lodge-cream px-6 pb-8 pt-2 text-lodge-basalt"
      >
        <DrawerHeader className="px-0 text-start">
          <DrawerTitle className="font-display text-2xl font-extrabold text-lodge-basalt">
            {lang === 'he' ? 'בדקו תאריך ב-' : 'Check a Date at '}
            <BrandName />
          </DrawerTitle>
          <DrawerDescription className="text-sm text-lodge-muted">
            {t(SITE_META.wixBookingsNote)}
          </DrawerDescription>
        </DrawerHeader>

        {sent ? (
          <div className="flex flex-col items-center gap-4 py-6 text-center">
            <CheckCircle2 className="size-12 text-lodge-olive" aria-hidden="true" />
            <p className="font-display text-xl font-bold">
              {lang === 'he' ? 'הבקשה מוכנה!' : 'Request ready!'}
            </p>
            <p className="text-sm text-lodge-muted">
              {lang === 'he'
                ? `כל הטפסים נשלחים אל ${SITE_META.email}.`
                : `All inquiries send to ${SITE_META.email}.`}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={mailto}
                className="lodge-press inline-flex min-h-[48px] items-center gap-2 rounded-full bg-lodge-olive px-5 text-sm font-bold text-lodge-cream"
              >
                <Mail className="size-4" aria-hidden="true" />
                <span>{lang === 'he' ? 'פתיחה במייל' : 'Send via Email'}</span>
              </a>
              <Button
                variant="outline"
                onClick={() => onOpenChange(false)}
                className="min-h-[48px] rounded-full"
              >
                {lang === 'he' ? 'סגירה' : 'Close'}
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 pt-2" noValidate>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="pd-name">{lang === 'he' ? 'שם' : 'Name'}</Label>
                <Input
                  id="pd-name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="min-h-[48px] rounded-xl bg-white"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="pd-phone">{lang === 'he' ? 'טלפון' : 'Phone'}</Label>
                <Input
                  id="pd-phone"
                  type="tel"
                  required
                  dir="ltr"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+972-50-000-0000"
                  className="min-h-[48px] rounded-xl bg-white"
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="flex flex-col gap-1.5 sm:col-span-1">
                <Label>{lang === 'he' ? 'סוג מסיבה' : 'Type of party'}</Label>
                <Select
                  dir={dir}
                  value={form.partyType}
                  onValueChange={(val: 'birthday' | 'barmitzvah' | 'event') =>
                    setForm({ ...form, partyType: val })
                  }
                >
                  <SelectTrigger className="min-h-[48px] rounded-xl bg-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="birthday">
                        {lang === 'he' ? 'יום הולדת' : 'Birthday Party'}
                      </SelectItem>
                      <SelectItem value="barmitzvah">
                        {lang === 'he' ? 'בר/בת מצווה' : 'Bar Mitzvah'}
                      </SelectItem>
                      <SelectItem value="event">
                        {lang === 'he' ? 'אירוע / קבוצה' : 'Group / Event'}
                      </SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="pd-date">{lang === 'he' ? 'תאריך' : 'Date'}</Label>
                <Input
                  id="pd-date"
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="min-h-[48px] rounded-xl bg-white"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="pd-count">
                  {lang === 'he' ? 'מספר ילדים/אורחים' : 'Number of children'}
                </Label>
                <Input
                  id="pd-count"
                  type="number"
                  min={1}
                  max={200}
                  value={form.children}
                  onChange={(e) => setForm({ ...form, children: e.target.value })}
                  className="min-h-[48px] rounded-xl bg-white"
                />
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              className="lodge-press min-h-[50px] rounded-full bg-lodge-amber-deep font-bold text-lodge-cream hover:bg-lodge-amber"
            >
              <Send data-icon="inline-start" aria-hidden="true" />
              {lang === 'he' ? 'בדיקת זמינות' : 'Check a Date'}
            </Button>
          </form>
        )}
      </DrawerContent>
    </Drawer>
  );
}

export function NewsletterDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { lang, dir, t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [bday, setBday] = useState(true);
  const [month, setMonth] = useState('');
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      toast.error(lang === 'he' ? 'נא למלא שם ואימייל.' : 'Please enter your name and email.');
      return;
    }
    setDone(true);
    toast.success(
      lang === 'he' ? 'נרשמתם לעדכוני קיץ 2028!' : 'Added to the Opening Summer, 2028 list!'
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-3xl border-lodge-timber/25 bg-lodge-cream text-lodge-basalt sm:max-w-md">
        <DialogHeader className="text-start">
          <DialogTitle className="flex items-center gap-2 font-display text-2xl font-extrabold">
            <CalendarHeart className="size-5 text-lodge-amber-deep" aria-hidden="true" />
            <span>{t(OPENING_BANNER.headline)}</span>
          </DialogTitle>
          <DialogDescription className="text-sm text-lodge-muted">
            {t(OPENING_BANNER.subcopy)}
          </DialogDescription>
        </DialogHeader>

        {done ? (
          <div className="flex flex-col items-center gap-3 py-5 text-center">
            <CheckCircle2 className="size-10 text-lodge-olive" aria-hidden="true" />
            <p className="font-bold">
              {lang === 'he' ? 'תודה שהצטרפתם לרשימה!' : 'Thanks for joining the list!'}
            </p>
            <Button onClick={() => onOpenChange(false)} className="rounded-full bg-lodge-olive text-lodge-cream">
              {lang === 'he' ? 'סגירה' : 'Close'}
            </Button>
          </div>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-3.5" noValidate>
            <Input
              required
              placeholder={lang === 'he' ? 'שם מלא' : 'Name'}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="min-h-[48px] rounded-xl bg-white"
            />
            <Input
              required
              type="email"
              dir="ltr"
              placeholder={lang === 'he' ? 'email@example.com' : 'Email'}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="min-h-[48px] rounded-xl bg-white"
            />
            <Input
              type="tel"
              dir="ltr"
              placeholder={lang === 'he' ? 'טלפון' : 'Phone'}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="min-h-[48px] rounded-xl bg-white"
            />
            <label htmlFor="dlg-bday" className="flex cursor-pointer items-center gap-2.5 text-sm font-medium">
              <Checkbox
                id="dlg-bday"
                checked={bday}
                onCheckedChange={(checked) => setBday(Boolean(checked))}
              />
              <span>{t(OPENING_BANNER.birthdayClubLabel)}</span>
            </label>
            {bday && (
              <Select dir={dir} value={month} onValueChange={setMonth}>
                <SelectTrigger className="min-h-[48px] rounded-xl bg-white">
                  <SelectValue placeholder={lang === 'he' ? 'חודש יום ההולדת של הילד/ה' : "Child's birthday month"} />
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
            )}
            <Button
              type="submit"
              size="lg"
              className="lodge-press min-h-[48px] rounded-full bg-lodge-olive font-bold text-lodge-cream hover:bg-lodge-olive/90"
            >
              {lang === 'he' ? 'הרשמה לעדכונים' : 'Join our list'}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

export function AccessibilityDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { lang, t } = useLanguage();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        id="accessibility"
        className="rounded-3xl border-lodge-timber/25 bg-lodge-cream text-lodge-basalt sm:max-w-lg"
      >
        <DialogHeader className="text-start">
          <DialogTitle className="font-display text-2xl font-extrabold">
            {t(ACCESSIBILITY_DATA.headline)}
          </DialogTitle>
          <DialogDescription className="text-sm text-lodge-muted leading-relaxed">
            {renderWithBrand(t(ACCESSIBILITY_DATA.body))}
          </DialogDescription>
        </DialogHeader>
        <div className="rounded-2xl border border-lodge-amber/40 bg-lodge-amber-soft/50 p-4">
          <p className="text-xs font-bold text-lodge-olive">
            {t(ACCESSIBILITY_DATA.coordinatorLabel)}
          </p>
          <p dir="ltr" className="mt-1 font-mono text-sm font-bold text-lodge-basalt">
            {ACCESSIBILITY_DATA.coordinatorValue}
          </p>
        </div>
        <Button
          onClick={() => onOpenChange(false)}
          className="lodge-press min-h-[44px] rounded-full bg-lodge-hearth text-lodge-cream"
        >
          {lang === 'he' ? 'סגירה' : 'Close'}
        </Button>
      </DialogContent>
    </Dialog>
  );
}
