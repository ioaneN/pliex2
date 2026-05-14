import { forwardRef, useState, useEffect } from 'react';
import MoveCard from './MoveCard';
import StickFigures from './StickFigures';

/**
 * Three bouncing dots used as the loading indicator on the output panel.
 *
 * @returns {JSX.Element}
 */
function LoadingDots() {
  return (
    <div
      className="flex items-center justify-center gap-2"
      role="status"
      aria-label="Generating choreography"
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="animate-bounce-dot inline-block h-3 w-3 rounded-full"
          style={{
            animationDelay: `${i * 0.16}s`,
            background:
              i === 1
                ? '#7c3aed'
                : i === 2
                  ? '#a93397'
                  : '#c4408c',
          }}
        />
      ))}
    </div>
  );
}

/**
 * Single card in the routine summary stats grid.
 *
 * @param {{ label: string, value: string | number }} props
 * @returns {JSX.Element}
 */
function StatCard({ label, value }) {
  return (
    <div className="flex flex-col items-center justify-center gap-1 rounded-2xl border-hairline border-blush-border bg-blush/60 px-3 py-4 text-center">
      <span className="font-display text-2xl font-semibold leading-none gradient-text sm:text-3xl">
        {value}
      </span>
      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-text">
        {label}
      </span>
    </div>
  );
}

/**
 * Lightweight, self-dismissing toast notification.
 *
 * @param {{ message: string, onDone: () => void }} props
 * @returns {JSX.Element}
 */
function Toast({ message, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2200);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div
      role="status"
      className="animate-fade-in pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border-hairline border-blush-border bg-white px-4 py-2 text-sm font-medium text-dark-text shadow-pink-glow"
    >
      {message}
    </div>
  );
}

/**
 * Renders the result panel. Has three states: empty, loading, result.
 *
 * @param {Object} props
 * @param {boolean} props.isLoading
 * @param {object | null} props.result - Parsed routine response from the API.
 * @param {string | null} props.error - Optional error string.
 * @param {() => void} props.onRegenerate - Re-runs generation with same inputs.
 * @returns {JSX.Element}
 */
function OutputPanelInner(
  { isLoading, result, error, onRegenerate },
  ref,
) {
  const [toast, setToast] = useState(null);

  /**
   * Copies the routine moves to clipboard as a numbered list.
   */
  const handleCopyMoves = async () => {
    if (!result?.moves) return;
    const text = result.moves
      .map(
        (m) =>
          `${m.number}. ${m.name} (${m.counts}) — ${m.description} [${m.bodyFocus}]`,
      )
      .join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setToast('Moves copied to clipboard');
    } catch {
      setToast('Could not copy. Try again.');
    }
  };

  return (
    <div
      ref={ref}
      className="pliex-card animate-fade-in flex min-h-[480px] flex-col p-6 sm:p-8 lg:min-h-full"
      aria-live="polite"
    >
      {/* Empty state */}
      {!isLoading && !result && !error && (
        <div className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
          <StickFigures />
          <p className="max-w-xs text-sm font-light text-muted-text">
            Your routine will appear here. Set the vibe, pick a style, then hit
            generate.
          </p>
        </div>
      )}

      {/* Loading state */}
      {isLoading && (
        <div className="flex flex-1 flex-col items-center justify-center gap-6">
          <LoadingDots />
          <p className="font-display text-lg italic text-muted-text">
            Choreographing your moment...
          </p>
        </div>
      )}

      {/* Error state (only when no result yet) */}
      {!isLoading && error && !result && (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
          <div className="rounded-full bg-pink-brand/10 px-4 py-2 text-sm font-medium text-pink-brand">
            Something went wrong
          </div>
          <p className="max-w-sm text-sm font-light text-muted-text">{error}</p>
        </div>
      )}

      {/* Result state */}
      {!isLoading && result && (
        <div className="animate-slide-up flex flex-col gap-6">
          <header className="flex flex-col gap-2">
            <h2 className="font-display text-2xl font-semibold leading-tight text-dark-text">
              {result.title}
            </h2>

            {result.style && (
              <span className="text-sm font-light italic text-muted-text">
                {result.style}
              </span>
            )}
          </header>

          {/* Routine summary stats */}
          <section
            className="grid grid-cols-2 gap-3 sm:grid-cols-4"
            aria-label="Routine summary"
          >
            <StatCard
              label="Moves"
              value={Array.isArray(result.moves) ? result.moves.length : 0}
            />
            <StatCard label="Duration" value={result.duration ?? '—'} />
            <StatCard label="BPM" value={result.bpm ?? '—'} />
            <StatCard label="Difficulty" value={result.difficulty ?? '—'} />
          </section>

          <div className="pliex-divider" />

          {/* Moves */}
          <section className="flex flex-col">
            <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-text">
              The Routine
            </h3>
            <div className="flex flex-col">
              {result.moves?.map((move, idx) => (
                <MoveCard
                  key={`${move.number}-${move.name}`}
                  number={move.number ?? idx + 1}
                  name={move.name}
                  description={move.description}
                  counts={move.counts}
                  bodyFocus={move.bodyFocus}
                  imageUrl={move.imageUrl ?? null}
                  isLast={idx === result.moves.length - 1}
                />
              ))}
            </div>
          </section>

          {/* Pro tips */}
          {result.tips && (
            <aside className="rounded-2xl bg-purple-brand/5 px-5 py-4 text-sm font-light italic leading-relaxed text-purple-brand/90">
              <span className="mr-2 font-display text-base not-italic font-semibold text-purple-brand">
                Pro tip:
              </span>
              {result.tips}
            </aside>
          )}

          {/* Action row */}
          <div className="flex flex-wrap gap-2 pt-2">
            <button
              type="button"
              onClick={handleCopyMoves}
              className="pliex-pill text-xs"
            >
              Copy Moves
            </button>
            <button
              type="button"
              onClick={onRegenerate}
              className="pliex-pill text-xs"
            >
              Regenerate
            </button>
            <button
              type="button"
              onClick={() => setToast('Export coming soon')}
              className="pliex-pill text-xs"
            >
              Export
            </button>
          </div>

          {/* Inline error if regenerate fails but we still have a result */}
          {error && (
            <p className="text-xs font-light text-pink-brand" role="alert">
              {error}
            </p>
          )}
        </div>
      )}

      {toast && <Toast message={toast} onDone={() => setToast(null)} />}
    </div>
  );
}

const OutputPanel = forwardRef(OutputPanelInner);

export default OutputPanel;
