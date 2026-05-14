/**
 * @typedef {Object} StickFigureSpec
 * @property {string} label - Short label rendered beneath the figure.
 * @property {React.ReactNode} body - The hot-pink body/legs paths.
 * @property {React.ReactNode} arms - The purple arm paths.
 */

const HEAD_PROPS = {
  cx: 26,
  cy: 14,
  r: 8,
  stroke: '#c4408c',
  strokeWidth: 2,
  fill: 'none',
};

/** @type {StickFigureSpec[]} */
const FIGURES = [
  {
    label: 'Idle',
    body: (
      <>
        <line
          x1="26"
          y1="22"
          x2="26"
          y2="58"
          stroke="#c4408c"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="26"
          y1="58"
          x2="16"
          y2="84"
          stroke="#c4408c"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="26"
          y1="58"
          x2="36"
          y2="84"
          stroke="#c4408c"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </>
    ),
    arms: (
      <>
        <line
          x1="26"
          y1="32"
          x2="16"
          y2="52"
          stroke="#7c3aed"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="26"
          y1="32"
          x2="36"
          y2="52"
          stroke="#7c3aed"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </>
    ),
  },
  {
    label: 'Lean',
    body: (
      <>
        <line
          x1="26"
          y1="22"
          x2="22"
          y2="58"
          stroke="#c4408c"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="22"
          y1="58"
          x2="14"
          y2="84"
          stroke="#c4408c"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="22"
          y1="58"
          x2="32"
          y2="84"
          stroke="#c4408c"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </>
    ),
    arms: (
      <>
        <line
          x1="24"
          y1="32"
          x2="6"
          y2="36"
          stroke="#7c3aed"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="24"
          y1="32"
          x2="32"
          y2="50"
          stroke="#7c3aed"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </>
    ),
  },
  {
    label: 'Raise',
    body: (
      <>
        <line
          x1="26"
          y1="22"
          x2="26"
          y2="58"
          stroke="#c4408c"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="26"
          y1="58"
          x2="18"
          y2="84"
          stroke="#c4408c"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="26"
          y1="58"
          x2="34"
          y2="84"
          stroke="#c4408c"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </>
    ),
    arms: (
      <>
        <line
          x1="26"
          y1="26"
          x2="10"
          y2="6"
          stroke="#7c3aed"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="26"
          y1="26"
          x2="42"
          y2="6"
          stroke="#7c3aed"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </>
    ),
  },
  {
    label: 'Wide',
    body: (
      <>
        <line
          x1="26"
          y1="22"
          x2="26"
          y2="56"
          stroke="#c4408c"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="26"
          y1="56"
          x2="10"
          y2="84"
          stroke="#c4408c"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="26"
          y1="56"
          x2="42"
          y2="84"
          stroke="#c4408c"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </>
    ),
    arms: (
      <>
        <line
          x1="26"
          y1="32"
          x2="4"
          y2="34"
          stroke="#7c3aed"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="26"
          y1="32"
          x2="48"
          y2="34"
          stroke="#7c3aed"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </>
    ),
  },
  {
    label: 'Drop',
    body: (
      <>
        <line
          x1="26"
          y1="22"
          x2="26"
          y2="48"
          stroke="#c4408c"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="26"
          y1="48"
          x2="14"
          y2="68"
          stroke="#c4408c"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="14"
          y1="68"
          x2="20"
          y2="84"
          stroke="#c4408c"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="26"
          y1="48"
          x2="38"
          y2="68"
          stroke="#c4408c"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="38"
          y1="68"
          x2="32"
          y2="84"
          stroke="#c4408c"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </>
    ),
    arms: (
      <>
        <line
          x1="26"
          y1="30"
          x2="44"
          y2="30"
          stroke="#7c3aed"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="26"
          y1="30"
          x2="46"
          y2="22"
          stroke="#7c3aed"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </>
    ),
  },
];

/**
 * Decorative row of inline SVG stick figures showing different dance poses.
 * Used as a fallback illustration on the generator output panel and as a
 * lightweight visual in empty states.
 *
 * @returns {JSX.Element}
 */
export default function StickFigures() {
  return (
    <div
      className="flex flex-row flex-wrap items-end justify-center gap-6"
      role="img"
      aria-label="Sequence of stick figure dance poses"
    >
      {FIGURES.map((figure) => (
        <div
          key={figure.label}
          className="flex flex-col items-center gap-2"
        >
          <svg
            width="52"
            height="90"
            viewBox="0 0 52 90"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <circle {...HEAD_PROPS} />
            {figure.body}
            {figure.arms}
          </svg>
          <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-pink-brand/70">
            {figure.label}
          </span>
        </div>
      ))}
    </div>
  );
}
