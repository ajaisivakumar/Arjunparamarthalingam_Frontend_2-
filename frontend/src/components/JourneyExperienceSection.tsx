import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CountUpNumber } from './CountUpNumber';
import { SectionHeading } from './SectionHeading';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { hideFailedImage, showLoadedImage } from '../utils/imageFallback';

const JOURNEY_BG_IMAGES = [
  {
    src: '/images/qualifications/doctoral-convocation.webp',
    mobileSrc: '/images/qualifications/convocation-mobile.jpg',
    objectPosition: 'object-[52%_12%] lg:object-top',
  },
  {
    src: '/images/qualifications/academic-recognition-stage.webp',
    mobileSrc: '/images/qualifications/convocation-mobile-crop.jpg',
    objectPosition: 'object-[52%_40%] lg:object-top',
  },
];

interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  subtitle: string;
  organization: string;
  badge?: string;
}

interface StagedTimelineColumnProps {
  items: TimelineEntry[];
  showLines: boolean;
  showItems: boolean;
  slideDirection: 'left' | 'right';
}

function StagedTimelineColumn({
  items,
  showLines,
  showItems,
  slideDirection,
}: StagedTimelineColumnProps) {
  const hiddenShift = slideDirection === 'left' ? '-translate-x-6' : 'translate-x-6';

  return (
    <div className="relative pl-5">
      {/* Vertical timeline spine that draws down first when scrolling */}
      <span
        aria-hidden="true"
        className={`absolute bottom-1 left-0 top-1 w-[2px] origin-top bg-text/40 transition-transform duration-500 ease-out ${
          showLines ? 'scale-y-100' : 'scale-y-0'
        }`}
      />

      <ol className="relative space-y-2">
        {items.map((item, idx) => (
          <li key={item.id} className="relative">
            <span
              aria-hidden="true"
              style={{ transitionDelay: showLines ? `${idx * 65}ms` : '0ms' }}
              className={`absolute -left-[24px] top-2.5 h-2.5 w-2.5 rounded-full border-2 border-primary bg-white transition-all duration-400 ${
                showLines ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
              }`}
            />
            <div
              style={{ transitionDelay: showItems ? `${idx * 95}ms` : '0ms' }}
              className={`editorial-card bg-white/90 px-3.5 py-2 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                showItems
                  ? 'translate-x-0 translate-y-0 opacity-100'
                  : `${hiddenShift} translate-y-2 opacity-0`
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-text/72 tabular-nums">
                  {item.period}
                </span>
                {item.badge && (
                  <span className="rounded-full border border-border bg-light-blue px-2 py-0.5 text-[10px] font-semibold text-text">
                    {item.badge}
                  </span>
                )}
              </div>
              <h3 className="mt-0.5 font-serif-editorial text-lg leading-tight text-text sm:text-xl">
                {item.title}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-text/88">{item.subtitle}</p>
              <p className="text-[11px] text-text/72">{item.organization}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function JourneyExperienceSection() {
  const { records, counts } = usePortfolioData();
  const reducedMotion = useReducedMotion();
  const outerRef = useRef<HTMLElement | null>(null);
  // Discrete stages only: 0 = image only, 1 = two vertical lines + headings, 2 = cards cascade in
  const [stage, setStage] = useState<0 | 1 | 2>(reducedMotion ? 2 : 0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || !isVisible || JOURNEY_BG_IMAGES.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % JOURNEY_BG_IMAGES.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [reducedMotion, isVisible]);

  useEffect(() => {
    const el = outerRef.current;
    if (!el || reducedMotion) {
      setStage(2);
      return;
    }

    let rafId = 0;
    const computeStage = () => {
      rafId = 0;
      const node = outerRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      if (window.innerWidth < 1024) {
        const vh = Math.max(1, window.innerHeight);
        const nextStage: 0 | 1 | 2 =
          rect.top <= vh * 0.24 ? 2 : rect.top <= vh * 0.48 ? 1 : 0;
        setStage((prev) => (prev === nextStage ? prev : nextStage));
        return;
      }
      const stickyViewHeight = Math.max(1, window.innerHeight - 64);
      const travelSpan = Math.max(1, rect.height - stickyViewHeight);
      const scrolledIn = 64 - rect.top;
      const p = Math.min(1, Math.max(0, scrolledIn / travelSpan));
      const nextStage: 0 | 1 | 2 = p >= 0.3 ? 2 : p >= 0.06 ? 1 : 0;
      setStage((prev) => (prev === nextStage ? prev : nextStage));
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(computeStage);
      }
    };

    computeStage();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [reducedMotion]);

  const showLines = stage >= 1;
  const showItems = stage >= 2;
  const bgOpacity = stage === 2 ? 0.55 : stage === 1 ? 0.78 : 0.92;

  const qualificationItems: TimelineEntry[] = records.qualifications.slice(0, 3).map((rec) => ({
    id: rec.id,
    period: rec.data.passingMonthYear,
    title: `${rec.data.degree} — ${rec.data.specialization}`,
    subtitle: rec.data.institution,
    organization: rec.data.universityOrBoard,
    badge:
      rec.data.classification && rec.data.classification !== '-'
        ? rec.data.classification
        : undefined,
  }));

  const experienceItems: TimelineEntry[] = records.experience.map((rec) => ({
    id: rec.id,
    period: `${rec.data.from} — ${rec.data.to}`,
    title: rec.data.designation,
    subtitle: rec.data.institution,
    organization: rec.data.university,
    badge: rec.data.to === 'Till Date' ? 'Current' : undefined,
  }));

  return (
    <section
      ref={outerRef}
      className="relative overflow-x-clip border-t-[4px] border-primary bg-light-blue min-h-[125dvh] lg:min-h-0 lg:h-[132dvh]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 select-none"
      >
        <div className="sticky top-16 h-[calc(100dvh-4rem)] w-full overflow-hidden">
          {JOURNEY_BG_IMAGES.map((img, i) => {
            const isActive = i === activeIndex;
            return (
              <picture key={img.src} className="contents">
                {img.mobileSrc && (
                  <source media="(max-width: 1023px)" srcSet={img.mobileSrc} />
                )}
                <img
                  src={img.src}
                  alt=""
                  loading="eager"
                  decoding="async"
                  onError={(event) => hideFailedImage(event.currentTarget)}
                  onLoad={(event) => showLoadedImage(event.currentTarget)}
                  style={{ opacity: isActive ? bgOpacity : 0 }}
                  className={`absolute inset-0 h-full w-full object-cover ${img.objectPosition} transition-opacity duration-1000`}
                />
              </picture>
            );
          })}
        </div>
      </div>

      <div className="relative z-10 flex min-h-[calc(100dvh-4rem)] flex-col justify-center pt-[40dvh] pb-10 sm:pt-[42dvh] sm:pb-12 lg:sticky lg:top-16 lg:h-[calc(100dvh-4rem)] lg:overflow-hidden lg:py-4">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
            <div>
              <div
                className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  showLines ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
              >
                <SectionHeading
                  index="05"
                  eyebrow="Academic Pedigree"
                  title="Academic"
                  italicAccent="Journey"
                  compact
                />
              </div>

              <StagedTimelineColumn
                items={qualificationItems}
                showLines={showLines}
                showItems={showItems}
                slideDirection="left"
              />

              <div
                style={{ transitionDelay: showItems ? '280ms' : '0ms' }}
                className={`transition-[opacity,transform] duration-500 ${
                  showItems ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
                }`}
              >
                <Link
                  to="/education"
                  className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/88 px-3.5 py-1.5 text-xs font-semibold text-text hover:underline"
                >
                  <span>
                    Inspect Complete Qualifications (
                    <CountUpNumber value={counts.qualifications} />) &amp; Ph.D. Thesis
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div>
              <div
                className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  showLines ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
              >
                <SectionHeading
                  index="06"
                  eyebrow="Academic Appointments"
                  title="Professional"
                  italicAccent="Experience"
                  compact
                />
              </div>

              <StagedTimelineColumn
                items={experienceItems}
                showLines={showLines}
                showItems={showItems}
                slideDirection="right"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
