import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export type ScrollRevealVariant =
  | 'fade-up'
  | 'fade-down'
  | 'slide-left'
  | 'slide-right'
  | 'zoom-rise'
  | 'pop-in'
  | 'drift-diagonal';

interface ScrollRevealProps {
  children: ReactNode;
  variant?: ScrollRevealVariant;
  delayMs?: number;
  className?: string;
}

const HIDDEN_CLASSES: Record<ScrollRevealVariant, string> = {
  'fade-up': 'translate-y-7 opacity-0',
  'fade-down': '-translate-y-5 opacity-0',
  'slide-left': '-translate-x-8 opacity-0',
  'slide-right': 'translate-x-8 opacity-0',
  'zoom-rise': 'translate-y-4 scale-[0.93] opacity-0',
  'pop-in': 'scale-[0.88] opacity-0',
  'drift-diagonal': 'translate-y-5 translate-x-4 scale-[0.97] opacity-0',
};

const VISIBLE_CLASSES = 'translate-x-0 translate-y-0 scale-100 opacity-100';

export function ScrollReveal({
  children,
  variant = 'fade-up',
  delayMs = 0,
  className = '',
}: ScrollRevealProps) {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState<boolean>(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setShown(true);
      return;
    }

    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }

    let rafId = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          rafId = window.requestAnimationFrame(() => {
            setShown(true);
          });
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [reducedMotion]);

  const timingFn =
    variant === 'pop-in'
      ? 'ease-[cubic-bezier(0.34,1.35,0.64,1)]'
      : 'ease-[cubic-bezier(0.22,1,0.36,1)]';

  return (
    <div
      ref={ref}
      style={reducedMotion ? undefined : { transitionDelay: `${delayMs}ms` }}
      className={`transition-[opacity,transform] duration-[680ms] ${timingFn} ${
        shown ? VISIBLE_CLASSES : HIDDEN_CLASSES[variant]
      } ${className}`.trim()}
    >
      {children}
    </div>
  );
}
