import { useEffect, useState } from 'react';

export default function PageLoader() {
  const [exiting, setExiting] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setHidden(true);
      return;
    }

    let minDone = false;
    let loadDone = document.readyState === 'complete';
    let exitTimer: number | undefined;

    const tryFinish = () => {
      if (minDone && loadDone) {
        setExiting(true);
        exitTimer = window.setTimeout(() => setHidden(true), 420);
      }
    };

    const minTimer = window.setTimeout(() => {
      minDone = true;
      tryFinish();
    }, 850);

    const onLoad = () => {
      loadDone = true;
      tryFinish();
    };

    if (!loadDone) {
      window.addEventListener('load', onLoad, { once: true });
    }

    // Safety fallback so loader never stays stuck
    const maxTimer = window.setTimeout(() => {
      minDone = true;
      loadDone = true;
      tryFinish();
    }, 2400);

    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
      if (exitTimer) window.clearTimeout(exitTimer);
      window.removeEventListener('load', onLoad);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Life of Wellness Hospital"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FFFFF0] transition-all duration-400 ease-out ${
        exiting ? 'pointer-events-none scale-[1.02] opacity-0' : 'opacity-100'
      }`}
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#1B80F3]/10 blur-3xl"
      />

      <div className="relative flex flex-col items-center">
        {/* Emblem with smooth orbital ring */}
        <div className="relative flex h-24 w-24 items-center justify-center">
          <div className="animate-loader-spin absolute inset-0 rounded-full border-2 border-[#1B80F3]/15 border-t-[#1B80F3]" />
          <div className="flex h-[78px] w-[78px] items-center justify-center overflow-hidden rounded-full bg-white p-1 shadow-[0_8px_24px_-6px_rgba(23,50,77,0.14)] ring-1 ring-slate-200/80">
            <img
              src="/images/logo.webp"
              alt="Life of Wellness Hospital logo"
              className="h-full w-full object-contain"
            />
          </div>
        </div>

        {/* Brand Wordmark */}
        <div className="mt-5 text-center">
          <p className="font-[Plus_Jakarta_Sans] text-lg font-extrabold tracking-tight text-[#17324D] sm:text-xl">
            LIFE OF WELLNESS
          </p>
          <p className="mt-1 flex items-center justify-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#1B80F3]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FFCA02]" />
            <span>Hospital · Seeduwa</span>
          </p>
        </div>

        {/* Sleek Progress Track */}
        <div className="mt-6 h-[3px] w-40 overflow-hidden rounded-full bg-slate-200/90">
          <div className="animate-loader-bar h-full rounded-full bg-[#1B80F3]" />
        </div>
      </div>
    </div>
  );
}
