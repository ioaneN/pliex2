import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Reveal from '@/components/Reveal';
import ScrollProgress from '@/components/ScrollProgress';

const FEATURE_PILLS = [
  '✦ 9 dance styles',
  '✦ 15s · 30s · 60s formats',
  '✦ AI pose previews',
  '✦ Free to try',
];

const STATS = [
  { value: '8,400+', label: 'Routines generated' },
  { value: '1,200+', label: 'Active creators' },
  { value: '47', label: 'Countries dancing' },
];

const HOW_IT_WORKS = [
  {
    step: 1,
    title: 'Describe the vibe',
    body: 'One line is enough — "flirty & confident", "dark moody", or your own prompt. PlieX reads the energy and matches the genre.',
  },
  {
    step: 2,
    title: 'Pick style & tempo',
    body: 'Hip-Hop, Heels, K-Pop, Afrobeats, Waacking, Dancehall, Contemporary, Ballet, Jazz Funk. Lock in 15s / 30s / 60s and the BPM you want to hit.',
  },
  {
    step: 3,
    title: 'Generate & film',
    body: 'In under a minute you get a numbered routine, counts, body-focus tags, an AI pose preview per move, and one pro tip from the choreographer.',
  },
];

const FEATURES = [
  {
    title: 'Move-by-move routine',
    body: 'Every step is named in the language of the style — body roll, plié walk, isolations — with a one-line execution cue and exact counts.',
  },
  {
    title: 'AI pose previews',
    body: 'Each move ships with a clean stick-figure pose so you remember the shape before the camera rolls. No more blanking on take three.',
  },
  {
    title: 'Body focus tags',
    body: 'Hips, arms, footwork, core, full body — you always know where to drive the energy on the next eight counts.',
  },
  {
    title: 'Pro performance tip',
    body: 'A short coaching note tailored to the routine you just generated, so the camera catches the moments that actually pop.',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'I had a hook stuck in my head, typed eight words, had a usable routine before my coffee was cold. PlieX is the studio buddy I didn\u2019t know I needed.',
    name: 'Maya R.',
    role: 'Heels creator · 84K',
  },
  {
    quote:
      'The body-focus tags are genius. I stop blanking mid-take because I know exactly what the next four counts are supposed to feel like.',
    name: 'Jules T.',
    role: 'Hip-Hop choreographer',
  },
  {
    quote:
      'Generated a K-Pop fancam routine in 45 seconds and it cleared a million views. PlieX is on every project now.',
    name: 'Tomi A.',
    role: 'Reels creator · 210K',
  },
];

const STYLE_BADGES = [
  'Hip-Hop',
  'Heels',
  'K-Pop',
  'Afrobeats',
  'Waacking',
  'Dancehall',
  'Contemporary',
  'Ballet',
  'Jazz Funk',
];

/**
 * Renders a single 5-star row used in social proof contexts.
 *
 * @returns {JSX.Element}
 */
function StarRow() {
  return (
    <div
      className="flex items-center gap-1"
      aria-label="5 out of 5 stars"
      role="img"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="14"
          height="14"
          fill="#c4408c"
          aria-hidden="true"
        >
          <path d="M12 2.6l2.95 5.97 6.59.96-4.77 4.65 1.13 6.57L12 17.66l-5.9 3.09 1.13-6.57L2.46 9.53l6.59-.96L12 2.6z" />
        </svg>
      ))}
    </div>
  );
}

/**
 * Single big-number stat used in the social proof strip.
 *
 * @param {{ value: string, label: string }} props
 * @returns {JSX.Element}
 */
function StatBlock({ value, label }) {
  return (
    <div className="flex flex-col items-center text-center">
      <span className="font-display text-3xl font-semibold leading-none gradient-text sm:text-4xl">
        {value}
      </span>
      <span className="mt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-text">
        {label}
      </span>
    </div>
  );
}

/**
 * Numbered step card used in the "How it works" section.
 *
 * @param {{ step: number, title: string, body: string }} props
 * @returns {JSX.Element}
 */
function StepCard({ step, title, body }) {
  return (
    <article className="pliex-card pliex-card-hover flex h-full flex-col gap-3 p-6 sm:p-7">
      <span
        aria-hidden="true"
        className="bg-brand-gradient inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold text-white shadow-pink-soft"
      >
        {step}
      </span>
      <h3 className="font-display text-xl font-semibold leading-tight text-dark-text">
        {title}
      </h3>
      <p className="text-sm font-light leading-relaxed text-muted-text">
        {body}
      </p>
    </article>
  );
}

