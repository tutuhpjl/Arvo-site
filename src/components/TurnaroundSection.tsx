import { memo, useEffect, useRef, useState } from 'react';
import {
  ClipboardList,
  CreditCard,
  FileBarChart2,
  Inbox,
  MessageSquare,
  ShoppingBag,
  Workflow,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  computeTurnaroundCycleState,
  lerpEased,
  TurnaroundPhase,
} from '../utils/arvoLogic';
import { ArvoLogo, BlurFocusReveal, SectionEyebrow } from './BrandVisuals';

const CYCLE_DURATION_MS = 8500;

const NODE_ICONS = [
  Inbox,
  MessageSquare,
  ShoppingBag,
  CreditCard,
  ClipboardList,
  FileBarChart2,
] as const;

const PHASE_STEPS: {
  id: TurnaroundPhase;
  stepNumber: string;
  label: string;
  shortLabel: string;
  explanation: string;
  jumpT: number;
}[] = [
  {
    id: 'chaos',
    stepNumber: '01',
    label: 'Peças soltas',
    shortLabel: 'Caos',
    explanation: 'Mensagens, pedidos e registros espalhados fazem você perder tempo.',
    jumpT: 0.02,
  },
  {
    id: 'connecting',
    stepNumber: '02',
    label: 'A virada',
    shortLabel: 'A virada',
    explanation: 'A ARVO conecta cada etapa em um único sistema organizado.',
    jumpT: 0.25,
  },
  {
    id: 'flow',
    stepNumber: '03',
    label: 'Fluxo automático',
    shortLabel: 'Fluxo',
    explanation: 'Do primeiro contato ao relatório pronto, tudo anda sozinho.',
    jumpT: 0.57,
  },
];

// Coordinates in 1000x420 SVG space matching the 6 organized node centers & central ARVO hub
const FLOW_WAYPOINTS = [
  { x: 180, y: 118 }, // Entrada
  { x: 500, y: 118 }, // Mensagem
  { x: 820, y: 118 }, // Pedido
  { x: 500, y: 210 }, // ARVO Hub
  { x: 180, y: 302 }, // Pagamento
  { x: 500, y: 302 }, // Registro
  { x: 820, y: 302 }, // Relatório
];

function sampleFlowPacket(pulseProgress: number) {
  const segments = FLOW_WAYPOINTS.length - 1;
  const scaled = Math.min(segments - 0.0001, Math.max(0, pulseProgress * segments));
  const idx = Math.floor(scaled);
  const localT = scaled - idx;
  const a = FLOW_WAYPOINTS[idx];
  const b = FLOW_WAYPOINTS[idx + 1];
  return {
    x: a.x + (b.x - a.x) * localT,
    y: a.y + (b.y - a.y) * localT,
  };
}

interface DiscreteUiState {
  phase: TurnaroundPhase;
  phaseIndex: 0 | 1 | 2;
  activeFlowNodeIdx: number;
  isFlowReady: boolean;
}

