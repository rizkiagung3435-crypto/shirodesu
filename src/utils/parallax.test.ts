import test from 'node:test';
import assert from 'node:assert/strict';
import { getParallaxRange, getProjectColumnParallaxRange } from './parallax';

test('getProjectColumnParallaxRange alternates depth on desktop and avoids mobile collision', () => {
  assert.deepEqual(getProjectColumnParallaxRange(0, true, false), [22, -22]);
  assert.deepEqual(getProjectColumnParallaxRange(1, true, false), [-18, 18]);
  assert.deepEqual(getProjectColumnParallaxRange(2, true, false), [22, -22]);

  // Mobile single-column layout must stay [0, 0] to prevent vertical overlap
  assert.deepEqual(getProjectColumnParallaxRange(0, false, false), [0, 0]);
  assert.deepEqual(getProjectColumnParallaxRange(1, false, false), [0, 0]);

  // Reduced motion disables scroll parallax
  assert.deepEqual(getProjectColumnParallaxRange(0, true, true), [0, 0]);
});

test('getParallaxRange respects reduced motion preference', () => {
  assert.deepEqual(getParallaxRange(24, -24, false), [24, -24]);
  assert.deepEqual(getParallaxRange(24, -24, true), [0, 0]);
});