/**
 * Compact feature card used in the "What you get" grid.
 *
 * @param {{ title: string, body: string }} props
 * @returns {JSX.Element}
 */
function FeatureCard({ title, body }) {
  return (
    <article className="pliex-card-hover h-full rounded-2xl border-hairline border-blush-border bg-white/70 p-5 backdrop-blur-sm">
      <h3 className="font-display text-base font-semibold leading-snug text-dark-text">
        {title}
      </h3>
      <p className="mt-2 text-sm font-light leading-relaxed text-muted-text">
        {body}
      </p>
    </article>
  );
}

/**
 * Creator testimonial card.
 *
 * @param {{ quote: string, name: string, role: string }} props
 * @returns {JSX.Element}
 */
function TestimonialCard({ quote, name, role }) {
  return (
    <article className="pliex-card pliex-card-hover flex h-full flex-col gap-4 p-6 sm:p-7">
      <StarRow />
      <p className="font-display flex-1 text-base font-light italic leading-relaxed text-dark-text">
        &ldquo;{quote}&rdquo;
      </p>
      <footer className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-text">
        <span className="text-pink-brand">{name}</span>
        <span className="mx-2 text-blush-border">·</span>
        <span>{role}</span>
      </footer>
    </article>
  );
}

/**
 * Small uppercase eyebrow label used to introduce a section.
 *
 * @param {{ children: import('react').ReactNode }} props
 * @returns {JSX.Element}
 */
function SectionEyebrow({ children }) {
  return (
    <span className="mb-3 inline-flex items-center gap-2 rounded-full border-hairline border-blush-border bg-white/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-pink-brand backdrop-blur-sm">
      {children}
    </span>
  );
}

/**
 * Landing page for PlieX. Showcases the brand, value prop, and a CTA into
 * the generator experience. Server component — no client interactivity needed.
 *
 * @returns {JSX.Element}
 */
