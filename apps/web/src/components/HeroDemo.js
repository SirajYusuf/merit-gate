'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { CheckCircle2, FileText, Sparkles } from 'lucide-react';

const STEP_INTERVAL_MS = 2400;
const KEYWORDS = ['React', 'Performance', 'Design systems', 'Product impact'];

function subscribeToReducedMotion(onChange) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
}

const PHASE_LABELS = [
  'Your experience',
  'Analyzing your experience against the job description',
  'Tailored bullet generated',
  'Match complete: 94%',
];

export default function HeroDemo() {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);

  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    () => false
  );
  const shownStep = prefersReducedMotion ? 3 : step;

  useEffect(() => {
    if (paused || prefersReducedMotion) return;
    const id = setInterval(() => {
      setStep((s) => (s + 1) % 4);
    }, STEP_INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused, prefersReducedMotion]);

  const tailoredVisible = shownStep >= 2;
  const matchComplete = shownStep >= 3;

  return (
    <div
      className="relative mx-auto w-full max-w-5xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[2.5rem] bg-rose/20 blur-2xl"
      />
      <div className="relative overflow-hidden rounded-3xl border-2 border-deep-teal bg-white text-left shadow-[0_32px_80px_-24px_rgba(28,51,52,0.35)]">
        {/* Browser chrome */}
        <div className="flex items-center gap-4 border-b border-deep-teal/10 bg-base px-5 py-3.5">
          <div className="flex gap-2" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-rose" />
            <span className="h-3 w-3 rounded-full bg-teal-muted/60" />
            <span className="h-3 w-3 rounded-full bg-deep-teal/25" />
          </div>
          <div className="mx-auto w-full max-w-xs rounded-full border border-deep-teal/10 bg-white px-4 py-1 text-center text-[11px] font-bold tracking-widest text-teal-muted uppercase">
            meritgate.app/tailor
          </div>
          <div className="hidden w-12 sm:block" aria-hidden="true" />
        </div>

        <div className="grid items-stretch gap-6 p-6 md:grid-cols-[1fr_auto_1fr] md:gap-8 md:p-10">
          {/* Input side */}
          <div className="space-y-5">
            <div>
              <p className="mb-3 flex items-center gap-2 text-xs font-bold tracking-widest text-teal-muted uppercase">
                <FileText size={16} className="text-deep-teal" /> Job description
              </p>
              <p className="rounded-2xl bg-base p-4 text-sm leading-relaxed font-medium text-text-body">
                Senior Frontend Engineer — React, web performance, design
                systems, and measurable product impact.
              </p>
            </div>

            <div>
              <p className="mb-3 flex items-center gap-2 text-xs font-bold tracking-widest text-teal-muted uppercase">
                Your experience
              </p>
              <div
                className={`rounded-2xl border-2 p-4 transition-all duration-700 ${
                  shownStep === 1
                    ? 'border-rose bg-rose/5'
                    : 'border-deep-teal/10 bg-white'
                } ${tailoredVisible ? 'opacity-45' : 'opacity-100'}`}
              >
                <p className="text-base leading-relaxed font-medium text-deep-teal">
                  Worked on a checkout redesign and made the page faster.
                </p>
                {shownStep === 1 && (
                  <p className="mt-2 text-xs font-bold tracking-widest text-rose uppercase">
                    Matching keywords…
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Transform divider */}
          <div className="flex items-center justify-center" aria-hidden="true">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-full bg-deep-teal text-white transition-all duration-500 ${
                shownStep === 1 ? 'scale-110 bg-rose' : ''
              }`}
            >
              <Sparkles size={22} />
            </div>
          </div>

          {/* Output side */}
          <div className="space-y-5">
            <div>
              <p className="mb-3 flex items-center gap-2 text-xs font-bold tracking-widest text-teal-muted uppercase">
                <Sparkles size={16} className="text-rose" /> Tailored for this role
              </p>
              <div
                className={`flex min-h-28 items-center rounded-2xl border-2 p-4 transition-all duration-700 ${
                  tailoredVisible
                    ? 'border-deep-teal bg-base opacity-100'
                    : 'border-dashed border-deep-teal/20 bg-transparent opacity-100'
                }`}
              >
                {tailoredVisible ? (
                  <p className="text-base leading-relaxed font-medium text-deep-teal">
                    <mark className="rounded bg-rose/30 px-1 font-bold text-inherit">Led</mark>{' '}
                    a <mark className="rounded bg-rose/30 px-1 font-bold text-inherit">React</mark>{' '}
                    checkout redesign —{' '}
                    <mark className="rounded bg-rose/30 px-1 font-bold text-inherit">
                      cut load time 42%
                    </mark>{' '}
                    and{' '}
                    <mark className="rounded bg-rose/30 px-1 font-bold text-inherit">
                      lifted conversion 8%
                    </mark>
                    .
                  </p>
                ) : (
                  <p className="text-sm font-bold tracking-widest text-teal-muted uppercase">
                    Your tailored bullet appears here
                  </p>
                )}
              </div>
            </div>

            <div>
              <p className="mb-3 text-xs font-bold tracking-widest text-teal-muted uppercase">
                Matched requirements
              </p>
              <ul className="flex flex-wrap gap-2">
                {KEYWORDS.map((keyword, i) => (
                  <li
                    key={keyword}
                    className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition-all duration-500 ${
                      tailoredVisible
                        ? 'translate-y-0 border-deep-teal/15 bg-white text-deep-teal opacity-100'
                        : 'translate-y-2 border-deep-teal/10 bg-white text-text-body opacity-0'
                    }`}
                    style={{ transitionDelay: `${i * 150}ms` }}
                  >
                    <CheckCircle2 size={14} className="text-rose" />
                    {keyword}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Match score footer */}
        <div className="border-t border-deep-teal/10 bg-base px-6 py-5 md:px-10">
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs font-bold tracking-widest text-teal-muted uppercase">
              Role match
            </p>
            <p
              className={`text-sm font-black tracking-tight transition-colors duration-500 ${
                matchComplete ? 'text-deep-teal' : 'text-teal-muted'
              }`}
            >
              {matchComplete ? '94% match' : tailoredVisible ? 'Scoring…' : '—'}
            </p>
          </div>
          <div
            className="mt-3 h-2.5 overflow-hidden rounded-full bg-deep-teal/10"
            role="progressbar"
            aria-valuenow={matchComplete ? 94 : tailoredVisible ? 62 : 0}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Role match"
          >
            <div
              className="h-full rounded-full bg-rose transition-all duration-1000 ease-out"
              style={{ width: matchComplete ? '94%' : tailoredVisible ? '62%' : '0%' }}
            />
          </div>
        </div>
      </div>

      {/* Phase controls */}
      <div className="mt-6 flex items-center justify-center gap-2">
        {PHASE_LABELS.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => setStep(i)}
            aria-label={`Show step: ${label}`}
            aria-current={shownStep === i ? 'step' : undefined}
            className={`h-2.5 rounded-full transition-all duration-500 ${
              shownStep === i ? 'w-8 bg-rose' : 'w-2.5 bg-deep-teal/25 hover:bg-deep-teal/50'
            }`}
          />
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {PHASE_LABELS[shownStep]}. Tailored bullet: Led a React checkout redesign —
        cut load time 42% and lifted conversion 8%.
      </p>
    </div>
  );
}
