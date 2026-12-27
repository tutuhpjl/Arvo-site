import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, CreditCard } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { buildWhatsAppUrl, clampCarouselIndex } from '../utils/arvoLogic';
import {
  BlurFocusReveal,
  SectionEyebrow,
  TiltSpotlightCard,
  WhatsAppIcon,
} from './BrandVisuals';

const PLAN_ITEMS_WITH_HREF = SITE_CONFIG.plans.items.map((plan) => ({
  ...plan,
  href: buildWhatsAppUrl(plan.whatsappMessage),
}));

export const PlansSection = memo(function PlansSection() {
  const { eyebrow, title } = SITE_CONFIG.plans;
  const [mobileIndex, setMobileIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const scrollRafRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (scrollRafRef.current) window.cancelAnimationFrame(scrollRafRef.current);
    };
  }, []);

  const scrollToPlan = useCallback((nextIdx: number) => {
    const clamped = clampCarouselIndex(nextIdx, PLAN_ITEMS_WITH_HREF.length);
    setMobileIndex((prev) => (prev === clamped ? prev : clamped));
    const container = carouselRef.current;
    if (!container) return;
    const child = container.children[clamped] as HTMLElement | undefined;
    if (child) container.scrollTo({ left: child.offsetLeft - 16, behavior: 'smooth' });
  }, []);

  const handleScroll = useCallback(() => {
    if (scrollRafRef.current) return;
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = 0;
      const container = carouselRef.current;
      if (!container) return;
      const width = container.clientWidth * 0.85;
      if (width <= 0) return;
      const next = clampCarouselIndex(
        Math.round(container.scrollLeft / width),
        PLAN_ITEMS_WITH_HREF.length,
      );
      setMobileIndex((prev) => (prev === next ? prev : next));
    });
  }, []);

  return (
    <section
      id="planos"
      className="relative scroll-mt-20 border-t border-white/[0.06] py-14 sm:scroll-mt-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <BlurFocusReveal>
              <SectionEyebrow icon={<CreditCard className="h-3.5 w-3.5" />} label={eyebrow} />
            </BlurFocusReveal>
            <BlurFocusReveal delayMs={80}>
              <h2 className="mt-4 text-[30px] font-semibold leading-[1.08] tracking-[-0.035em] text-chrome sm:mt-5 sm:text-[48px] lg:text-[56px]">
                {title}
              </h2>
            </BlurFocusReveal>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => scrollToPlan(mobileIndex - 1)}
              disabled={mobileIndex === 0}
              aria-label="Plano anterior"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#121214] text-white disabled:opacity-35 sm:h-12 sm:w-12"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToPlan(mobileIndex + 1)}
              disabled={mobileIndex === PLAN_ITEMS_WITH_HREF.length - 1}
              aria-label="Próximo plano"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#121214] text-white disabled:opacity-35 sm:h-12 sm:w-12"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 3 Minimalist Plans — Featured "Fluxo" has rotating luminous chrome border */}
        <div
          ref={carouselRef}
          onScroll={handleScroll}
          className="no-scrollbar -mx-4 mt-6 flex snap-x snap-mandatory items-stretch gap-3.5 overflow-x-auto px-4 pb-2 sm:mt-10 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {PLAN_ITEMS_WITH_HREF.map((plan) => {
            if (plan.highlighted) {
              return (
                <div
                  key={plan.id}
                  className="w-[86vw] max-w-[360px] shrink-0 snap-center lg:w-auto lg:max-w-none"
                >
                  {/* Luminous animated chrome border wrapper */}
                  <div className="relative h-full overflow-hidden rounded-[22px] p-[2px] shadow-[0_16px_44px_-16px_rgba(255,255,255,0.24)] sm:shadow-[0_24px_70px_-20px_rgba(255,255,255,0.28)]">
                    <div
                      aria-hidden="true"
                      className="animate-luminous-border pointer-events-none absolute -inset-[100%] bg-[conic-gradient(from_0deg,rgba(255,255,255,0.12)_0deg,#ffffff_70deg,rgba(255,255,255,0.12)_140deg,rgba(255,255,255,0.08)_260deg,#e4e4e7_320deg,rgba(255,255,255,0.12)_360deg)]"
                    />

                    <div className="relative z-10 flex h-full flex-col justify-between rounded-[20px] bg-gradient-to-b from-white via-[#F4F4F5] to-[#E4E4E7] p-6 text-[#050505] sm:p-8">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-2xl font-bold tracking-tight">{plan.name}</h3>
                          <span className="text-xs font-semibold text-[#52525B]">Destaque</span>
                        </div>

                        <div className="mt-5 border-y border-black/10 py-4">
                          <p className="text-3xl font-bold tracking-tight tabular-nums sm:text-4xl">
                            {plan.priceLabel}
                          </p>
                          <p className="mt-2 text-sm leading-relaxed text-[#3F3F46]">
                            {plan.subtitle}
                          </p>
                        </div>

                        <ul className="mt-6 space-y-3">
                          {plan.keywords.map((kw) => (
                            <li
                              key={kw}
                              className="flex items-center gap-2.5 text-base font-medium text-[#18181B]"
                            >
                              <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                              <span>{kw}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <a
                        href={plan.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-8 inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#050505] px-5 py-3.5 text-sm font-semibold text-white transition-[background-color,transform] hover:bg-[#18181B] active:scale-[0.98]"
                      >
                        <WhatsAppIcon className="h-4 w-4 shrink-0" />
                        <span>{plan.ctaLabel}</span>
                      </a>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={plan.id}
                className="w-[86vw] max-w-[360px] shrink-0 snap-center lg:w-auto lg:max-w-none"
              >
                <TiltSpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-8">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <h3 className="text-2xl font-semibold tracking-tight text-white">
                        {plan.name}
                      </h3>

                      <div className="mt-5 border-y border-white/[0.08] py-4">
                        <p className="text-3xl font-semibold tracking-tight tabular-nums text-white sm:text-4xl">
                          {plan.priceLabel}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                          {plan.subtitle}
                        </p>
                      </div>

                      <ul className="mt-6 space-y-3">
                        {plan.keywords.map((kw) => (
                          <li
                            key={kw}
                            className="flex items-center gap-2.5 text-base font-medium text-[#D4D4D8]"
                          >
                            <Check className="h-4 w-4 shrink-0 text-white" aria-hidden="true" />
                            <span>{kw}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={plan.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-8 inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-white/15 bg-[#161618] px-5 py-3.5 text-sm font-semibold text-white transition-[background-color,border-color,transform] hover:border-white/30 hover:bg-[#1E1E22] active:scale-[0.98]"
                    >
                      <WhatsAppIcon className="h-4 w-4 shrink-0" />
                      <span>{plan.ctaLabel}</span>
                    </a>
                  </div>
                </TiltSpotlightCard>
              </div>
            );
          })}
        </div>

        {/* Mobile Indicators */}
        <div
          className="mt-5 flex items-center justify-center gap-2 lg:hidden"
          role="tablist"
          aria-label="Selecionar plano"
        >
          {PLAN_ITEMS_WITH_HREF.map((plan, idx) => (
            <button
              key={plan.id}
              type="button"
              role="tab"
              aria-selected={mobileIndex === idx}
              aria-label={`Ver plano ${plan.name}`}
              onClick={() => scrollToPlan(idx)}
              className="flex h-8 items-center justify-center rounded-full px-1"
            >
              <span
                className={`h-1.5 rounded-full transition-[width,background-color] duration-200 ${
                  mobileIndex === idx ? 'w-7 bg-white' : 'w-2 bg-white/25'
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
});
