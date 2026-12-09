export interface ScrubComputeInput {
  currentTime: number;
  deltaX: number;
  viewportWidth: number;
  duration: number;
  sensitivity?: number;
}

export const DEFAULT_SCRUB_SENSITIVITY = 0.8;

/**
 * Clamps a numeric time value cleanly within [min, max].
 */
export function clampTime(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  if (!Number.isFinite(max) || max <= min) return min;
  return Math.min(Math.max(value, min), max);
}

/**
 * Computes the next clamped video timestamp from a horizontal mouse delta.
 */
export function computeNextScrubTime({
  currentTime,
  deltaX,
  viewportWidth,
  duration,
  sensitivity = DEFAULT_SCRUB_SENSITIVITY,
}: ScrubComputeInput): number {
  if (!Number.isFinite(duration) || duration <= 0) {
    return 0;
  }
  if (!Number.isFinite(deltaX) || deltaX === 0) {
    return clampTime(currentTime, 0, duration);
  }
  const safeWidth = Math.max(viewportWidth, 1);
  const timeOffset = (deltaX / safeWidth) * duration * sensitivity;
  return clampTime(currentTime + timeOffset, 0, duration);
}

export interface SeekGateInput {
  isSeeking: boolean;
  hasLoadedMetadata: boolean;
  prefersReducedMotion: boolean;
  deltaX: number;
}

/**
 * Determines whether a new seek request can be dispatched immediately.
 */
export function canDispatchSeek({
  isSeeking,
  hasLoadedMetadata,
  prefersReducedMotion,
  deltaX,
}: SeekGateInput): boolean {
  if (prefersReducedMotion || !hasLoadedMetadata || isSeeking) {
    return false;
  }
  return Number.isFinite(deltaX) && Math.abs(deltaX) > 0;
}
