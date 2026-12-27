import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  clamp,
  lerpEased,
  computeSectionScrollProgress,
  computeDocumentScrollProgress,
  clampCarouselIndex,
  computeTurnaroundCycleState,
} from './arvoLogic';

test('buildWhatsAppUrl formats ARVO number and encodes text', () => {
  const url = buildWhatsAppUrl('Qual problema vamos resolver?');
  assert.equal(
    url,
    'https://wa.me/5598988540550?text=Qual%20problema%20vamos%20resolver%3F',
  );
});

test('clamp restricts out-of-bounds and NaN values', () => {
  assert.equal(clamp(-0.5, 0, 1), 0);
  assert.equal(clamp(1.8, 0, 1), 1);
  assert.equal(clamp(0.4, 0, 1), 0.4);
  assert.equal(clamp(Number.NaN, 0, 1), 0);
});

test('lerpEased reaches exact endpoints and eases smoothly mid-range', () => {
  assert.equal(lerpEased(-30, 30, 0), -30);
  assert.equal(lerpEased(-30, 30, 1), 30);
  const mid = lerpEased(0, 100, 0.5);
  assert.ok(mid > 50 && mid < 100);
});

test('computeSectionScrollProgress transitions cleanly from 0 to 1', () => {
  assert.equal(computeSectionScrollProgress(900, 500, 900), 0);
  const mid = computeSectionScrollProgress(450, 500, 900);
  assert.ok(mid > 0.3 && mid < 0.8);
  assert.equal(computeSectionScrollProgress(0, 500, 900), 1);
});

test('computeDocumentScrollProgress handles top, middle, bottom, and non-scrollable docs', () => {
  assert.equal(computeDocumentScrollProgress(0, 3000, 900), 0);
  assert.equal(computeDocumentScrollProgress(1050, 3000, 900), 0.5);
  assert.equal(computeDocumentScrollProgress(2500, 3000, 900), 1);
  assert.equal(computeDocumentScrollProgress(0, 800, 900), 0);
});

test('clampCarouselIndex keeps index within valid range', () => {
  assert.equal(clampCarouselIndex(-2, 3), 0);
  assert.equal(clampCarouselIndex(2, 3), 2);
  assert.equal(clampCarouselIndex(9, 3), 2);
  assert.equal(clampCarouselIndex(0, 0), 0);
});

test('computeTurnaroundCycleState transitions smoothly across chaos, connecting, flow, and dissolve', () => {
  const chaos = computeTurnaroundCycleState(0.1);
  assert.equal(chaos.phase, 'chaos');
  assert.equal(chaos.organization, 0);
  assert.equal(chaos.pulseProgress, 0);

  const midConnect = computeTurnaroundCycleState(0.4);
  assert.equal(midConnect.phase, 'connecting');
  assert.ok(midConnect.organization > 0.4 && midConnect.organization < 0.6);

  const flow = computeTurnaroundCycleState(0.73);
  assert.equal(flow.phase, 'flow');
  assert.equal(flow.organization, 1);
  assert.ok(flow.pulseProgress > 0.4 && flow.pulseProgress < 0.6);

  const dissolve = computeTurnaroundCycleState(0.95);
  assert.equal(dissolve.phase, 'chaos');
  assert.ok(dissolve.organization > 0.2 && dissolve.organization < 0.8);
});
