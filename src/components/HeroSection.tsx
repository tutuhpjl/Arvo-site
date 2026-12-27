import { memo, useEffect, useRef } from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/arvoLogic';
import {
  BlurFocusReveal,
  ChromeStar,
  SectionEyebrow,
  WhatsAppIcon,
} from './BrandVisuals';
import { ParticleField } from './ParticleField';

const HERO_WHATSAPP_HREF = buildWhatsAppUrl(SITE_CONFIG.brand.defaultWhatsappMessage);

export const HeroSection = memo(function HeroSection() {
  const starStageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let lastApplied = -1;

    const updateParallax = () => {
      rafId = 0;
      const el = starStageRef.current;
      if (!el) return;
      const scrollY = window.scrollY;
      const factor = window.innerWidth < 768 ? 0.08 : 0.16;
      const nextY = scrollY > 900 ? 90 : Math.min(scrollY * factor, 90);
      if (Math.abs(nextY - lastApplied) < 0.25) return;
      lastApplied = nextY;
      el.style.transform = `translate3d(0, ${-nextY}px, 0)`;
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateParallax);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section
      id="topo"
      className="relative flex min-h-0 items-center overflow-hidden pb-12 pt-24 sm:pb-20 sm:pt-32 lg:min-h-[90vh] lg:pb-24 lg:pt-36"
    >
      {/* Interactive cursor/touch reactive silver particles */}
      <ParticleField />

      {/* Soft silver radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[460px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.1)_0%,rgba(255,255,255,0.02)_46%,transparent_72%)] blur-xl sm:blur-2xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative grid items-center gap-7 sm:gap-12 lg:grid-cols-12">
          {/* Left editorial headline */}
          <div className="relative z-10 lg:col-span-7">
            <BlurFocusReveal immediate>
              <SectionEyebrow
                icon={<Sparkles className="h-3.5 w-3.5" />}
                label={SITE_CONFIG.hero.eyebrow}
              />
            </BlurFocusReveal>

            <BlurFocusReveal immediate delayMs={90}>
              <h1 className="mt-4 text-[34px] font-semibold leading-[1.03] tracking-[-0.04em] text-chrome sm:mt-6 sm:text-[50px] md:text-[64px] lg:text-[72px]">
                {SITE_CONFIG.hero.title}
              </h1>
            </BlurFocusReveal>

            <BlurFocusReveal immediate delayMs={180}>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:mt-6 sm:text-xl">
                {SITE_CONFIG.hero.subtitle}
              </p>
            </BlurFocusReveal>

            <BlurFocusReveal immediate delayMs={260}>
              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-9 sm:flex sm:flex-row sm:items-center sm:gap-3">
                <a
                  href={HERO_WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-4 py-3 text-xs font-semibold text-[#050505] shadow-[0_14px_38px_-10px_rgba(255,255,255,0.34)] transition-[background-color,transform] duration-150 hover:bg-[#E4E4E7] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:min-h-[52px] sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-base"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>{SITE_CONFIG.hero.primaryCta}</span>
                </a>

                <a
                  href="#virada"
                  className="inline-flex min-h-[48px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/12 bg-[#111113]/90 px-4 py-3 text-xs font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-[background-color,border-color,transform] duration-150 hover:border-white/25 hover:bg-[#19191D] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:min-h-[52px] sm:gap-2 sm:px-7 sm:py-3.5 sm:text-base"
                >
                  <span>{SITE_CONFIG.hero.secondaryCta}</span>
                  <ArrowDown className="h-3.5 w-3.5 text-[#A1A1AA] sm:h-4 sm:w-4" aria-hidden="true" />
                </a>
              </div>
            </BlurFocusReveal>
          </div>

          {/* Right visual: translucent atmospheric backdrop behind hero text on mobile/tablet, 3D chrome stage on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 top-1/2 z-0 h-[270px] w-[270px] -translate-y-1/2 opacity-[0.26] [mask-image:radial-gradient(circle_at_center,black_45%,transparent_90%)] sm:-right-6 sm:h-[360px] sm:w-[360px] sm:opacity-[0.3] lg:pointer-events-auto lg:static lg:right-auto lg:top-auto lg:z-auto lg:col-span-5 lg:mx-auto lg:h-[380px] lg:w-full lg:max-w-none lg:translate-y-0 lg:opacity-100 lg:[mask-image:none]"
          >
            <div
              ref={starStageRef}
              className="arvo-star-stage relative flex h-full w-full items-center justify-center"
            >
              {/* Subtle orbital chrome rings */}
              <div className="pointer-events-none absolute h-60 w-60 rounded-full border border-white/[0.08] sm:h-72 sm:w-72 lg:border-white/[0.06]" />
              <div className="pointer-events-none absolute h-40 w-40 rounded-full border border-white/[0.11] sm:h-48 sm:w-48 lg:border-white/[0.09]" />

              {/* Large primary 3D rotating chrome star */}
              <ChromeStar className="animate-star-3d relative z-20 h-44 w-44 sm:h-48 sm:w-48 sm:drop-shadow-[0_20px_50px_rgba(255,255,255,0.12)] lg:h-56 lg:w-56" />

              {/* Secondary orbital 3D star */}
              <ChromeStar className="animate-star-3d-reverse absolute left-3 top-2 z-10 h-16 w-16 opacity-90 sm:left-4 sm:top-4 sm:h-24 sm:w-24" />

              {/* Accent small star */}
              <ChromeStar className="animate-star-3d absolute bottom-3 right-5 z-20 h-10 w-10 opacity-80 sm:bottom-6 sm:right-8 sm:h-14 sm:w-14" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
