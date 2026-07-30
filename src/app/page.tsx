"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [isBreathing, setIsBreathing] = useState(false);

  useEffect(() => {
    if (!isBreathing) return;

    const timer = window.setTimeout(() => setIsBreathing(false), 10_000);

    return () => window.clearTimeout(timer);
  }, [isBreathing]);

  return (
    <main className="relative flex min-h-dvh w-full items-center overflow-hidden bg-[#f6f1e7] px-6 py-10 sm:px-10">
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#e8dcc5]/55 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-28 -left-28 h-80 w-80 rounded-full bg-[#dfebdd]/55 blur-3xl"
      />

      <section className="relative mx-auto flex w-full max-w-md flex-col">
        <p className="mb-10 text-[0.7rem] font-medium uppercase tracking-[0.32em] text-[#6f6a60]">
          Za Wellness
        </p>

        {isBreathing ? (
          <p
            aria-live="polite"
            className="animate-[pulse_4s_ease-in-out_infinite] py-24 text-center text-[clamp(2.5rem,11vw,3.75rem)] font-normal leading-tight tracking-[-0.045em] text-[#24231f] motion-reduce:animate-none"
          >
            take one easy breath
          </p>
        ) : (
          <>
            <h1 className="max-w-sm text-[clamp(3rem,14vw,4.5rem)] font-normal leading-[0.98] tracking-[-0.055em] text-[#24231f]">
              One breath.
              <br />
              One question.
              <br />
              One path.
            </h1>

            <p className="mt-7 max-w-xs text-base leading-7 text-[#6f6a60]">
              A quiet space to check in with yourself and choose what comes next.
            </p>

            <button
              type="button"
              onClick={() => setIsBreathing(true)}
              className="mt-12 min-h-14 w-full rounded-full bg-[#24231f] px-6 py-4 text-base font-medium tracking-[-0.01em] text-[#fffdf8] shadow-[0_10px_30px_rgba(36,35,31,0.14)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#34322d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24231f] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f6f1e7] active:translate-y-0 active:scale-[0.99] motion-reduce:transform-none motion-reduce:transition-none"
            >
              Begin
            </button>
          </>
        )}
      </section>
    </main>
  );
}
