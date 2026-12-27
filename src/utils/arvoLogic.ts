import { SITE_CONFIG } from '../config/siteConfig';

/**
 * Builds an official WhatsApp click-to-chat URL with encoded Portuguese message.
 */
export function buildWhatsAppUrl(
  message: string,
  phone: string = SITE_CONFIG.brand.whatsappNumber,
): string {
  const cleanPhone = phone.replace(/\D/g, '');
  const trimmedMessage = message.trim();
  if (!trimmedMessage) {
    return `https://wa.me/${cleanPhone}`;
  }
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(trimmedMessage)}`;
}

/**
 * Clamps a numeric value to [min, max].
 */
export function clamp(value: number, min: number, max: number): number {
  if (Number.isNaN(value)) return min;
  return Math.min(max, Math.max(min, value));
}

/**
 * Smooth cubic ease-out interpolation from a to b using t in [0, 1].
 */
export function lerpEased(a: number, b: number, t: number): number {
  const clamped = clamp(t, 0, 1);
  const eased = 1 - Math.pow(1 - clamped, 3);
  return a + (b - a) * eased;
}

/**
 * Computes normalized section scroll progress (0 -> 1) without locking scroll.
 * Starts transforming as the section enters the lower 80% of the viewport and
 * completes cleanly before it leaves the upper third.
 */
export function computeSectionScrollProgress(
  rectTop: number,
  rectHeight: number,
  viewportHeight: number,
): number {
  if (viewportHeight <= 0) return 0;
  const start = viewportHeight * 0.85;
  const end = viewportHeight * 0.25 - rectHeight * 0.12;
  const span = start - end;
  if (span <= 0) return 1;
  return clamp((start - rectTop) / span, 0, 1);
}

/**
 * Computes global document scroll progress (0 -> 1) for the silver top progress bar.
 */
export function computeDocumentScrollProgress(
  scrollY: number,
  scrollHeight: number,
  innerHeight: number,
): number {
  const maxScroll = scrollHeight - innerHeight;
  if (maxScroll <= 0) return 0;
  return clamp(scrollY / maxScroll, 0, 1);
}

/**
 * Clamps carousel index safely within [0, length - 1].
 */
export function clampCarouselIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  if (index < 0) return 0;
  if (index >= length) return length - 1;
  return index;
}

export type TurnaroundPhase = 'chaos' | 'connecting' | 'flow';

export interface TurnaroundCycleState {
  phase: TurnaroundPhase;
  phaseIndex: 0 | 1 | 2;
  /** 0 = scattered chaos, 1 = organized connected system */
  organization: number;
  /** 0 -> 1 progress within the currently active phase */
  phaseProgress: number;
  /** 0 -> 1 progress of the travelling data pulse during the flow phase */
  pulseProgress: number;
}

function easeInOutCubic(t: number): number {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

/**
 * Maps a normalized loop clock t in [0, 1) to a continuous 3-phase animation:
 * - [0.00, 0.24): chaos (scattered drifting elements)
 * - [0.24, 0.56): connecting (ARVO core pulls everything smoothly into order)
 * - [0.56, 0.90): flow (connected system with glowing pulse travelling end-to-end)
 * - [0.90, 1.00): smooth dissolve back to chaos for a seamless loop
 */
export function computeTurnaroundCycleState(rawT: number): TurnaroundCycleState {
  const t = Number.isFinite(rawT) ? ((rawT % 1) + 1) % 1 : 0;

  if (t < 0.24) {
    return {
      phase: 'chaos',
      phaseIndex: 0,
      organization: 0,
      phaseProgress: t / 0.24,
      pulseProgress: 0,
    };
  }

  if (t < 0.56) {
    const local = (t - 0.24) / 0.32;
    return {
      phase: 'connecting',
      phaseIndex: 1,
      organization: easeInOutCubic(local),
      phaseProgress: local,
      pulseProgress: 0,
    };
  }

  if (t < 0.9) {
    const local = (t - 0.56) / 0.34;
    return {
      phase: 'flow',
      phaseIndex: 2,
      organization: 1,
      phaseProgress: local,
      pulseProgress: local,
    };
  }

  const dissolve = (t - 0.9) / 0.1;
  return {
    phase: 'chaos',
    phaseIndex: 0,
    organization: 1 - easeInOutCubic(dissolve),
    phaseProgress: 0,
    pulseProgress: 0,
  };
}