export default function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-blush">
      <ScrollProgress />
      <Navbar />

      {/* Floating background orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="animate-float-slow absolute -left-24 top-24 h-72 w-72 rounded-full opacity-60 blur-3xl"
          style={{
            background:
              'radial-gradient(circle at 30% 30%, rgba(196,64,140,0.45), transparent 70%)',
          }}
        />
        <div
          className="animate-float-slower absolute right-[-6rem] top-1/3 h-96 w-96 rounded-full opacity-50 blur-3xl"
          style={{
            background:
              'radial-gradient(circle at 60% 40%, rgba(124,58,237,0.45), transparent 70%)',
          }}
        />
        <div
          className="animate-float-slow absolute bottom-[-8rem] left-1/3 h-80 w-80 rounded-full opacity-40 blur-3xl"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(196,64,140,0.3), transparent 70%)',
            animationDelay: '2s',
          }}
        />
      </div>

      {/* Hero */}
      <section className="relative z-10 flex min-h-screen items-center justify-center px-6 pt-24">
        <div className="animate-fade-in mx-auto flex max-w-3xl flex-col items-center text-center">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border-hairline border-blush-border bg-white/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-pink-brand backdrop-blur-sm">
            AI Choreographer · Built for Reels &amp; TikTok
          </span>

          <h1 className="font-display mb-6 text-5xl font-semibold leading-[1.05] tracking-tight text-dark-text sm:text-6xl md:text-7xl">
            Turn your vision into{' '}
            <span className="gradient-text font-display italic">
              choreography
            </span>
          </h1>

          <p className="mb-10 max-w-xl text-base font-light leading-relaxed text-muted-text sm:text-lg">
            Describe a vibe in one line. PlieX hands you a full step-by-step
            routine — moves, counts, body focus, and AI pose previews — before
            you finish your coffee.
          </p>

          <Link
            href="/generate"
            className="pliex-button-primary animate-slide-up text-base sm:text-lg"
            style={{ animationDelay: '120ms' }}
          >
            Generate my routine
            <span aria-hidden="true">→</span>
          </Link>

          <p
            className="animate-slide-up mt-3 text-xs font-light text-muted-text"
            style={{ animationDelay: '180ms' }}
          >
            Free · no sign-up · ready in under 60 seconds
          </p>

          <div
            className="animate-slide-up mt-10 flex flex-wrap items-center justify-center gap-3"
            style={{ animationDelay: '240ms' }}
          >
            {FEATURE_PILLS.map((pill) => (
              <span
                key={pill}
                className="rounded-full border-hairline border-blush-border bg-white/70 px-4 py-2 text-xs font-medium text-muted-text backdrop-blur-sm"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof strip */}
      <section className="relative z-10 border-t border-hairline border-blush-border bg-white/40 py-10 backdrop-blur-sm">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 sm:grid-cols-3">
          {STATS.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 100}
              variant="up"
            >
              <StatBlock value={stat.value} label={stat.label} />
            </Reveal>
          ))}
        </div>
        <Reveal delay={300} variant="fade">
          <div className="mx-auto mt-8 flex max-w-6xl flex-col items-center justify-center gap-2 px-6 sm:flex-row sm:gap-4">
            <StarRow />
            <p className="text-sm font-light text-muted-text">
              <span className="font-medium text-dark-text">4.9 / 5</span>{' '}
              average from working creators on TikTok, Reels, and YouTube
              Shorts.
            </p>
          </div>
        </Reveal>
      </section>

      {/* How it works */}
      <section className="relative z-10 px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <header className="mb-12 max-w-2xl text-center sm:mx-auto">
              <SectionEyebrow>How it works</SectionEyebrow>
              <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-dark-text sm:text-4xl">
                From{' '}
                <span className="gradient-text font-display italic">vibe</span>{' '}
                to viral, in three small clicks.
              </h2>
              <p className="mt-3 text-base font-light leading-relaxed text-muted-text">
                No more scrolling for inspiration. No more blank-page paralysis
                at 1 a.m. before a deadline drop.
              </p>
            </header>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-3">
            {HOW_IT_WORKS.map((step, i) => (
              <Reveal key={step.step} delay={i * 120}>
                <StepCard
                  step={step.step}
                  title={step.title}
                  body={step.body}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="relative z-10 border-t border-hairline border-blush-border bg-white/30 px-6 py-20 backdrop-blur-sm sm:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <header className="mb-12 max-w-2xl">
              <SectionEyebrow>What you get</SectionEyebrow>
              <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-dark-text sm:text-4xl">
                Real structure.{' '}
                <span className="gradient-text font-display italic">
                  Not a generic prompt dump.
                </span>
              </h2>
              <p className="mt-3 text-base font-light leading-relaxed text-muted-text">
                Every generation arrives in the same trustable format, so you
                can film fast instead of decoding ChatGPT paragraphs.
              </p>
            </header>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature, i) => (
              <Reveal key={feature.title} delay={i * 90}>
                <FeatureCard title={feature.title} body={feature.body} />
              </Reveal>
            ))}
          </div>

          <Reveal delay={120} variant="fade">
            <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-text">
                Trained on
              </span>
              {STYLE_BADGES.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full bg-pink-brand/10 px-3 py-1 text-xs font-medium text-pink-brand"
                >
                  {badge}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative z-10 border-t border-hairline border-blush-border px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <header className="mb-12 max-w-2xl text-center sm:mx-auto">
              <SectionEyebrow>Loved by creators</SectionEyebrow>
              <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-dark-text sm:text-4xl">
                Built with creators who{' '}
                <span className="gradient-text font-display italic">
                  actually post
                </span>
                .
              </h2>
              <p className="mt-3 text-base font-light leading-relaxed text-muted-text">
                PlieX is shaped by the choreographers, heels dancers, and Reels
                editors who use it before every shoot.
              </p>
            </header>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 120} variant="scale">
                <TestimonialCard
                  quote={t.quote}
                  name={t.name}
                  role={t.role}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative z-10 border-t border-hairline border-blush-border px-6 py-20 sm:py-24">
        <Reveal variant="scale">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <SectionEyebrow>Ready when you are</SectionEyebrow>
            <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-dark-text sm:text-5xl">
              Your next viral routine is{' '}
              <span className="gradient-text font-display italic">
                one line away
              </span>
              .
            </h2>
            <p className="mt-4 max-w-xl text-base font-light leading-relaxed text-muted-text">
              Stop staring at the camera. Stop scrolling for a hook. Type the
              vibe and let PlieX do the choreography.
            </p>

            <Link
              href="/generate"
              className="pliex-button-primary mt-8 text-base sm:text-lg"
            >
              Generate my first routine
              <span aria-hidden="true">→</span>
            </Link>

            <p className="mt-3 text-xs font-light text-muted-text">
              Free · no credit card · no sign-up
            </p>
          </div>
        </Reveal>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-hairline border-blush-border px-6 py-8 text-center text-xs font-light text-muted-text">
        <Reveal variant="fade">
          <p>
            PlieX © 2026 · Built for creators who&apos;d rather be filming than
            planning.
          </p>
        </Reveal>
      </footer>
    </main>
  );
}
