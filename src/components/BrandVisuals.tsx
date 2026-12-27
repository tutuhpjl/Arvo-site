import React, { memo, useEffect, useId, useRef, useState } from 'react';
import { computeDocumentScrollProgress } from '../utils/arvoLogic';

interface ArvoLogoProps {
  className?: string;
  variant?: 'header' | 'giant';
}

/**
 * Faithful vector rendering of the official ARVO logo (chevron A, geometric R & V,
 * and O with the rising stem and twin leaves).
 */
export const ArvoLogo = memo(function ArvoLogo({
  className = 'h-7 w-auto',
  variant = 'header',
}: ArvoLogoProps) {
  const uid = useId().replace(/:/g, '');
  const fillId = `arvo-fill-${uid}`;
  const strokeId = `arvo-stroke-${uid}`;

  if (variant === 'giant') {
    return (
      <svg
        viewBox="0 0 640 168"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="168" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="48%" stopColor="#A1A1AA" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#27272A" stopOpacity="0.18" />
          </linearGradient>
          <linearGradient id={strokeId} x1="0" y1="0" x2="640" y2="168" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#A1A1AA" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.45" />
          </linearGradient>
        </defs>

        <path
          d="M20 152L84 18L148 152H121L84 72L47 152H20Z"
          fill={`url(#${fillId})`}
          stroke={`url(#${strokeId})`}
          strokeWidth="1.5"
        />
        <path
          d="M178 152V18H238C268 18 288 35 288 61C288 83 274 98 252 103C264 111 273 125 284 139C289 145 294 148 302 150V152H275C264 152 257 146 248 134L227 106H204V152H178ZM204 84H236C252 84 262 75 262 61C262 47 252 40 236 40H204V84Z"
          fill={`url(#${fillId})`}
          stroke={`url(#${strokeId})`}
          strokeWidth="1.5"
        />
        <path
          d="M312 18H340L382 114L424 18H452L393 152H371L312 18Z"
          fill={`url(#${fillId})`}
          stroke={`url(#${strokeId})`}
          strokeWidth="1.5"
        />
        <path
          d="M540 16C581 16 614 46 614 85C614 124 581 154 540 154C515 154 493 142 480 124L497 110C507 123 522 131 540 131C567 131 588 111 588 85C588 59 567 39 540 39C513 39 492 59 492 85C492 94 494 102 498 109L480 124C471 113 466 99 466 85C466 46 499 16 540 16Z"
          fill={`url(#${fillId})`}
          stroke={`url(#${strokeId})`}
          strokeWidth="1.5"
        />
        <path
          d="M446 150C468 150 482 138 498 116L524 85C529 79 536 79 541 85L546 90C550 94 556 93 559 88L566 76"
          stroke={`url(#${fillId})`}
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M565 77C566 60 578 51 593 50C592 66 582 77 565 77Z" fill={`url(#${fillId})`} />
        <path d="M563 75C551 70 546 61 547 50C558 51 566 60 563 75Z" fill={`url(#${fillId})`} />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 214 54"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="ARVO"
    >
      <defs>
        <linearGradient id={fillId} x1="0" y1="0" x2="214" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#E4E4E7" />
          <stop offset="100%" stopColor="#A1A1AA" />
        </linearGradient>
      </defs>

      <path d="M4 48L25.5 6H26.5L48 48H39L26 22L13 48H4Z" fill={`url(#${fillId})`} />
      <path
        d="M57 48V6H77C87 6 93.5 11.5 93.5 20C93.5 27 89 31.8 82 33.4C86 36 89 40.5 92.5 44.5C94 46.2 95.5 47 98 47.4V48H89C85.5 48 83.2 46 80.5 42.3L73.5 34H65.5V48H57ZM65.5 27H76.2C81.5 27 84.8 24.3 84.8 20C84.8 15.6 81.5 13 76.2 13H65.5V27Z"
        fill={`url(#${fillId})`}
      />
      <path d="M101 6H110.2L123.8 36.8L137.4 6H146.6L127.4 48H120.2L101 6Z" fill={`url(#${fillId})`} />
      <path
        d="M176.5 5.5C190 5.5 200.8 15.2 200.8 27.6C200.8 40 190 49.7 176.5 49.7C168.4 49.7 161.2 46 156.8 40.3L162.4 35.7C165.7 39.8 170.7 42.4 176.5 42.4C185.3 42.4 192.2 35.9 192.2 27.6C192.2 19.3 185.3 12.8 176.5 12.8C167.7 12.8 160.8 19.3 160.8 27.6C160.8 30.5 161.6 33.1 163 35.3L157 40.1C154 36.6 152.2 32.3 152.2 27.6C152.2 15.2 163 5.5 176.5 5.5Z"
        fill={`url(#${fillId})`}
      />
      <path
        d="M145.5 48.2C152.5 48.2 157.5 44.3 162.8 37.3L171.3 27.2C173 25.3 175.3 25.3 177 27.2L178.6 28.9C179.9 30.2 181.8 29.8 182.8 28.2L185 24.4"
        stroke={`url(#${fillId})`}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M184.6 24.8C185 19.3 189 16.3 194 16C193.6 21.2 190.2 24.8 184.6 24.8Z" fill={`url(#${fillId})`} />
      <path d="M184 24.1C180.1 22.5 178.4 19.6 178.8 16C182.4 16.3 185 19.3 184 24.1Z" fill={`url(#${fillId})`} />
    </svg>
  );
});

/**
 * 4-pointed metallic chrome SVG star matching the sculpted bevel chrome reference.
 */
export const ChromeStar = memo(function ChromeStar({
  className = 'w-20 h-20',
}: {
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const outerGrad = `star-outer-${uid}`;
  const innerGrad = `star-inner-${uid}`;
  const rimGrad = `star-rim-${uid}`;

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={outerGrad} x1="18" y1="12" x2="104" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="28%" stopColor="#D4D4D8" />
          <stop offset="56%" stopColor="#52525B" />
          <stop offset="82%" stopColor="#E4E4E7" />
          <stop offset="100%" stopColor="#71717A" />
        </linearGradient>
        <radialGradient id={innerGrad} cx="50%" cy="46%" r="55%">
          <stop offset="0%" stopColor="#09090B" />
          <stop offset="68%" stopColor="#18181B" />
          <stop offset="100%" stopColor="#3F3F46" />
        </radialGradient>
        <linearGradient id={rimGrad} x1="60" y1="4" x2="60" y2="116" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#A1A1AA" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.85" />
        </linearGradient>
      </defs>
      <path
        d="M60 4C62.5 39 81 57.5 116 60C81 62.5 62.5 81 60 116C57.5 81 39 62.5 4 60C39 57.5 57.5 39 60 4Z"
        fill={`url(#${outerGrad})`}
      />
      <path
        d="M60 14C62.2 42.5 77.5 57.8 106 60C77.5 62.2 62.2 77.5 60 106C57.8 77.5 42.5 62.2 14 60C42.5 57.8 57.8 42.5 60 14Z"
        fill={`url(#${innerGrad})`}
        stroke={`url(#${rimGrad})`}
        strokeWidth="1.2"
      />
      <path
        d="M60 6L61.2 58.8L114 60L61.2 61.2L60 114L58.8 61.2L6 60L58.8 58.8L60 6Z"
        fill="#FFFFFF"
        fillOpacity="0.24"
      />
    </svg>
  );
});

/**
 * WhatsApp icon — the ONLY green accent in the entire chrome/obsidian design.
 */
export const WhatsAppIcon = memo(function WhatsAppIcon({
  className = 'w-5 h-5 shrink-0',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.31 20.62C8.76 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 20.16C10.57 20.16 9.12 19.76 7.85 19.01L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.3C4.24 14.99 3.8 13.47 3.8 11.91C3.8 7.37 7.5 3.67 12.05 3.67C14.25 3.67 16.32 4.53 17.87 6.09C19.42 7.64 20.28 9.71 20.28 11.92C20.28 16.46 16.58 20.16 12.05 20.16ZM16.57 13.99C16.32 13.87 15.11 13.27 14.88 13.19C14.65 13.11 14.49 13.07 14.32 13.32C14.16 13.57 13.68 14.13 13.54 14.29C13.39 14.46 13.25 14.48 13 14.35C12.75 14.23 11.96 13.97 11.01 13.12C10.27 12.46 9.78 11.65 9.63 11.4C9.49 11.15 9.62 11.02 9.74 10.9C9.85 10.79 9.99 10.61 10.11 10.46C10.24 10.32 10.28 10.21 10.36 10.05C10.45 9.88 10.4 9.74 10.34 9.61C10.28 9.49 9.78 8.27 9.57 7.77C9.37 7.29 9.16 7.35 9.01 7.34C8.87 7.34 8.7 7.33 8.54 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.64 7.89 7 8.49 7 9.71C7 10.93 7.89 12.11 8.01 12.27C8.14 12.44 9.77 14.95 12.26 16.03C12.85 16.29 13.32 16.44 13.68 16.56C14.28 16.75 14.82 16.72 15.25 16.66C15.73 16.59 16.72 16.06 16.93 15.48C17.13 14.9 17.13 14.4 17.07 14.3C17.01 14.19 16.82 14.12 16.57 13.99Z"
        fill="#25D366"
      />
    </svg>
  );
});

/**
 * Metallic pill eyebrow with icon above section titles.
 */
export const SectionEyebrow = memo(function SectionEyebrow({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#121214]/90 px-3.5 py-1.5 text-xs font-medium text-[#D4D4D8] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
      <span className="flex items-center justify-center text-white/80" aria-hidden="true">
        {icon}
      </span>
      <span>{label}</span>
    </div>
  );
});

/**
 * Silver metallic scroll progress bar pinned to the top edge of the viewport.
 * Updates transform directly via DOM ref inside rAF — zero React re-renders on scroll.
 */
export const ScrollProgressBar = memo(function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const bar = barRef.current;
      if (!bar) return;
      const next = computeDocumentScrollProgress(
        window.scrollY,
        document.documentElement.scrollHeight,
        window.innerHeight,
      );
      bar.style.transform = `scaleX(${next.toFixed(4)})`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      data-testid="scroll-progress-bar"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-white/[0.04]"
    >
      <div
        ref={barRef}
        className="h-full origin-left bg-gradient-to-r from-[#71717A] via-white to-[#D4D4D8] shadow-[0_0_12px_rgba(255,255,255,0.65)]"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
});

