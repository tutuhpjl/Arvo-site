import { memo, useState } from 'react';
import { CheckCircle2, Zap } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { BlurFocusReveal, SectionEyebrow, TiltSpotlightCard } from './BrandVisuals';

export const PracticalFlowsSection = memo(function PracticalFlowsSection() {
  const { eyebrow, title, flows } = SITE_CONFIG.practical;
  const [activeId, setActiveId] = useState<string>(flows[0].id);

  return (
    <section
      id="na-pratica"
      className="relative scroll-mt-20 border-t border-white/[0.06] py-14 sm:scroll-mt-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <BlurFocusReveal>
          <SectionEyebrow icon={<Zap className="h-3.5 w-3.5" />} label={eyebrow} />
          <h2 className="mt-4 text-[30px] font-semibold leading-[1.08] tracking-[-0.035em] text-chrome sm:mt-5 sm:text-[48px] lg:text-[56px]">
            {title}
          </h2>
        </BlurFocusReveal>

        <div className="mt-6 space-y-2.5 sm:mt-10 sm:space-y-4">
          {flows.map((flow, idx) => {
            const isActive = activeId === flow.id;
            return (
              <BlurFocusReveal key={flow.id} delayMs={idx * 75}>
                <button
                  type="button"
                  onClick={() => setActiveId((prev) => (prev === flow.id ? prev : flow.id))}
                  aria-pressed={isActive}
                  className="block w-full rounded-[18px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:rounded-[20px]"
                >
                  <TiltSpotlightCard
                    elevated={isActive}
                    className={`px-3.5 py-3.5 transition-colors sm:p-7 ${
                      isActive ? 'border-white/25' : ''
                    }`}
                  >
                    <div className="grid grid-cols-12 items-center gap-2 sm:gap-6">
                      {/* Origin Node */}
                      <div className="col-span-4 min-w-0">
                        <span className="text-[10px] font-medium text-[#71717A] sm:text-[11px]">
                          {flow.channel}
                        </span>
                        <p className="mt-0.5 truncate text-sm font-semibold tracking-tight text-white sm:mt-1 sm:text-2xl">
                          {flow.from}
                        </p>
                      </div>

                      {/* Animated Silver Light Beam Connector */}
                      <div className="relative col-span-3 flex items-center justify-center sm:col-span-4">
                        <svg
                          viewBox="0 0 240 28"
                          className="h-5 w-full sm:h-7"
                          fill="none"
                          aria-hidden="true"
                        >
                          <defs>
                            <linearGradient
                              id={`flow-beam-${flow.id}`}
                              x1="0%"
                              y1="0%"
                              x2="100%"
                              y2="0%"
                            >
                              <stop offset="0%" stopColor="rgba(255,255,255,0.1)" />
                              <stop offset="50%" stopColor="#FFFFFF" />
                              <stop offset="100%" stopColor="rgba(255,255,255,0.1)" />
                            </linearGradient>
                          </defs>
                          <path
                            d="M 8 14 L 232 14"
                            stroke="rgba(255,255,255,0.14)"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                          <path
                            d="M 8 14 L 232 14"
                            stroke={`url(#flow-beam-${flow.id})`}
                            strokeWidth={isActive ? '3' : '2'}
                            strokeLinecap="round"
                            className="animate-light-beam"
                            style={{ animationDelay: `${idx * 0.6}s` }}
                          />
                          <circle cx="8" cy="14" r="3.5" fill="#A1A1AA" />
                          <circle cx="232" cy="14" r="4" fill="#FFFFFF" />
                        </svg>
                      </div>

                      {/* Outcome Node */}
                      <div className="col-span-5 flex min-w-0 items-center justify-end gap-2 text-right sm:col-span-4 sm:gap-3">
                        <div className="min-w-0">
                          <span className="text-[10px] font-medium text-[#A1A1AA] sm:text-[11px]">
                            Automático
                          </span>
                          <p className="mt-0.5 text-xs font-semibold leading-tight tracking-tight text-white sm:mt-1 sm:text-2xl">
                            {flow.to}
                          </p>
                        </div>
                        <CheckCircle2
                          className={`h-4 w-4 shrink-0 transition-colors sm:h-5 sm:w-5 ${
                            isActive ? 'text-white' : 'text-white/35'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </TiltSpotlightCard>
                </button>
              </BlurFocusReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
});
