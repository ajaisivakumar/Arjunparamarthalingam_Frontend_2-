import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { hideFailedImage, showLoadedImage } from '../utils/imageFallback';

export interface BackgroundImageItem {
  src: string;
  desktopSrc?: string;
  mobileSrc?: string;
  alt?: string;
  orientation?: 'portrait' | 'landscape' | 'square';
  objectPosition?: string;
}

interface SectionBackgroundProps {
  id?: string;
  images: BackgroundImageItem[];
  children: ReactNode;
  className?: string;
  intervalMs?: number;
  tint?: 'snow' | 'icy';
  imageOpacity?: number;
  objectPositionClass?: string;
  imageClassName?: string;
  fullViewport?: boolean | 'exact';
  stickyBackground?: boolean;
}

export function SectionBackground({
  id,
  images,
  children,
  className = '',
  intervalMs = 3800,
  tint = 'snow',
  imageOpacity = 0.55,
  objectPositionClass,
  imageClassName = '',
  fullViewport = true,
  stickyBackground = false,
}: SectionBackgroundProps) {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  const count = images.length;

  useEffect(() => {
    setActiveIndex(0);
  }, [count]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (count <= 1 || reducedMotion || !isVisible) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setActiveIndex((prev) => (prev + 1) % count);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [count, intervalMs, reducedMotion, isVisible]);

  const current = count > 0 ? images[activeIndex % count] : null;
  const posClass =
    objectPositionClass ||
    current?.objectPosition ||
    (current?.orientation === 'portrait' ? 'object-top' : 'object-center');

  const viewportClasses =
    fullViewport === 'exact'
      ? 'min-h-[calc(100dvh-4rem)] lg:h-[calc(100dvh-4rem)] flex flex-col justify-center'
      : fullViewport
        ? 'lg:min-h-[calc(100dvh-4rem)] lg:flex lg:flex-col lg:justify-center'
        : '';

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`relative ${stickyBackground ? 'overflow-x-clip' : 'overflow-hidden'} ${viewportClasses} ${
        tint === 'icy' ? 'bg-light-blue' : 'bg-white'
      } ${className}`}
    >
      {current && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 select-none"
        >
          <div className={stickyBackground ? 'sticky top-16 h-[calc(100dvh-4rem)] w-full overflow-hidden' : 'h-full w-full'}>
            <picture className="contents">
              {current.mobileSrc && (
                <source media="(max-width: 1023px)" srcSet={current.mobileSrc} />
              )}
              <img
                key={current.src}
                src={current.src}
                alt=""
                loading="eager"
                decoding="async"
                onError={(event) => hideFailedImage(event.currentTarget)}
                onLoad={(event) => showLoadedImage(event.currentTarget)}
                style={{ opacity: imageOpacity }}
                className={`h-full w-full object-cover transition-opacity duration-700 ${posClass} ${imageClassName}`}
              />
            </picture>
          </div>
        </div>
      )}

      <div className="relative z-10 w-full">{children}</div>
    </section>
  );
}
