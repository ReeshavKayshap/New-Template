"use client";

import React from "react";

interface CtaSectionProps {
  onCtaClick: () => void;
}

export default function CtaSection({ onCtaClick }: CtaSectionProps) {
  return (
    <div
      className="relative w-full overflow-hidden bg-cover bg-center bg-no-repeat py-24 sm:py-32 px-6 text-center"
      style={{ backgroundImage: "url('/bg.png')" }}
    >
      {/* Subtle light wash to keep headline crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-white/30"
      />

      <div className="relative z-10 mx-auto max-w-3xl">
        <h2 className="text-3xl font-medium tracking-tight text-neutral-900 sm:text-5xl font-inter">
          Automate every call &amp; email now.
        </h2>

        <div className="mt-7 flex justify-center">
          <button
            type="button"
            onClick={onCtaClick}
            className="rounded-full bg-[#111827] px-7 py-3 text-sm font-medium text-white shadow-[0_10px_25px_-5px_rgba(15,23,42,0.25)] transition-all hover:bg-neutral-800 hover:-translate-y-0.5 cursor-pointer font-inter"
          >
            Get started for free
          </button>
        </div>
      </div>
    </div>
  );
}
