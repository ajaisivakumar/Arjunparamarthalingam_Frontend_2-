import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface CountUpNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  delayMs?: number;
  trigger?: boolean;
  className?: string;
}

export function CountUpNumber({
  value,
  prefix = '',
  suffix = '',
  durationMs = 1200,
  delayMs = 0,
  trigger = true,
  className = '',
}: CountUpNumberProps) {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const [inView, setInView] = useState(false);
  const [display, setDisplay] = useState<number>(reducedMotion ? value : 0);

  useEffect(() => {
    if (reducedMotion) {
      setDisplay(value);
      setInView(true);
      return;
    }

    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -20px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  useEffect(() => {
    if (!inView || !trigger || reducedMotion) {
      if (reducedMotion) setDisplay(value);
      return;
    }

    if (value <= 0) {
      setDisplay(0);
      return;
    }

    let rafId = 0;
    let delayTimer = 0;

    const startAnimation = () => {
      const start = performance.now();
      const step = (now: number) => {
        const elapsed = now - start;
        const t = Math.min(1, elapsed / durationMs);
        // Ease-out cubic for natural deceleration onto target number
        const eased = 1 - Math.pow(1 - t, 3);
        setDisplay(Math.round(value * eased));
        if (t < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          setDisplay(value);
        }
      };
      rafId = window.requestAnimationFrame(step);
    };

    if (delayMs > 0) {
      delayTimer = window.setTimeout(startAnimation, delayMs);
    } else {
      startAnimation();
    }

    return () => {
      window.clearTimeout(delayTimer);
      window.cancelAnimationFrame(rafId);
    };
  }, [inView, trigger, value, durationMs, delayMs, reducedMotion]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`.trim()}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
