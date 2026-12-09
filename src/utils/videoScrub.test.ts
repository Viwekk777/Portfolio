import test from 'node:test';
import assert from 'node:assert/strict';
import {
  canDispatchSeek,
  clampTime,
  computeNextScrubTime,
  DEFAULT_SCRUB_SENSITIVITY,
} from './videoScrub';

test('clampTime bounds values within [min, max]', () => {
  assert.equal(clampTime(-3, 0, 10), 0);
  assert.equal(clampTime(15, 0, 10), 10);
  assert.equal(clampTime(4.5, 0, 10), 4.5);
  assert.equal(clampTime(Number.NaN, 0, 10), 0);
});

test('computeNextScrubTime calculates forward and backward offset using 0.8 sensitivity', () => {
  assert.equal(DEFAULT_SCRUB_SENSITIVITY, 0.8);

  const forward = computeNextScrubTime({
    currentTime: 2,
    deltaX: 180,
    viewportWidth: 1440,
    duration: 10,
    sensitivity: 0.8,
  });
  // (180 / 1440) * 10 * 0.8 = 1.0 => 2 + 1.0 = 3.0
  assert.equal(Number(forward.toFixed(4)), 3);

  const backward = computeNextScrubTime({
    currentTime: 2,
    deltaX: -360,
    viewportWidth: 1440,
    duration: 10,
    sensitivity: 0.8,
  });
  // (-360 / 1440) * 10 * 0.8 = -2.0 => 2 - 2 = 0
  assert.equal(Number(backward.toFixed(4)), 0);
});

test('computeNextScrubTime clamps cleanly at 0 and video duration', () => {
  const clampedStart = computeNextScrubTime({
    currentTime: 0.2,
    deltaX: -1000,
    viewportWidth: 1000,
    duration: 8,
  });
  assert.equal(clampedStart, 0);

  const clampedEnd = computeNextScrubTime({
    currentTime: 7.5,
    deltaX: 1000,
    viewportWidth: 1000,
    duration: 8,
  });
  assert.equal(clampedEnd, 8);
});

test('canDispatchSeek gates excessive seeks, reduced motion, and unloaded metadata', () => {
  assert.equal(
    canDispatchSeek({
      isSeeking: false,
      hasLoadedMetadata: true,
      prefersReducedMotion: false,
      deltaX: 12,
    }),
    true
  );

  assert.equal(
    canDispatchSeek({
      isSeeking: true,
      hasLoadedMetadata: true,
      prefersReducedMotion: false,
      deltaX: 12,
    }),
    false
  );

  assert.equal(
    canDispatchSeek({
      isSeeking: false,
      hasLoadedMetadata: false,
      prefersReducedMotion: false,
      deltaX: 12,
    }),
    false
  );

  assert.equal(
    canDispatchSeek({
      isSeeking: false,
      hasLoadedMetadata: true,
      prefersReducedMotion: true,
      deltaX: 12,
    }),
    false
  );
});
