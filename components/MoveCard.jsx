/**
 * Single move row in the generated routine list.
 *
 * @param {Object} props
 * @param {number} props.number - 1-based step index of the move.
 * @param {string} props.name - Move name (e.g. "Body Roll").
 * @param {string} props.description - Short execution instruction.
 * @param {string} props.counts - Beat counts the move spans.
 * @param {string} props.bodyFocus - Primary body focus (e.g. "Hips").
 * @param {string | null} [props.imageUrl] - data: URL for this move's pose
 *   thumbnail, or null if image generation failed/was skipped.
 * @param {boolean} [props.isLast=false] - Hides the bottom border on the final card.
 * @returns {JSX.Element}
 */
export default function MoveCard({
  number,
  name,
  description,
  counts,
  bodyFocus,
  imageUrl = null,
  isLast = false,
}) {
  return (
    <article
      className={`group flex items-start gap-4 rounded-2xl px-3 py-4 transition-colors duration-200 hover:bg-blush ${
        isLast ? '' : 'border-b border-hairline border-blush-border'
      }`}
    >
      <div
        className="bg-brand-gradient mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white shadow-pink-soft"
        aria-hidden="true"
      >
        {number}
      </div>

      <div className="min-w-0 flex-1">
        <h4 className="text-[15px] font-semibold leading-snug text-dark-text">
          {name}
        </h4>
        <p className="mt-1 text-[13px] font-light leading-relaxed text-muted-text">
          {description}
        </p>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          {counts && (
            <span className="inline-flex items-center rounded-full border-hairline border-blush-border bg-blush px-2.5 py-1 text-[11px] font-medium text-pink-brand">
              {counts}
            </span>
          )}
          {bodyFocus && (
            <span className="inline-flex items-center rounded-full bg-purple-brand/10 px-2.5 py-1 text-[11px] font-medium text-purple-brand">
              {bodyFocus}
            </span>
          )}
        </div>
      </div>

      {imageUrl && (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={imageUrl}
          alt={`Pose illustration for ${name}`}
          width={88}
          height={88}
          loading="lazy"
          decoding="async"
          className="hidden h-[88px] w-[88px] shrink-0 rounded-2xl border-hairline border-pink-brand/40 bg-white object-contain shadow-pink-soft sm:block"
        />
      )}
    </article>
  );
}
