import { Suspense, lazy, useEffect } from 'react';
import { ScrollProgressBar } from './components/BrandVisuals';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';

const loadTurnaroundSection = () =>
  import('./components/TurnaroundSection').then((m) => ({ default: m.TurnaroundSection }));
const loadSolutionsSection = () =>
  import('./components/SolutionsSection').then((m) => ({ default: m.SolutionsSection }));
const loadPracticalFlowsSection = () =>
  import('./components/PracticalFlowsSection').then((m) => ({ default: m.PracticalFlowsSection }));
const loadMethodSection = () =>
  import('./components/MethodSection').then((m) => ({ default: m.MethodSection }));
const loadPlansSection = () =>
  import('./components/PlansSection').then((m) => ({ default: m.PlansSection }));
const loadClosingSection = () =>
  import('./components/ClosingSection').then((m) => ({ default: m.ClosingSection }));

const TurnaroundSection = lazy(loadTurnaroundSection);
const SolutionsSection = lazy(loadSolutionsSection);
const PracticalFlowsSection = lazy(loadPracticalFlowsSection);
const MethodSection = lazy(loadMethodSection);
const PlansSection = lazy(loadPlansSection);
const ClosingSection = lazy(loadClosingSection);

function SectionAnchorFallback({ id }: { id?: string }) {
  return (
    <div
      id={id}
      aria-hidden="true"
      className="min-h-[320px] scroll-mt-20 border-t border-white/[0.06] sm:scroll-mt-24"
    />
  );
}

export default function App() {
  useEffect(() => {
    const preload = () => {
      void loadTurnaroundSection();
      void loadSolutionsSection();
      void loadPracticalFlowsSection();
      void loadMethodSection();
      void loadPlansSection();
      void loadClosingSection();
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const idleId = win.requestIdleCallback(preload, { timeout: 1500 });
      return () => {
        win.cancelIdleCallback?.(idleId);
      };
    }

    const timeoutId = window.setTimeout(preload, 600);
    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050505] text-white">
      {/* Top silver scroll progress bar */}
      <ScrollProgressBar />

      {/* Global fine architectural grid + subtle film grain (desktop only for mobile scroll fluidity) */}
      <div
        aria-hidden="true"
        className="arvo-grid-bg pointer-events-none fixed inset-0 z-0 opacity-70"
      />
      <div
        aria-hidden="true"
        className="arvo-noise pointer-events-none fixed inset-0 z-0 hidden md:block"
      />

      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#050505]"
      >
        Pular para o conteúdo principal
      </a>

      <div className="relative z-10">
        <Header />
        <main id="conteudo-principal">
          <HeroSection />
          <ProblemSection />
          <Suspense fallback={<SectionAnchorFallback id="virada" />}>
            <TurnaroundSection />
          </Suspense>
          <Suspense fallback={<SectionAnchorFallback id="solucoes" />}>
            <SolutionsSection />
          </Suspense>
          <Suspense fallback={<SectionAnchorFallback id="na-pratica" />}>
            <PracticalFlowsSection />
          </Suspense>
          <Suspense fallback={<SectionAnchorFallback id="metodo" />}>
            <MethodSection />
          </Suspense>
          <Suspense fallback={<SectionAnchorFallback id="planos" />}>
            <PlansSection />
          </Suspense>
        </main>
        <Suspense fallback={<SectionAnchorFallback />}>
          <ClosingSection />
        </Suspense>
      </div>
    </div>
  );
}