/**
 * Enters titles and blocks smoothly when scrolled into view.
 * Uses GPU-only opacity + transform on mobile (avoiding expensive filter blur repaints),
 * blur-to-focus on desktop, and clears will-change once revealed.
 */
export function BlurFocusReveal({
  children,
  className = '',
  delayMs = 0,
  immediate = false,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setVisible(true);
      return;
    }

    if (immediate) {
      const id = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(id);
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -20px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate]);

  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        visible
          ? 'opacity-100 translate-y-0 blur-0'
          : 'opacity-0 translate-y-4 md:blur-[6px]'
      } ${className}`}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}

/**
 * Bento card with cursor-following radial chrome spotlight + subtle 3D tilt on desktop.
 * Driven purely via DOM refs & rAF — zero React re-renders on pointer move, and no-op on mobile touch.
 */
export function TiltSpotlightCard({
  children,
  className = '',
  elevated = false,
}: {
  children: React.ReactNode;
  className?: string;
  elevated?: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);
  const rectRef = useRef<DOMRect | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = cardRef.current;
    if (el) rectRef.current = el.getBoundingClientRect();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = cardRef.current;
    const spotEl = spotRef.current;
    if (!el || !spotEl) return;

    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      const rect = rectRef.current ?? el.getBoundingClientRect();
      rectRef.current = rect;
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      spotEl.style.opacity = '1';
      spotEl.style.background = `radial-gradient(360px circle at ${x.toFixed(0)}px ${y.toFixed(
        0,
      )}px, rgba(255,255,255,0.09), transparent 65%)`;

      if (
        window.innerWidth >= 1024 &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        const nx = x / rect.width - 0.5;
        const ny = y / rect.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${(-ny * 6.5).toFixed(
          2,
        )}deg) rotateY(${(nx * 6.5).toFixed(2)}deg)`;
      }
    });
  };

  const handlePointerLeave = () => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    rectRef.current = null;
    if (spotRef.current) spotRef.current.style.opacity = '0';
    if (cardRef.current) cardRef.current.style.transform = '';
  };

  return (
    <div
      ref={cardRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`group relative overflow-hidden rounded-[20px] transition-[transform,border-color] duration-200 ease-out ${
        elevated ? 'bento-surface-elevated' : 'bento-surface'
      } hover:border-white/[0.18] ${className}`}
    >
      {/* Top specular metallic hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-75"
      />
      {/* Cursor spotlight */}
      <div
        ref={spotRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
