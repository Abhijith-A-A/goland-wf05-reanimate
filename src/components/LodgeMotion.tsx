import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CAPTURED_CURVES, CAPTURED_TIMINGS_MS } from '@/motion/capturedCurves';
import { cn } from '@/lib/utils';

/**
 * Handcrafted olive-leaf sprig ornament inspired by the GO.Land lodge brief.
 */
export function OliveSprig({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 88 26"
      fill="none"
      aria-hidden="true"
      className={cn('h-5 w-16 text-lodge-olive/80', className)}
    >
      <path
        d="M4 21C22 14 48 11 82 10"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M19 16C15 10 17 5 24 4C27 10 24 14 19 16Z"
        fill="currentColor"
        fillOpacity="0.82"
      />
      <path
        d="M35 13C34 7 39 3 45 4C46 10 41 13 35 13Z"
        fill="currentColor"
        fillOpacity="0.72"
      />
      <path
        d="M52 12C52 6 57 3 63 5C62 11 57 13 52 12Z"
        fill="currentColor"
        fillOpacity="0.85"
      />
      <path
        d="M30 16C34 21 40 22 45 19C41 15 35 14 30 16Z"
        fill="currentColor"
        fillOpacity="0.65"
      />
      <path
        d="M57 13C61 18 68 19 73 16C69 12 62 11 57 13Z"
        fill="currentColor"
        fillOpacity="0.75"
      />
      <circle cx="48" cy="17.5" r="2.1" fill="#3a2f28" />
    </svg>
  );
}

/**
 * Subtle organic brushstroke edge section divider echoing hand-painted lodge labels.
 */
export function BrushDivider({
  fill = '#2b221c',
  flip = false,
  className,
}: {
  fill?: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'w-full overflow-clip leading-none select-none pointer-events-none',
        flip && 'rotate-180',
        className
      )}
    >
      <svg
        viewBox="0 0 1440 34"
        preserveAspectRatio="none"
        className="block h-5 w-full md:h-7"
        style={{ fill }}
      >
        <path d="M0,18 C110,4 220,28 340,15 C470,2 590,26 730,12 C860,0 1010,27 1150,14 C1270,3 1370,22 1440,11 L1440,34 L0,34 Z" />
      </svg>
    </div>
  );
}

/**
 * Brand-safe inline wrapper keeping "GO.Land" strictly LTR Latin even inside Hebrew RTL.
 */
export function BrandName({ className }: { className?: string }) {
  return (
    <span dir="ltr" className={cn('brand-wordmark font-extrabold', className)}>
      GO.<span className="text-lodge-amber-deep [.lodge-hearth-band_&]:text-lodge-amber">Land</span>
    </span>
  );
}

/**
 * Clip-path photo curtain window using captured expoOut (520ms cubic-bezier(0.16, 1, 0.3, 1)).
 * GPU-composited clip-path + transform scale only.
 */
export function PhotoCurtain({
  src,
  alt,
  caption,
  badge,
  className,
  aspectClass = 'aspect-[16/10]',
  priority = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  badge?: string;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.figure
      data-motion-id="photo-curtain"
      initial={
        prefersReduced
          ? { opacity: 0 }
          : { opacity: 0.2, clipPath: 'inset(14% 0% 10% 0% round 24px)' }
      }
      whileInView={
        prefersReduced
          ? { opacity: 1 }
          : { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 24px)' }
      }
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: CAPTURED_TIMINGS_MS.photoCurtain / 1000,
        ease: CAPTURED_CURVES.expoOut,
      }}
      className={cn('lodge-frame group bg-lodge-hearth/10', aspectClass, className)}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        initial={prefersReduced ? undefined : { scale: 1.07 }}
        whileInView={prefersReduced ? undefined : { scale: 1 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{
          duration: (CAPTURED_TIMINGS_MS.photoCurtain + 360) / 1000,
          ease: CAPTURED_CURVES.expoOut,
        }}
        className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
      {badge && (
        <span className="absolute start-3 top-3 z-10 rounded-full bg-lodge-hearth/80 px-3 py-1 text-xs font-medium text-lodge-cream backdrop-blur-sm border border-lodge-cream/20">
          {badge}
        </span>
      )}
      {caption && (
        <figcaption className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-lodge-basalt/85 via-lodge-basalt/45 to-transparent px-4 pb-3 pt-10 text-xs sm:text-sm font-medium text-lodge-cream/95">
          {caption}
        </figcaption>
      )}
    </motion.figure>
  );
}

/**
 * Staggered lodge block using captured motion-primitives WAAPI timing (300ms / 100ms gap).
 */
export function CapturedStaggerItem({
  index = 0,
  gapMs = CAPTURED_TIMINGS_MS.cardStaggerGap,
  children,
  className,
  motionId,
}: {
  index?: number;
  gapMs?: number;
  children: React.ReactNode;
  className?: string;
  motionId?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      data-motion-id={motionId}
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
      whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: CAPTURED_TIMINGS_MS.cardStaggerDuration / 1000,
        delay: (index * gapMs) / 1000,
        ease: CAPTURED_CURVES.crispEaseOut,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Renders text safely keeping "GO.Land" wrapped as LTR Latin inside Hebrew RTL text.
 */
export function renderWithBrand(text: string): React.ReactNode {
  const parts = text.split(/(GO\.Land)/g);
  return parts.map((part, i) =>
    part === 'GO.Land' ? (
      <span key={i} dir="ltr" className="brand-wordmark font-bold">
        GO.Land
      </span>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
}
