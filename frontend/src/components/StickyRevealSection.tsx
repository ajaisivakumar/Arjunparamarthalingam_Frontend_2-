import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { hideFailedImage, showLoadedImage } from '../utils/imageFallback';
import type { BackgroundImageItem } from './SectionBackground';

interface StickyRevealSectionProps {
  images: BackgroundImageItem[];
  tint?: 'snow' | 'icy';
  borderClassName?: string;
  defaultObjectPosition?: string;
  children: (revealed: boolean) => ReactNode;
}

export function StickyRevealSection({
  images,
  tint = 'snow',
  borderClassName = '',
  defaultObjectPosition = 'object-top',
  children,
}: StickyRevealSectionProps) {
  const reducedMotion = useReducedMotion();
  const outerRef = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState<boolean>(reducedMotion);
  const [isVisible, setIsVisible] = useState(false);
  const [activeBgIndex, setActiveBgIndex] = useState(0);

  const count = images.length;

  useEffect(() => {
    setActiveBgIndex(0);
  }, [count]);

  useEffect(() => {
    if (count <= 1 || reducedMotion || !isVisible) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setActiveBgIndex((prev) => (prev + 1) % count);
      }
    }, 3800);
    return () => window.clearInterval(timer);
  }, [count, reducedMotion, isVisible]);

  useEffect(() => {
    const el = outerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.01 }
    );
    io.observe(el);

    if (reducedMotion) {
      setRevealed(true);
      return () => io.disconnect();
    }

    let rafId = 0;
    const compute = () => {
      rafId = 0;
      const node = outerRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      if (window.innerWidth < 1024) {
        const triggerY = window.innerHeight * 0.38;
        const next = rect.top <= triggerY;
        setRevealed((prev) => (prev === next ? prev : next));
        return;
      }
      const stickyViewHeight = Math.max(1, window.innerHeight - 64);
      const travelSpan = Math.max(1, rect.height - stickyViewHeight);
      const scrolledIn = 64 - rect.top;
      const p = Math.min(1, Math.max(0, scrolledIn / travelSpan));
      const next = p >= 0.14;
      setRevealed((prev) => (prev === next ? prev : next));
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(compute);
      }
    };

    compute();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      io.disconnect();
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [reducedMotion]);

  const currentBg = count > 0 ? images[activeBgIndex % count] : null;
  const posClass = currentBg?.objectPosition || defaultObjectPosition;

  return (
    <section
      ref={outerRef}
      className={`relative overflow-x-clip ${tint === 'icy' ? 'bg-light-blue' : 'bg-white'} ${borderClassName} min-h-[122dvh] lg:min-h-0 lg:h-[132dvh]`}
    >
      {currentBg && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 select-none"
        >
          <div className="sticky top-16 h-[calc(100dvh-4rem)] w-full overflow-hidden">
            <picture className="contents">
              {currentBg.desktopSrc && (
                <source media="(min-width: 1024px)" srcSet={currentBg.desktopSrc} />
              )}
              {currentBg.mobileSrc && (
                <source media="(max-width: 1023px)" srcSet={currentBg.mobileSrc} />
              )}
              <img
                key={currentBg.src}
                src={currentBg.src}
                alt=""
                loading="eager"
                decoding="async"
                onError={(event) => hideFailedImage(event.currentTarget)}
                onLoad={(event) => showLoadedImage(event.currentTarget)}
                style={{ opacity: revealed ? 0.55 : 0.92 }}
                className={`h-full w-full object-cover transition-opacity duration-500 ${posClass} ${
                  currentBg.desktopSrc ? 'research-frontiers-desktop-image' : ''
                }`}
              />
            </picture>
          </div>
        </div>
      )}

      <div className="relative z-10 flex min-h-[calc(100dvh-4rem)] flex-col justify-center pt-[40dvh] pb-10 sm:pt-[42dvh] sm:pb-12 lg:sticky lg:top-16 lg:h-[calc(100dvh-4rem)] lg:overflow-hidden lg:py-4">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          {children(revealed)}
        </div>
      </div>
    </section>
  );
}
