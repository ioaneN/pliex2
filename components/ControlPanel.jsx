const STYLE_OPTIONS = [
  'Hip-Hop',
  'Afrobeats',
  'Heels',
  'K-Pop',
  'Contemporary',
  'Ballet',
  'Dancehall',
  'Waacking',
  'Jazz Funk',
];

const DURATION_OPTIONS = ['15s', '30s', '60s'];

const DIFFICULTY_OPTIONS = ['Beginner', 'Intermediate', 'Pro'];

const QUICK_FILL_CHIPS = [
  'flirty & confident',
  'dark moody',
  'fun & playful',
  'powerful & fierce',
];

const PROMPT_MAX_LENGTH = 300;

/**
 * Compact spinner used inside the Generate button while a request is pending.
 *
 * @returns {JSX.Element}
 */
function ButtonSpinner() {
  return (
    <svg
      className="h-4 w-4 animate-spin"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path
        className="opacity-90"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v3a5 5 0 00-5 5H4z"
      />
    </svg>
  );
}

/**
 * Pure presentational form for all generator inputs.
 *
 * @param {Object} props
 * @param {string} props.prompt
 * @param {(value: string) => void} props.setPrompt
 * @param {string} props.style
 * @param {(value: string) => void} props.setStyle
 * @param {string} props.duration
 * @param {(value: string) => void} props.setDuration
 * @param {string} props.difficulty
 * @param {(value: string) => void} props.setDifficulty
 * @param {number} props.bpm
 * @param {(value: number) => void} props.setBpm
 * @param {boolean} props.isLoading
 * @param {() => void} props.onGenerate
 * @returns {JSX.Element}
 */
export default function ControlPanel({
  prompt,
  setPrompt,
  style,
  setStyle,
  duration,
  setDuration,
  difficulty,
  setDifficulty,
  bpm,
  setBpm,
  isLoading,
  onGenerate,
}) {
  const promptCount = prompt.length;
  const canSubmit = !isLoading && prompt.trim().length > 0 && Boolean(style);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (canSubmit) onGenerate();
      }}
      className="pliex-card animate-fade-in flex flex-col gap-5 p-5 sm:p-6"
    >
      {/* Prompt */}
      <div className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between">
          <label
            htmlFor="prompt"
            className="text-sm font-medium text-dark-text"
          >
            Describe your routine
          </label>
          <span
            className="text-xs font-light text-muted-text"
            aria-live="polite"
          >
            {promptCount} / {PROMPT_MAX_LENGTH}
          </span>
        </div>

        <textarea
          id="prompt"
          name="prompt"
          rows={4}
          maxLength={PROMPT_MAX_LENGTH}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g. fierce energy, starts slow then explodes into fast footwork..."
          className="scrollbar-soft resize-none rounded-2xl border border-hairline border-blush-border bg-blush/50 px-4 py-3 text-sm font-light text-dark-text placeholder:text-muted-text/70 focus:border-pink-brand focus:outline-none focus:ring-2 focus:ring-pink-brand/20"
        />

        <div className="flex flex-wrap gap-2">
          {QUICK_FILL_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => setPrompt(chip)}
              className="pliex-pill text-xs"
              data-active={prompt === chip}
            >
              {chip}
            </button>
          ))}
        </div>
      </div>

      {/* Dance Style */}
      <fieldset className="flex flex-col gap-3">
        <legend className="text-sm font-medium text-dark-text">
          Dance Style
          <span className="ml-1 text-pink-brand" aria-hidden="true">
            *
          </span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {STYLE_OPTIONS.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setStyle(option)}
              className="pliex-pill"
              data-active={style === option}
              aria-pressed={style === option}
            >
              {option}
            </button>
          ))}
        </div>
      </fieldset>

      {/* Duration */}
      <fieldset className="flex flex-col gap-3">
        <legend className="text-sm font-medium text-dark-text">Duration</legend>
        <div
          className="grid grid-cols-3 gap-2"
          role="radiogroup"
          aria-label="Duration"
        >
          {DURATION_OPTIONS.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setDuration(option)}
              className="pliex-pill justify-center text-sm"
              data-active={duration === option}
              role="radio"
              aria-checked={duration === option}
            >
              {option}
            </button>
          ))}
        </div>
      </fieldset>

      {/* Difficulty */}
      <fieldset className="flex flex-col gap-3">
        <legend className="text-sm font-medium text-dark-text">
          Difficulty
        </legend>
        <div
          className="grid grid-cols-3 gap-2"
          role="radiogroup"
          aria-label="Difficulty"
        >
          {DIFFICULTY_OPTIONS.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setDifficulty(option)}
              className="pliex-pill justify-center text-sm"
              data-active={difficulty === option}
              role="radio"
              aria-checked={difficulty === option}
            >
              {option}
            </button>
          ))}
        </div>
      </fieldset>

      {/* BPM Slider */}
      <div className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between">
          <label htmlFor="bpm" className="text-sm font-medium text-dark-text">
            BPM
          </label>
          <span className="font-display text-base font-semibold text-pink-brand">
            {bpm} BPM
          </span>
        </div>
        <input
          id="bpm"
          name="bpm"
          type="range"
          min={60}
          max={200}
          step={1}
          value={bpm}
          onChange={(e) => setBpm(Number(e.target.value))}
          className="pliex-range"
          aria-valuemin={60}
          aria-valuemax={200}
          aria-valuenow={bpm}
        />
        <div className="flex justify-between text-[11px] font-light text-muted-text">
          <span>60</span>
          <span>200</span>
        </div>
      </div>

      {/* Generate Button */}
      <button
        type="submit"
        disabled={!canSubmit}
        className="pliex-button-primary w-full text-base"
      >
        {isLoading ? (
          <>
            <ButtonSpinner />
            Generating...
          </>
        ) : (
          'Generate my choreography'
        )}
      </button>
    </form>
  );
}
