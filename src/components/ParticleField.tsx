import { memo, useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

/**
 * Interactive silver particle field that gently reacts to cursor or touch input.
 * Automatically pauses when off-screen or tab is hidden, caches canvas bounds to
 * avoid layout thrashing, lowers density/DPR on mobile, and renders a calm static
 * frame when prefers-reduced-motion is enabled.
 */
export const ParticleField = memo(function ParticleField({
  className = '',
}: {
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = mq.matches;
    let isMobile = window.innerWidth < 768;
    let count = isMobile ? 14 : 38;
    let linkDist = isMobile ? 84 : 124;
    let linkDistSq = linkDist * linkDist;

    let width = 0;
    let height = 0;
    let bounds = { left: 0, top: 0, width: 0, height: 0 };
    let rafId = 0;
    let isVisible = true;
    let isTabVisible = !document.hidden;
    let lastDrawTime = 0;
    let particles: Particle[] = [];
    const pointer = { x: -9999, y: -9999, active: false };

    const initParticles = () => {
      particles = Array.from({ length: count }, (_, idx) => {
        const seedX = ((idx * 97 + 19) % 100) / 100;
        const seedY = ((idx * 53 + 31) % 100) / 100;
        const angle = (idx * 1.618) % (Math.PI * 2);
        const speed = 0.18 + (idx % 4) * 0.07;
        return {
          x: seedX * width,
          y: seedY * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 1 + (idx % 3) * 0.55,
          alpha: 0.25 + (idx % 5) * 0.11,
        };
      });
    };

    const updateBounds = () => {
      const rect = canvas.getBoundingClientRect();
      bounds = { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
    };

    const resize = () => {
      updateBounds();
      isMobile = window.innerWidth < 768;
      count = isMobile ? 14 : 38;
      linkDist = isMobile ? 84 : 124;
      linkDistSq = linkDist * linkDist;

      // Cap DPR to 1 on mobile to cut pixel fill cost by 4x-9x without perceptible visual loss
      const dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(bounds.width, 300);
      height = Math.max(bounds.height, 300);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const renderSingleFrame = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 0.75;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!reducedMotion) {
          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 22500 && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const force = ((150 - dist) / 150) * 0.45;
              p.vx += (dx / dist) * force;
              p.vy += (dy / dist) * force;
            }
          }

          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.985;
          p.vy *= 0.985;
          if (Math.abs(p.vx) < 0.12) p.vx += (p.vx >= 0 ? 1 : -1) * 0.02;
          if (Math.abs(p.vy) < 0.12) p.vy += (p.vy >= 0 ? 1 : -1) * 0.02;

          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }

        // Squared-distance check avoids Math.sqrt on non-connected pairs
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < linkDistSq) {
            const opacity = (1 - Math.sqrt(distSq) / linkDist) * 0.12;
            ctx.strokeStyle = `rgba(228, 228, 231, ${opacity.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const drawLoop = (now: number) => {
      rafId = 0;
      if (reducedMotion || !isVisible || !isTabVisible) return;

      // Throttle to ~30fps on mobile to save GPU/battery while desktop stays 60fps
      const minInterval = isMobile ? 32 : 16;
      if (now - lastDrawTime >= minInterval) {
        lastDrawTime = now;
        renderSingleFrame();
      }
      rafId = window.requestAnimationFrame(drawLoop);
    };

    const startLoop = () => {
      if (rafId || reducedMotion || !isVisible || !isTabVisible) return;
      rafId = window.requestAnimationFrame(drawLoop);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isVisible) return;
      pointer.x = e.clientX - bounds.left;
      pointer.y = e.clientY - bounds.top;
      pointer.active =
        pointer.x >= 0 &&
        pointer.x <= bounds.width &&
        pointer.y >= 0 &&
        pointer.y <= bounds.height;
    };

    const handlePointerUpOrLeave = () => {
      pointer.active = false;
    };

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) startLoop();
      else stopLoop();
    };

    const onMotionChange = () => {
      reducedMotion = mq.matches;
      if (reducedMotion) {
        stopLoop();
        renderSingleFrame();
      } else {
        startLoop();
      }
    };

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isVisible = Boolean(entries[0]?.isIntersecting);
              if (isVisible) {
                updateBounds();
                startLoop();
              } else {
                pointer.active = false;
                stopLoop();
              }
            },
            { rootMargin: '80px 0px' },
          )
        : null;

    resize();
    renderSingleFrame();
    observer?.observe(canvas);
    startLoop();

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', updateBounds, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerUpOrLeave, { passive: true });
    window.addEventListener('pointerup', handlePointerUpOrLeave, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    mq.addEventListener('change', onMotionChange);

    return () => {
      stopLoop();
      observer?.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', updateBounds);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerUpOrLeave);
      window.removeEventListener('pointerup', handlePointerUpOrLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      mq.removeEventListener('change', onMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="particle-canvas"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
});
