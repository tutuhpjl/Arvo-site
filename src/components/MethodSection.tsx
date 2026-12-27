import { memo } from 'react';
import { Compass } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { BlurFocusReveal, SectionEyebrow, TiltSpotlightCard } from './BrandVisuals';

export const MethodSection = memo(function MethodSection() {
  const { eyebrow, steps } = SITE_CONFIG.method;

  return (
    <section
      id="metodo"
      aria-labelledby="metodo-heading"
      className="relative scroll-mt-20 border-t border-white/[0.06] py-14 sm:scroll-mt-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <BlurFocusReveal>
          <SectionEyebrow icon={<Compass className="h-3.5 w-3.5" />} label={eyebrow} />
          <h2 id="metodo-heading" className="sr-only">
            {eyebrow}
          </h2>
        </BlurFocusReveal>

        {/* Continuous illuminated silver light rail behind the 4 steps on desktop */}
        <div className="relative mt-6 sm:mt-8">
          <svg
            viewBox="0 0 1000 24"
            preserveAspectRatio="none"
            className="pointer-events-none mb-4 hidden h-6 w-full lg:block"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="method-beam" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.1)" />
                <stop offset="50%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.1)" />
              </linearGradient>
            </defs>
            <path d="M 40 12 L 960 12" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
            <path
              d="M 40 12 L 960 12"
              stroke="url(#method-beam)"
              strokeWidth="2.5"
              className="animate-light-beam"
            />
            {[40, 347, 653, 960].map((cx) => (
              <circle
                key={cx}
                cx={cx}
                cy="12"
                r="5"
                fill="#050505"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
            ))}
          </svg>

          <ol className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
            {steps.map((step, idx) => (
              <li key={step.number}>
                <BlurFocusReveal delayMs={idx * 70} className="h-full">
                  <TiltSpotlightCard className="h-full p-3.5 sm:p-6">
                    <span className="text-[11px] font-semibold tabular-nums text-[#71717A] sm:text-xs">
                      {step.number}
                    </span>
                    <h3 className="mt-2 text-base font-semibold tracking-tight text-white sm:mt-4 sm:text-2xl">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs leading-snug text-[#A1A1AA] sm:mt-2 sm:text-sm">
                      {step.caption}
                    </p>
                  </TiltSpotlightCard>
                </BlurFocusReveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
});
