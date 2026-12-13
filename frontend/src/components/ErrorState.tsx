import { RefreshCw } from 'lucide-react';

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <div className="rounded-xl border-2 border-primary bg-light-blue p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text/72">
          Connection Notice
        </p>
        <h2 className="mt-1 font-serif-editorial text-2xl text-text sm:text-3xl">
          Unable to Load Portfolio Content
        </h2>
        <p className="mt-2 text-sm text-text/88">{message}</p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary-dark px-5 py-2.5 text-sm font-semibold text-text transition hover:opacity-90"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>Retry Connection</span>
          </button>
        )}
      </div>
    </div>
  );
}
