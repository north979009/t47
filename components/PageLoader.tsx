
"use client";

import { useEffect, useState } from "react";

export default function PageLoader() {
  const [loading, setLoading] = useState(true);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const finishLoading = async () => {
      try {
        await document.fonts.ready;

        const images = Array.from(document.images);

        await Promise.all(
          images.map(async (img) => {
            if (img.complete) return;

            try {
              await img.decode();
            } catch {
              // Continue if an image cannot be decoded.
            }
          })
        );
      } finally {
        if (!cancelled) {
          setLoading(false);

          // Allow the fade-out transition to finish.
          setTimeout(() => {
            if (!cancelled) setVisible(false);
          }, 500);
        }
      }
    };

    if (document.readyState === "complete") {
      finishLoading();
    } else {
      window.addEventListener("load", finishLoading, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("load", finishLoading);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-label="Loading Trump47 website"
      role="status"
      className={`fixed inset-0 z-[9999] flex min-h-screen flex-col overflow-hidden bg-[#070735] transition-opacity duration-500 ${
        loading ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      {/* Navbar skeleton */}
      <header className="flex h-20 items-center justify-between border-b border-white/10 px-6 md:px-12">
        <div className="h-7 w-32 animate-pulse rounded bg-white/10" />
        <div className="hidden items-center gap-8 md:flex">
          <div className="h-3 w-14 animate-pulse rounded bg-white/10" />
          <div className="h-3 w-14 animate-pulse rounded bg-white/10" />
          <div className="h-3 w-14 animate-pulse rounded bg-white/10" />
        </div>
        <div className="h-9 w-24 animate-pulse rounded bg-[#C41220]/30" />
      </header>

      {/* Hero skeleton */}
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 py-16 md:px-12">
        <div className="mx-auto w-full max-w-4xl text-center">
          <div className="mx-auto mb-8 h-3 w-36 animate-pulse rounded bg-[#C41220]/40" />

          <div className="mx-auto mb-4 h-10 w-[85%] animate-pulse rounded bg-white/10 md:h-16" />
          <div className="mx-auto mb-4 h-10 w-[65%] animate-pulse rounded bg-white/10 md:h-16" />

          <div className="mx-auto mt-8 h-3 w-[75%] animate-pulse rounded bg-white/10" />
          <div className="mx-auto mt-3 h-3 w-[55%] animate-pulse rounded bg-white/10" />

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <div className="h-12 w-36 animate-pulse rounded bg-[#C41220]/40" />
            <div className="h-12 w-36 animate-pulse rounded border border-white/10 bg-white/5" />
          </div>
        </div>
      </main>

      {/* Lower section placeholders */}
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-4 px-6 pb-12 md:grid-cols-3 md:px-12">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="h-24 animate-pulse rounded-lg border border-white/10 bg-white/[0.03]"
          />
        ))}
      </div>

      {/* Loading indicator */}
      <div className="absolute bottom-5 left-0 flex w-full justify-center">
        <div className="h-1 w-24 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-[#C41220]" />
        </div>
      </div>
    </div>
  );
}
