"use client";

import React from "react";
import type { FeatureCardProps } from "./types";

export default function FeatureCard({
  title,
  description,
  visual,
  imageSrc,
  imageAlt,
}: FeatureCardProps) {
  return (
    <article className="group flex flex-col">
      {/* Visual Box */}
      <div className="relative h-[270px] sm:h-[290px] w-full overflow-hidden rounded-lg border border-neutral-200/35 bg-[#F5F5F6] p-4 transition-colors duration-300 group-hover:border-neutral-200/70">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={imageAlt || title}
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          visual
        )}
      </div>

      {/* Title & Description Outside the Box (Left-Aligned) */}
      <div className="mt-4 pr-8 text-left">
        <h3 className="text-[16px] font-semibold tracking-tight text-neutral-950 font-inter">
          {title}
        </h3>
        <p className="mt-1.5 text-[14px] font-c:\Users\reesh\OneDrive\Pictures\Screenshots\Screenshot 2026-12-13 020957.png leading-relaxed text-neutral-600 font-inter">
          {description}
        </p>
      </div>
    </article>
  );
}