export const TurnaroundSection = memo(function TurnaroundSection() {
  const { eyebrow, title, subtitle, nodes } = SITE_CONFIG.turnaround;
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const sonarRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const trailPathRef = useRef<SVGPathElement>(null);
  const packetGroupRef = useRef<SVGGElement>(null);
  const packetOuterRef = useRef<SVGCircleElement>(null);
  const packetInnerRef = useRef<SVGCircleElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const nodeWrapperRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressBarRefs = useRef<(HTMLDivElement | null)[]>([]);

  const cycleRef = useRef(0.02);
  const ambientTimeRef = useRef(0);
  const canvasSizeRef = useRef({ width: 960, height: 380 });

  // Only discrete UI states trigger React re-renders (~1-2 times/sec instead of 60fps!)
  const [uiState, setUiState] = useState<DiscreteUiState>({
    phase: 'chaos',
    phaseIndex: 0,
    activeFlowNodeIdx: -1,
    isFlowReady: false,
  });
  const uiStateRef = useRef(uiState);

  const applyFrameToDom = (rawT: number, ambientSec: number, reducedMotion: boolean) => {
    const state = computeTurnaroundCycleState(rawT);
    const org = state.organization;
    const { width, height } = canvasSizeRef.current;

    if (stageRef.current) {
      stageRef.current.dataset.phase = state.phase;
      stageRef.current.dataset.progress = org.toFixed(2);
    }

    if (glowRef.current) {
      glowRef.current.style.opacity = (0.14 + org * 0.86).toFixed(3);
    }

    if (sonarRef.current) {
      if (state.phase === 'connecting' && !reducedMotion) {
        sonarRef.current.style.opacity = Math.max(0, 1 - state.phaseProgress * 1.15).toFixed(3);
        sonarRef.current.style.transform = `translate3d(-50%, -50%, 0) scale(${(
          0.8 +
          state.phaseProgress * 4.2
        ).toFixed(3)})`;
      } else {
        sonarRef.current.style.opacity = '0';
      }
    }

    if (svgRef.current) {
      svgRef.current.style.opacity = Math.max(0, (org - 0.15) / 0.85).toFixed(3);
    }

    if (trailPathRef.current) {
      if (state.phase === 'flow') {
        trailPathRef.current.style.opacity = '1';
        trailPathRef.current.style.strokeDashoffset = (1800 * (1 - state.pulseProgress)).toFixed(1);
      } else {
        trailPathRef.current.style.opacity = '0';
      }
    }

    if (packetGroupRef.current && packetOuterRef.current && packetInnerRef.current) {
      if (state.phase === 'flow') {
        const pos = sampleFlowPacket(state.pulseProgress);
        const px = pos.x.toFixed(1);
        const py = pos.y.toFixed(1);
        packetOuterRef.current.setAttribute('cx', px);
        packetOuterRef.current.setAttribute('cy', py);
        packetInnerRef.current.setAttribute('cx', px);
        packetInnerRef.current.setAttribute('cy', py);
        packetGroupRef.current.style.opacity = '1';
      } else {
        packetGroupRef.current.style.opacity = '0';
      }
    }

    if (hubRef.current) {
      hubRef.current.style.opacity = Math.max(0.12, org).toFixed(3);
      hubRef.current.style.transform = `translate3d(-50%, -50%, 0) scale(${(
        0.84 +
        org * 0.16
      ).toFixed(3)})`;
    }

    if (percentRef.current) {
      percentRef.current.textContent = `${Math.round(org * 100)}%`;
    }

    const activeFlowNodeIdx =
      state.phase === 'flow' ? Math.min(5, Math.floor(state.pulseProgress * 6)) : -1;

    // GPU-only transform animation (translate3d + rotate + scale) — zero left/top layout thrashing!
    for (let idx = 0; idx < nodes.length; idx++) {
      const el = nodeWrapperRefs.current[idx];
      if (!el) continue;
      const node = nodes[idx];
      const driftFactor = 1 - org;
      const driftX = reducedMotion
        ? 0
        : Math.sin(ambientSec * 1.6 + idx * 1.35) * 2.2 * driftFactor;
      const driftY = reducedMotion
        ? 0
        : Math.cos(ambientSec * 1.35 + idx * 1.1) * 3.0 * driftFactor;
      const driftRot = reducedMotion ? 0 : Math.sin(ambientSec * 1.2 + idx) * 4.5 * driftFactor;

      const xPct = lerpEased(node.chaosX, node.flowX, org) + driftX;
      const yPct = lerpEased(node.chaosY, node.flowY, org) + driftY;
      const rot = lerpEased(node.chaosRotate, 0, org) + driftRot;
      const tx = (xPct / 100) * width;
      const ty = (yPct / 100) * height;
      const scale = activeFlowNodeIdx === idx ? 1.05 : 1;

      el.style.transform = `translate3d(calc(-50% + ${tx.toFixed(1)}px), calc(-50% + ${ty.toFixed(
        1,
      )}px), 0) rotate(${rot.toFixed(1)}deg) scale(${scale})`;
    }

    // Update 3 timeline fill bars using GPU-only scaleX
    for (let idx = 0; idx < PHASE_STEPS.length; idx++) {
      const bar = progressBarRefs.current[idx];
      if (!bar) continue;
      const fill =
        state.phaseIndex > idx ? 1 : state.phaseIndex === idx ? state.phaseProgress : 0;
      bar.style.transform = `scaleX(${fill.toFixed(3)})`;
    }

    const isFlowReady = org > 0.7;
    const prev = uiStateRef.current;
    if (
      prev.phase !== state.phase ||
      prev.phaseIndex !== state.phaseIndex ||
      prev.activeFlowNodeIdx !== activeFlowNodeIdx ||
      prev.isFlowReady !== isFlowReady
    ) {
      const next: DiscreteUiState = {
        phase: state.phase,
        phaseIndex: state.phaseIndex,
        activeFlowNodeIdx,
        isFlowReady,
      };
      uiStateRef.current = next;
      setUiState(next);
    }
  };

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = mq.matches;
    let isVisible = true;
    let isTabVisible = !document.hidden;
    let rafId = 0;
    let lastTime = performance.now();

    const measureCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        canvasSizeRef.current = { width: rect.width, height: rect.height };
      }
      applyFrameToDom(cycleRef.current, ambientTimeRef.current, reducedMotion);
    };

    const startLoop = () => {
      if (rafId || reducedMotion || !isVisible || !isTabVisible) return;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = (now: number) => {
      rafId = 0;
      if (reducedMotion || !isVisible || !isTabVisible) return;
      const dt = Math.min(64, now - lastTime);
      lastTime = now;

      cycleRef.current = (cycleRef.current + dt / CYCLE_DURATION_MS) % 1;
      ambientTimeRef.current += dt / 1000;
      applyFrameToDom(cycleRef.current, ambientTimeRef.current, false);

      rafId = window.requestAnimationFrame(tick);
    };

    const onMotionChange = () => {
      reducedMotion = mq.matches;
      if (reducedMotion) {
        stopLoop();
        cycleRef.current = 0.72;
        applyFrameToDom(cycleRef.current, ambientTimeRef.current, true);
      } else {
        startLoop();
      }
    };

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) startLoop();
      else stopLoop();
    };

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isVisible = Boolean(entries[0]?.isIntersecting);
              if (isVisible) startLoop();
              else stopLoop();
            },
            { rootMargin: '120px 0px' },
          )
        : null;

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measureCanvas) : null;

    if (reducedMotion) {
      cycleRef.current = 0.72;
    }

    measureCanvas();
    observer?.observe(section);
    resizeObserver?.observe(canvas);
    mq.addEventListener('change', onMotionChange);
    document.addEventListener('visibilitychange', onVisibilityChange);
    startLoop();

    return () => {
      stopLoop();
      observer?.disconnect();
      resizeObserver?.disconnect();
      mq.removeEventListener('change', onMotionChange);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  const jumpToPhase = (targetT: number) => {
    cycleRef.current = targetT;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    applyFrameToDom(targetT, ambientTimeRef.current, reduced);
  };

  const activeStep = PHASE_STEPS[uiState.phaseIndex];

  return (
    <section
      ref={sectionRef}
      id="virada"
      className="relative scroll-mt-20 border-t border-white/[0.06] py-14 sm:scroll-mt-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <BlurFocusReveal>
            <SectionEyebrow icon={<Workflow className="h-3.5 w-3.5" />} label={eyebrow} />
          </BlurFocusReveal>
          <BlurFocusReveal delayMs={80}>
            <h2 className="mt-4 text-[32px] font-semibold leading-[1.06] tracking-[-0.035em] text-chrome sm:mt-5 sm:text-[52px] lg:text-[62px]">
              {title}
            </h2>
          </BlurFocusReveal>
          <BlurFocusReveal delayMs={140}>
            <p className="mt-2.5 max-w-lg text-sm text-[#A1A1AA] sm:mt-3 sm:text-lg">{subtitle}</p>
          </BlurFocusReveal>
        </div>

        {/* Living Continuous Loop Stage: Chaos -> Connecting -> Continuous Flow */}
        <div
          ref={stageRef}
          data-testid="turnaround-stage"
          data-phase={uiState.phase}
          data-progress="0.00"
          className="bento-surface relative mt-6 flex h-[310px] w-full flex-col overflow-hidden rounded-[22px] sm:mt-8 sm:h-[450px] sm:rounded-[24px]"
        >
          {/* Dedicated animation canvas above caption bar */}
          <div ref={canvasRef} className="relative flex-1 w-full overflow-hidden">
            <div
              ref={glowRef}
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.22)_0%,transparent_70%)] blur-xl sm:h-72 sm:w-72 sm:blur-2xl"
              style={{ opacity: 0.14 }}
            />

            {/* Expanding concentric sonar wave during "A virada" */}
            <div
              ref={sonarRef}
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-28 w-28 rounded-full border border-white/35 sm:h-32 sm:w-32"
              style={{ opacity: 0, transform: 'translate3d(-50%, -50%, 0) scale(0.8)' }}
            />

            <svg
              ref={svgRef}
              viewBox="0 0 1000 420"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
              style={{ opacity: 0 }}
            >
              <defs>
                <linearGradient id="turnaround-beam" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(255,255,255,0.12)" />
                  <stop offset="50%" stopColor="rgba(255,255,255,0.95)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0.12)" />
                </linearGradient>
                <radialGradient id="packet-glow">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="55%" stopColor="rgba(255,255,255,0.65)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                </radialGradient>
              </defs>

              <path
                d="M 180 118 L 820 118 M 180 302 L 820 302 M 180 118 L 500 210 M 500 118 L 500 302 M 820 118 L 500 210 M 180 302 L 500 210 M 820 302 L 500 210"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1.5"
                fill="none"
              />

              <path
                d="M 180 118 L 500 118 L 820 118"
                stroke="url(#turnaround-beam)"
                strokeWidth="2.5"
                fill="none"
                className="animate-light-beam"
              />
              <path
                d="M 180 302 L 500 302 L 820 302"
                stroke="url(#turnaround-beam)"
                strokeWidth="2.5"
                fill="none"
                className="animate-light-beam"
              />

              <path
                ref={trailPathRef}
                d="M 180 118 L 500 118 L 820 118 L 500 210 L 180 302 L 500 302 L 820 302"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="2"
                fill="none"
                strokeDasharray="1800"
                strokeDashoffset="1800"
                style={{ opacity: 0 }}
              />

              <g ref={packetGroupRef} style={{ opacity: 0 }}>
                <circle ref={packetOuterRef} cx="180" cy="118" r="16" fill="url(#packet-glow)" />
                <circle ref={packetInnerRef} cx="180" cy="118" r="4.5" fill="#FFFFFF" />
              </g>
            </svg>

            {/* Central ARVO Core Hub */}
            <div
              ref={hubRef}
              className={`pointer-events-none absolute left-1/2 top-1/2 z-20 rounded-xl border bg-[#111114]/95 px-3.5 py-2 shadow-[0_0_32px_rgba(255,255,255,0.16)] sm:rounded-2xl sm:px-5 sm:py-3 sm:shadow-[0_0_45px_rgba(255,255,255,0.18)] ${
                uiState.phase === 'flow' ? 'border-white/40' : 'border-white/18'
              }`}
              style={{ opacity: 0.12, transform: 'translate3d(-50%, -50%, 0) scale(0.84)' }}
            >
              <ArvoLogo className="h-4 w-auto sm:h-6" />
            </div>

            {/* 6 Animated System Nodes — positioned at 50%/50% and animated purely via GPU transform */}
            {nodes.map((node, idx) => {
              const Icon = NODE_ICONS[idx % NODE_ICONS.length];
              const isPulseHit = uiState.activeFlowNodeIdx === idx;
              const isFlowReady = uiState.isFlowReady;

              return (
                <div
                  key={node.id}
                  ref={(el) => {
                    nodeWrapperRefs.current[idx] = el;
                  }}
                  className="absolute left-1/2 top-1/2 z-10 w-[96px] sm:w-[152px]"
                  style={{ transform: 'translate3d(-50%, -50%, 0)' }}
                >
                  <div
                    className={`flex items-center justify-center gap-1 rounded-xl border px-2 py-2 transition-colors duration-200 sm:gap-2 sm:rounded-2xl sm:px-4 sm:py-3.5 ${
                      isPulseHit
                        ? 'border-white bg-white text-[#050505] shadow-[0_0_24px_rgba(255,255,255,0.3)] sm:shadow-[0_0_32px_rgba(255,255,255,0.35)]'
                        : isFlowReady
                          ? 'border-white/25 bg-[#16161A] text-white sm:shadow-[0_10px_28px_-12px_rgba(255,255,255,0.18)]'
                          : 'border-dashed border-white/15 bg-[#0B0B0D]/90 text-[#A1A1AA]'
                    }`}
                  >
                    <Icon
                      className={`h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5 ${
                        isPulseHit
                          ? 'text-[#050505]'
                          : isFlowReady
                            ? 'text-white/80'
                            : 'text-[#71717A]'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="truncate text-[10px] font-semibold sm:text-sm">
                      {node.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Dedicated bottom live caption bar */}
          <div className="shrink-0 border-t border-white/[0.08] bg-[#08080A]/95 px-3.5 py-2.5 text-xs sm:px-6">
            <div className="flex items-start justify-between gap-2 sm:items-center sm:gap-3">
              <div className="min-w-0">
                <span className="font-semibold tabular-nums text-white">
                  {activeStep.stepNumber} · {activeStep.label}
                </span>
                <p className="mt-0.5 text-[11px] leading-snug text-[#A1A1AA] sm:ml-2.5 sm:mt-0 sm:inline sm:text-xs">
                  {activeStep.explanation}
                </p>
              </div>
              <span
                ref={percentRef}
                className="shrink-0 text-[10px] font-medium tabular-nums text-white/80 sm:text-[11px]"
              >
                0%
              </span>
            </div>
          </div>
        </div>

        {/* 3 Compact Phase Timeline Cards */}
        <div
          role="group"
          aria-label="Etapas da transformação"
          className="mt-3 grid grid-cols-3 gap-2 sm:mt-4 sm:gap-3"
        >
          {PHASE_STEPS.map((step, idx) => {
            const isActive = uiState.phaseIndex === idx;

            return (
              <button
                key={step.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => jumpToPhase(step.jumpT)}
                className={`group relative overflow-hidden rounded-xl border p-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:rounded-2xl sm:p-4 ${
                  isActive
                    ? 'border-white/30 bg-[#141418]'
                    : 'border-white/[0.07] bg-[#0B0B0D] hover:border-white/15'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`text-[10px] font-semibold tabular-nums sm:text-xs ${
                      isActive ? 'text-white' : 'text-[#71717A]'
                    }`}
                  >
                    {step.stepNumber}
                  </span>
                  <span
                    className={`truncate text-[11px] font-semibold sm:text-sm ${
                      isActive ? 'text-white' : 'text-[#D4D4D8]'
                    }`}
                  >
                    <span className="sm:hidden">{step.shortLabel}</span>
                    <span className="hidden sm:inline">{step.label}</span>
                  </span>
                </div>

                <p className="mt-2 hidden text-xs leading-relaxed text-[#A1A1AA] sm:block sm:text-sm">
                  {step.explanation}
                </p>

                <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-white/[0.08] sm:mt-3.5">
                  <div
                    ref={(el) => {
                      progressBarRefs.current[idx] = el;
                    }}
                    className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#A1A1AA] to-white"
                    style={{ transform: 'scaleX(0)' }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
});
