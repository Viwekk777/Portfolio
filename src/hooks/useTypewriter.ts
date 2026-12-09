import { useEffect, useState } from 'react';

export interface UseTypewriterOptions {
  speed?: number;
  delay?: number;
  disabled?: boolean;
}

export interface UseTypewriterResult {
  displayedText: string;
  isTyping: boolean;
  isComplete: boolean;
}

export function useTypewriter(
  text: string,
  options: UseTypewriterOptions = {}
): UseTypewriterResult {
  const { speed = 38, delay = 600, disabled = false } = options;

  const [charIndex, setCharIndex] = useState<number>(() => (disabled ? text.length : 0));
  const [hasStarted, setHasStarted] = useState<boolean>(() => disabled);

  useEffect(() => {
    if (disabled) {
      setCharIndex(text.length);
      setHasStarted(true);
      return;
    }

    setCharIndex(0);
    setHasStarted(false);

    let intervalId: ReturnType<typeof setInterval> | null = null;

    const delayTimer = setTimeout(() => {
      setHasStarted(true);
      intervalId = setInterval(() => {
        setCharIndex((prev) => {
          const next = prev + 1;
          if (next >= text.length) {
            if (intervalId !== null) {
              clearInterval(intervalId);
              intervalId = null;
            }
            return text.length;
          }
          return next;
        });
      }, speed);
    }, delay);

    return () => {
      clearTimeout(delayTimer);
      if (intervalId !== null) {
        clearInterval(intervalId);
      }
    };
  }, [text, speed, delay, disabled]);

  const isComplete = charIndex >= text.length;
  const isTyping = hasStarted && !isComplete;

  return {
    displayedText: text.slice(0, charIndex),
    isTyping,
    isComplete,
  };
}
