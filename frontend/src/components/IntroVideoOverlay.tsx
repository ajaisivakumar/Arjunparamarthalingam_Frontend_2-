import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import TechText from './TechText';

const READY_WATCHDOG_MS = 1800;
const AUTO_EXIT_MS = 6400;
const HARD_DEADLINE_MS = 7400;

let introShownThisPageLoad = false;

interface BoundaryProps {
  children: ReactNode;
  onError: () => void;
}

interface BoundaryState {
  failed: boolean;
}

class TechTextErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { failed: false };

  static getDerivedStateFromError(): BoundaryState {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

interface IntroVideoOverlayProps {
  disabled?: boolean;
}

export function IntroVideoOverlay({ disabled = false }: IntroVideoOverlayProps) {
  const [visible, setVisible] = useState<boolean>(() => {
    if (disabled || typeof window === 'undefined') return false;
    return !introShownThisPageLoad;
  });
  const [closing, setClosing] = useState(false);
  const readyRef = useRef(false);
  const dismissedRef = useRef(false);

  const markSeen = () => {
    introShownThisPageLoad = true;
  };

  const dismissImmediately = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    markSeen();
    setVisible(false);
  }, []);

  const dismissSmoothly = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    markSeen();
    setClosing(true);
    window.setTimeout(() => {
      setVisible(false);
    }, 400);
  }, []);

  const handleReady = useCallback(() => {
    readyRef.current = true;
  }, []);

  useEffect(() => {
    if (disabled && visible) {
      setVisible(false);
    }
  }, [disabled, visible]);

  useEffect(() => {
    if (!visible) return;

    const startedAt = Date.now();
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dismissImmediately();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    // Failsafe 1: if TechText fails to render a canvas frame within 1.2s, enter site immediately
    const watchdogTimer = window.setTimeout(() => {
      if (!readyRef.current) {
        dismissImmediately();
      }
    }, READY_WATCHDOG_MS);

    // Normal completion exit after typing + letter-by-letter scan
    const autoTimer = window.setTimeout(() => {
      dismissSmoothly();
    }, reducedMotion ? 1100 : AUTO_EXIT_MS);

    // Failsafe 2: hard wall-clock ceiling so throttled/backgrounded tabs never hang
    const hardTimer = window.setInterval(() => {
      if (Date.now() - startedAt >= HARD_DEADLINE_MS) {
        markSeen();
        setVisible(false);
      }
    }, 500);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(watchdogTimer);
      window.clearTimeout(autoTimer);
      window.clearInterval(hardTimer);
    };
  }, [visible, dismissImmediately, dismissSmoothly]);

  if (!visible || disabled) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Dr. P. Arjun Loading Screen"
      className={`fixed inset-0 z-50 flex items-center justify-center bg-white px-4 text-text transition-opacity duration-400 ${
        closing ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="w-full max-w-5xl">
        <div className="relative h-[260px] w-full sm:h-[380px] md:h-[440px]">
          <TechTextErrorBoundary onError={dismissImmediately}>
            <TechText
              text="Dr.P.Arjun"
              fontFamily="Inter, system-ui, -apple-system, sans-serif"
              fontWeight={600}
              fontSize={165}
              letterSpacing={-0.04}
              color="#FFFFFF"
              accentColor="#FFE100"
              align="center"
              reach={200}
              softness={0.7}
              dashLength={4}
              dashGap={2}
              strokeWidth={1.5}
              lineStyle="dashed"
              reveal="letter"
              specks={15}
              selection
              labels
              draggable
              bounce={0.4}
              sweep
              speed={1.75}
              clickKick
              intro="type"
              introDuration={2.2}
              guides={false}
              onReady={handleReady}
              onError={dismissImmediately}
            />
          </TechTextErrorBoundary>
        </div>
      </div>
    </div>
  );
}
