import { useCallback, useEffect, useRef, useState } from 'react';
import {
  canDispatchSeek,
  computeNextScrubTime,
  DEFAULT_SCRUB_SENSITIVITY,
} from '../utils/videoScrub';

export interface UseVideoScrubOptions {
  sensitivity?: number;
  disabled?: boolean;
}

export function useVideoScrub(options: UseVideoScrubOptions = {}) {
  const { sensitivity = DEFAULT_SCRUB_SENSITIVITY, disabled = false } = options;

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const lastMouseXRef = useRef<number | null>(null);
  const virtualTimeRef = useRef<number>(0);
  const isSeekingRef = useRef<boolean>(false);
  const pendingTargetTimeRef = useRef<number | null>(null);
  const hasLoadedMetadataRef = useRef<boolean>(false);

  const [hasError, setHasError] = useState<boolean>(false);
  const [isReady, setIsReady] = useState<boolean>(false);

  const executeSeek = useCallback((targetTime: number) => {
    const video = videoRef.current;
    if (!video || !hasLoadedMetadataRef.current) return;

    isSeekingRef.current = true;
    virtualTimeRef.current = targetTime;
    try {
      video.currentTime = targetTime;
    } catch {
      isSeekingRef.current = false;
    }
  }, []);

  const handleLoadedMetadata = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    hasLoadedMetadataRef.current = true;
    setIsReady(true);
    setHasError(false);

    // Pause explicitly (no autoplay) and anchor at initial frame.
    video.pause();
    const initialTime = video.duration > 0.2 ? 0.05 : 0;
    virtualTimeRef.current = initialTime;
    try {
      video.currentTime = initialTime;
    } catch {
      // Ignore if browser restricts immediate seek before first frame.
    }
  }, []);

  const handleSeeked = useCallback(() => {
    isSeekingRef.current = false;
    const queuedTime = pendingTargetTimeRef.current;
    if (queuedTime !== null) {
      pendingTargetTimeRef.current = null;
      const video = videoRef.current;
      if (video && Math.abs(video.currentTime - queuedTime) > 0.015) {
        executeSeek(queuedTime);
      }
    }
  }, [executeSeek]);

  const handleError = useCallback(() => {
    setHasError(true);
    setIsReady(false);
  }, []);

  useEffect(() => {
    if (disabled || hasError) {
      return;
    }

    const handleMouseMove = (event: MouseEvent) => {
      const video = videoRef.current;
      if (!video || !hasLoadedMetadataRef.current || !Number.isFinite(video.duration)) {
        return;
      }

      if (lastMouseXRef.current === null) {
        lastMouseXRef.current = event.clientX;
        return;
      }

      const deltaX = event.clientX - lastMouseXRef.current;
      lastMouseXRef.current = event.clientX;

      if (deltaX === 0) return;

      const baseTime = virtualTimeRef.current;
      const nextTime = computeNextScrubTime({
        currentTime: baseTime,
        deltaX,
        viewportWidth: window.innerWidth || 1440,
        duration: video.duration,
        sensitivity,
      });

      virtualTimeRef.current = nextTime;

      if (
        canDispatchSeek({
          isSeeking: isSeekingRef.current,
          hasLoadedMetadata: hasLoadedMetadataRef.current,
          prefersReducedMotion: disabled,
          deltaX,
        })
      ) {
        executeSeek(nextTime);
      } else if (isSeekingRef.current) {
        pendingTargetTimeRef.current = nextTime;
      }
    };

    const handleMouseLeave = () => {
      lastMouseXRef.current = null;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      lastMouseXRef.current = null;
      pendingTargetTimeRef.current = null;
    };
  }, [disabled, hasError, sensitivity, executeSeek]);

  return {
    videoRef,
    isReady,
    hasError,
    handleLoadedMetadata,
    handleSeeked,
    handleError,
  };
}
