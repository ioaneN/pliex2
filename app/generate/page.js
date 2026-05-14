'use client';

import { useCallback, useRef, useState } from 'react';
import Navbar from '@/components/Navbar';
import ControlPanel from '@/components/ControlPanel';
import OutputPanel from '@/components/OutputPanel';

const DEFAULTS = Object.freeze({
  prompt: '',
  style: 'Hip-Hop',
  duration: '30s',
  difficulty: 'Intermediate',
  bpm: 120,
});

/**
 * Generator page. Holds all controlled form state for the routine inputs and
 * orchestrates the call to /api/generate.
 *
 * @returns {JSX.Element}
 */
export default function GeneratePage() {
  const [prompt, setPrompt] = useState(DEFAULTS.prompt);
  const [style, setStyle] = useState(DEFAULTS.style);
  const [duration, setDuration] = useState(DEFAULTS.duration);
  const [difficulty, setDifficulty] = useState(DEFAULTS.difficulty);
  const [bpm, setBpm] = useState(DEFAULTS.bpm);

  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const outputRef = useRef(null);

  const handleGenerate = useCallback(async () => {
    if (!prompt.trim()) {
      setError('Please describe your routine first.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: prompt.trim(),
          style,
          duration,
          difficulty,
          bpm,
        }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok || !data) {
        throw new Error(
          data?.error ?? 'Failed to generate choreography. Please try again.',
        );
      }

      setResult(data);

      // Smooth scroll the output panel into view on mobile especially.
      requestAnimationFrame(() => {
        outputRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to generate choreography. Please try again.',
      );
    } finally {
      setIsLoading(false);
    }
  }, [prompt, style, duration, difficulty, bpm]);

  return (
    <main className="relative min-h-screen bg-blush lg:h-screen lg:overflow-hidden">
      <Navbar />

      {/* Subtle background flourish */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="animate-float-slower absolute -left-20 top-32 h-64 w-64 rounded-full opacity-40 blur-3xl"
          style={{
            background:
              'radial-gradient(circle at 30% 30%, rgba(196,64,140,0.35), transparent 70%)',
          }}
        />
        <div
          className="animate-float-slow absolute right-[-4rem] top-2/3 h-72 w-72 rounded-full opacity-30 blur-3xl"
          style={{
            background:
              'radial-gradient(circle at 60% 40%, rgba(124,58,237,0.35), transparent 70%)',
          }}
        />
      </div>

      <section className="relative z-10 mx-auto flex max-w-6xl flex-col px-6 pb-10 pt-24 lg:h-full lg:pb-6">
        <header className="animate-fade-in mb-4 flex flex-col gap-1 lg:mb-5">
          <h1 className="font-display text-2xl font-semibold leading-tight tracking-tight text-dark-text sm:text-3xl">
            Build your{' '}
            <span className="gradient-text font-display italic">routine</span>
          </h1>
          <p className="text-sm font-light text-muted-text">
            Tweak the inputs. Your AI choreography appears alongside.
          </p>
        </header>

        <div className="grid gap-6 lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
          <div className="scrollbar-soft lg:min-h-0 lg:overflow-y-auto lg:pr-1">
            <ControlPanel
              prompt={prompt}
              setPrompt={setPrompt}
              style={style}
              setStyle={setStyle}
              duration={duration}
              setDuration={setDuration}
              difficulty={difficulty}
              setDifficulty={setDifficulty}
              bpm={bpm}
              setBpm={setBpm}
              isLoading={isLoading}
              onGenerate={handleGenerate}
            />

            {error && !result && (
              <p
                role="alert"
                className="mt-3 rounded-2xl border-hairline border-pink-brand/40 bg-white px-4 py-3 text-sm font-light text-pink-brand"
              >
                {error}
              </p>
            )}
          </div>

          <div className="scrollbar-soft lg:min-h-0 lg:overflow-y-auto lg:pr-1">
            <OutputPanel
              ref={outputRef}
              isLoading={isLoading}
              result={result}
              error={error}
              onRegenerate={handleGenerate}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
