export function LoadingState({ label = 'Loading academic portfolio records...' }: { label?: string }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" role="status" aria-live="polite">
      <div className="editorial-surface-icy p-8 text-center">
        <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        <p className="mt-4 font-serif-editorial text-2xl text-text">{label}</p>
        <p className="mt-1 text-xs uppercase tracking-[0.2em] text-text/72">
          Connecting to Portfolio Repository
        </p>
      </div>
    </div>
  );
}
