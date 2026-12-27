import { memo, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CreditCard,
  Database,
  Globe,
  Layers,
  LayoutDashboard,
  MessageSquare,
  Zap,
} from 'lucide-react';
import { SITE_CONFIG, SolutionCardItem } from '../config/siteConfig';
import { BlurFocusReveal, SectionEyebrow, TiltSpotlightCard } from './BrandVisuals';

const SolutionPreview = memo(function SolutionPreview({
  id,
  tick,
}: {
  id: SolutionCardItem['id'];
  tick: number;
}) {
  if (id === 'presenca') {
    const ctaActive = tick % 2 === 1;
    return (
      <div className="arvo-card-stripes flex h-24 w-full items-center justify-center rounded-xl border border-white/[0.07] bg-[#08080A] p-2 sm:h-44 sm:rounded-2xl sm:p-4">
        <div className="w-full max-w-[330px] overflow-hidden rounded-lg border border-white/12 bg-[#121215] shadow-lg sm:rounded-xl">
          {/* Mini browser bar */}
          <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#0C0C0E] px-2 py-1 sm:px-3 sm:py-2">
            <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span className="h-2 w-2 rounded-full bg-white/15" />
            </div>
            <span className="inline-flex items-center gap-1 truncate text-[9px] font-medium text-[#A1A1AA] sm:text-[10px]">
              <Globe className="h-2.5 w-2.5 shrink-0 text-white/70" aria-hidden="true" />
              <span className="sm:hidden">seusite.com</span>
              <span className="hidden sm:inline">suaempresa.com.br</span>
            </span>
            <span className="shrink-0 text-[8px] font-medium text-white/70 sm:text-[9px]">No ar</span>
          </div>

          {/* Mini landing page preview */}
          <div className="flex items-center justify-between gap-2 p-2 sm:gap-3 sm:p-3.5">
            <div className="min-w-0 flex-1 space-y-1.5 sm:space-y-2">
              <div className="hidden h-2 w-16 rounded-full bg-white/20 sm:block" />
              <div className="h-2 w-4/5 rounded-full bg-white/75 sm:h-2.5" />
              <div className="h-1.5 w-3/5 rounded-full bg-white/20 sm:h-2" />
              <div className="pt-0.5 sm:pt-1">
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-semibold transition-colors duration-300 sm:px-3 sm:py-1 sm:text-[10px] ${
                    ctaActive
                      ? 'bg-white text-[#050505] shadow-[0_0_20px_rgba(255,255,255,0.28)]'
                      : 'border border-white/20 bg-white/10 text-white'
                  }`}
                >
                  Chamar
                  <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
                </span>
              </div>
            </div>

            <div className="hidden w-16 shrink-0 flex-col gap-1.5 rounded-lg border border-white/10 bg-[#0A0A0C] p-2 sm:flex">
              <div className="mx-auto h-0.5 w-5 rounded-full bg-white/20" />
              <div className="h-2 w-full rounded bg-white/60" />
              <div className="h-1.5 w-4/5 rounded bg-white/20" />
              <div
                className={`mt-1 h-3.5 w-full rounded-full transition-colors duration-300 ${
                  ctaActive ? 'bg-white' : 'bg-white/25'
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'automacao') {
    const active = tick % 3;
    const steps = [
      { label: 'Novo contato', shortLabel: 'Contato', detail: 'Chegou' },
      { label: 'Resposta pronta', shortLabel: 'Resposta', detail: 'Enviada' },
      { label: 'Registrado', shortLabel: 'Salvo', detail: 'Salvo' },
    ];
    return (
      <div className="arvo-card-stripes flex h-24 w-full flex-col justify-center gap-1 rounded-xl border border-white/[0.07] bg-[#08080A] p-2 sm:h-44 sm:gap-2 sm:rounded-2xl sm:p-4">
        {steps.map((step, i) => {
          const isCurrent = i === active;
          const isDone = i < active;
          return (
            <div
              key={step.label}
              className={`flex items-center justify-between rounded-lg border px-2 py-1 transition-colors duration-300 sm:rounded-xl sm:px-3 sm:py-2 ${
                isCurrent
                  ? 'border-white/35 bg-white text-[#050505]'
                  : 'border-white/[0.08] bg-[#121215] text-[#D4D4D8]'
              }`}
            >
              <div className="flex min-w-0 items-center gap-1.5 sm:gap-2.5">
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[9px] font-bold sm:h-5 sm:w-5 sm:text-[10px] ${
                    isCurrent
                      ? 'bg-[#050505] text-white'
                      : isDone
                        ? 'bg-white/15 text-white'
                        : 'bg-white/[0.06] text-[#71717A]'
                  }`}
                >
                  {isDone ? (
                    <Check className="h-2.5 w-2.5 sm:h-3 sm:w-3" aria-hidden="true" />
                  ) : (
                    <Zap className="h-2 w-2 sm:h-2.5 sm:w-2.5" aria-hidden="true" />
                  )}
                </span>
                <span className="truncate text-[10px] font-semibold sm:text-xs">
                  <span className="sm:hidden">{step.shortLabel}</span>
                  <span className="hidden sm:inline">{step.label}</span>
                </span>
              </div>
              <span
                className={`hidden text-[10px] font-medium sm:inline ${
                  isCurrent ? 'text-[#27272A]' : 'text-[#71717A]'
                }`}
              >
                {step.detail}
              </span>
            </div>
          );
        })}
      </div>
    );
  }

  if (id === 'integracao') {
    const activeNode = tick % 4;
    const endpoints = [
      { label: 'Site', shortLabel: 'Site', icon: Globe },
      { label: 'WhatsApp', shortLabel: 'Wpp', icon: MessageSquare },
      { label: 'Pagamentos', shortLabel: 'Pix', icon: CreditCard },
      { label: 'Dados', shortLabel: 'Dados', icon: Database },
    ];
    return (
      <div className="arvo-card-stripes relative flex h-24 w-full flex-col justify-center rounded-xl border border-white/[0.07] bg-[#08080A] p-2 sm:h-44 sm:rounded-2xl sm:p-4">
        <div className="grid grid-cols-2 gap-1.5 sm:gap-2.5">
          {endpoints.map((ep, idx) => {
            const Icon = ep.icon;
            const isHighlighted = idx === activeNode;
            return (
              <div
                key={ep.label}
                className={`flex items-center gap-1 rounded-lg border px-1.5 py-1.5 transition-colors duration-300 sm:gap-2 sm:rounded-xl sm:px-3 sm:py-2.5 ${
                  isHighlighted
                    ? 'border-white/35 bg-[#1C1C20] text-white shadow-[0_0_24px_-8px_rgba(255,255,255,0.28)]'
                    : 'border-white/[0.08] bg-[#121215] text-[#A1A1AA]'
                }`}
              >
                <Icon
                  className={`h-2.5 w-2.5 shrink-0 sm:h-3.5 sm:w-3.5 ${
                    isHighlighted ? 'text-white' : 'text-[#71717A]'
                  }`}
                  aria-hidden="true"
                />
                <span className="truncate text-[9px] font-medium sm:text-xs">
                  <span className="sm:hidden">{ep.shortLabel}</span>
                  <span className="hidden sm:inline">{ep.label}</span>
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-2 hidden items-center gap-2 sm:mt-3 sm:flex">
          <div className="relative h-px flex-1 overflow-hidden bg-white/15">
            <svg viewBox="0 0 200 2" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
              <path d="M 0 1 L 200 1" stroke="#FFFFFF" strokeWidth="2" className="animate-light-beam" />
            </svg>
          </div>
          <span className="text-[10px] font-medium text-[#A1A1AA]">Tudo conectado via API</span>
          <div className="relative h-px flex-1 overflow-hidden bg-white/15">
            <svg viewBox="0 0 200 2" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
              <path d="M 0 1 L 200 1" stroke="#FFFFFF" strokeWidth="2" className="animate-light-beam" />
            </svg>
          </div>
        </div>
      </div>
    );
  }

  // controle
  const rows = [
    { label: 'Atendimentos', shortLabel: 'Atend.', state: 'Em dia' },
    { label: 'Pedidos', shortLabel: 'Pedidos', state: 'Ok' },
    { label: 'Relatórios', shortLabel: 'Relat.', state: 'Pronto' },
  ];
  const activeRow = tick % rows.length;
  const bars = [38, 56, 48, 72, 90];

  return (
    <div className="arvo-card-stripes flex h-24 w-full flex-col justify-center rounded-xl border border-white/[0.07] bg-[#08080A] p-2 sm:h-44 sm:justify-between sm:rounded-2xl sm:p-4">
      <div className="hidden items-center justify-between text-[10px] text-[#A1A1AA] sm:flex">
        <span className="inline-flex items-center gap-1.5 font-medium text-white">
          <LayoutDashboard className="h-3 w-3" aria-hidden="true" />
          Painel da operação
        </span>
        <span>Visão em tempo real</span>
      </div>

      <div className="grid grid-cols-1 gap-1 sm:mt-2.5 sm:grid-cols-12 sm:items-end sm:gap-3">
        <div className="space-y-1 sm:col-span-7 sm:space-y-1.5">
          {rows.map((row, idx) => (
            <div
              key={row.label}
              className={`flex items-center justify-between rounded-md border px-2 py-0.5 text-[10px] transition-colors duration-300 sm:rounded-lg sm:px-2.5 sm:py-1.5 sm:text-[11px] ${
                idx === activeRow
                  ? 'border-white/25 bg-[#1B1B1F] text-white'
                  : 'border-white/[0.06] bg-[#111114] text-[#A1A1AA]'
              }`}
            >
              <span className="truncate font-medium">
                <span className="sm:hidden">{row.shortLabel}</span>
                <span className="hidden sm:inline">{row.label}</span>
              </span>
              <span className={`shrink-0 ${idx === activeRow ? 'text-white' : 'text-[#71717A]'}`}>
                {row.state}
              </span>
            </div>
          ))}
        </div>

        <div
          className="hidden h-24 items-end gap-1.5 rounded-xl border border-white/[0.06] bg-[#111114] p-2.5 sm:col-span-5 sm:flex"
          aria-hidden="true"
        >
          {bars.map((h, idx) => (
            <div
              key={idx}
              className={`flex-1 rounded-t transition-colors duration-500 ${
                idx === tick % bars.length
                  ? 'bg-gradient-to-t from-[#A1A1AA] to-white'
                  : 'bg-white/15'
              }`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
});

export const SolutionsSection = memo(function SolutionsSection() {
  const { eyebrow, title, subtitle, items } = SITE_CONFIG.solutions;
  const [tick, setTick] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let timer: number | null = null;
    let isVisible = false;

    const start = () => {
      if (timer !== null || !isVisible || document.hidden) return;
      timer = window.setInterval(() => setTick((p) => p + 1), 2200);
    };

    const stop = () => {
      if (timer === null) return;
      window.clearInterval(timer);
      timer = null;
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined' && sectionRef.current) {
      io = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? false;
          if (isVisible) start();
          else stop();
        },
        { rootMargin: '120px 0px' },
      );
      io.observe(sectionRef.current);
    } else {
      isVisible = true;
      start();
    }

    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      stop();
      io?.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="solucoes"
      className="relative scroll-mt-20 border-t border-white/[0.06] py-14 sm:scroll-mt-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <BlurFocusReveal>
          <SectionEyebrow icon={<Layers className="h-3.5 w-3.5" />} label={eyebrow} />
          <h2 className="mt-4 text-[30px] font-semibold leading-[1.08] tracking-[-0.035em] text-chrome sm:mt-5 sm:text-[48px] lg:text-[56px]">
            {title}
          </h2>
          <p className="mt-2.5 max-w-xl text-sm text-[#A1A1AA] sm:mt-3 sm:text-lg">{subtitle}</p>
        </BlurFocusReveal>

        {/* 2x2 compact grid on mobile -> Asymmetric Bento on desktop */}
        <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-10 sm:gap-4 md:grid-cols-12">
          {items.map((item, idx) => (
            <BlurFocusReveal
              key={item.id}
              delayMs={idx * 70}
              className={item.span === 'lg' ? 'md:col-span-7' : 'md:col-span-5'}
            >
              <TiltSpotlightCard className="h-full p-3 sm:p-6">
                <div className="flex h-full flex-col justify-between gap-3 sm:gap-5">
                  <SolutionPreview id={item.id} tick={tick} />
                  <div>
                    <div className="flex items-center gap-1.5 sm:gap-2.5">
                      <span className="text-[10px] font-semibold tabular-nums text-[#71717A] sm:text-xs">
                        0{idx + 1}
                      </span>
                      <h3 className="text-sm font-semibold tracking-tight text-white sm:text-2xl">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-[#A1A1AA] sm:mt-2 sm:text-base sm:leading-relaxed">
                      {item.phrase}
                    </p>
                  </div>
                </div>
              </TiltSpotlightCard>
            </BlurFocusReveal>
          ))}
        </div>
      </div>
    </section>
  );
});
