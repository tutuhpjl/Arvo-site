import { memo } from 'react';
import { AlertCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { BlurFocusReveal, SectionEyebrow } from './BrandVisuals';

export const ProblemSection = memo(function ProblemSection() {
  const { eyebrow, words, pivot, subPivot } = SITE_CONFIG.problem;

  return (
    <section
      id="problema"
      className="relative flex min-h-0 scroll-mt-20 items-center border-t border-white/[0.06] py-14 sm:min-h-[72vh] sm:scroll-mt-24 sm:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <BlurFocusReveal>
          <SectionEyebrow icon={<AlertCircle className="h-3.5 w-3.5" />} label={eyebrow} />
        </BlurFocusReveal>

        {/* Big kinetic keywords — 2x2 compact grid on mobile, editorial stack on desktop */}
        <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-2 sm:mt-10 sm:block sm:space-y-3">
          {words.map((word, idx) => (
            <BlurFocusReveal key={word} delayMs={idx * 90}>
              <p className="text-[22px] font-semibold leading-[1.1] tracking-[-0.035em] text-white/35 transition-colors duration-300 hover:text-white/75 sm:text-[54px] lg:text-[68px]">
                {word}
              </p>
            </BlurFocusReveal>
          ))}
        </div>

        {/* Clean silver divider + bright pivot statement */}
        <BlurFocusReveal delayMs={320}>
          <div className="mt-7 border-t border-white/[0.1] pt-6 sm:mt-14 sm:pt-12">
            <h2 className="text-[28px] font-semibold leading-[1.06] tracking-[-0.035em] text-chrome sm:text-[48px] lg:text-[60px]">
              {pivot}
            </h2>
            <p className="mt-2.5 max-w-xl text-sm text-[#A1A1AA] sm:mt-4 sm:text-lg">{subPivot}</p>
          </div>
        </BlurFocusReveal>
      </div>
    </section>
  );
});
