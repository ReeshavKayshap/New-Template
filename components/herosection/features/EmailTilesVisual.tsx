"use client";

import React from "react";
import { Mail } from "lucide-react";

export default function EmailTilesVisual() {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center px-3 pb-6 select-none">
      {/* Chamfered Horizon / Desk Contour Line Behind the Laptop (Edge-to-Edge) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 110"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-4 -bottom-4 z-0 h-[56%] w-[calc(100%+2rem)]"
      >
        {/* Subtle surface fill below the angled line */}
        <path
          d="M 0 20 L 18 4 L 382 4 L 400 20 L 400 110 L 0 110 Z"
          fill="rgba(255, 255, 255, 0.45)"
        />
        {/* Crisp, light chamfered line starting directly from the slide-up */}
        <path
          d="M 0 20 L 18 4 L 382 4 L 400 20"
          fill="none"
          stroke="rgba(15, 23, 42, 0.035)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Top Floating Inbox Pill */}
      <div className="relative z-20 mb-2.5 flex items-center gap-1.5 rounded-full border border-neutral-200/80 bg-gradient-to-b from-white to-[#f7f8fa] px-3.5 py-1.5 shadow-[0_10px_24px_-4px_rgba(15,23,42,0.14),0_2px_6px_rgba(15,23,42,0.06),inset_0_1px_1px_rgba(255,255,255,1)] transition-transform duration-200 ">
        <Mail className="h-3.5 w-3.5 text-blue-600" />
        <span className="text-[12px] font-semibold tracking-tight font-inter text-blue-600">
          support@slate.ai
        </span>
      </div>

      {/* Clean Silver/White MacBook UI (Centered Vertically) */}
      <div className="relative z-10 flex w-full max-w-[290px] flex-col items-center">
        {/* Laptop Display Lid */}
        <div className="relative h-[138px] w-[86%] overflow-hidden rounded-t-[14px] border-[4px] border-[#e4e4e7] border-b-[3px] bg-neutral-100 shadow-[0_2px_12px_rgba(15,23,42,0.06),inset_0_0_0_1px_rgba(255,255,255,0.8)]">
          <img
            src="/screen.png"
            alt="Laptop screen"
            className="h-full w-full object-cover object-center"
          />
          {/* Subtle glass reflection */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/25" />
        </div>

        {/* Laptop Base Chassis + Centered Thumb Notch */}
        <div className="relative flex h-3 w-full items-start justify-center rounded-t-[2px] rounded-b-[10px] border-t border-white/80 bg-gradient-to-b from-[#f4f4f6] via-[#e4e4e7] to-[#d4d4d8] shadow-[0_8px_18px_-4px_rgba(15,23,42,0.14)]">
          <div className="h-1.5 w-14 rounded-b-md border-x border-b border-black/5 bg-gradient-to-b from-[#d4d4d8] to-[#e4e4e7] shadow-[inset_0_1px_2px_rgba(0,0,0,0.08)]" />
        </div>

        {/* Three Floating White Squircle Tiles (Translucent 3D + Zero-Gravity Drift) */}
        <div className="absolute top-[28px] -inset-x-4 z-20 flex items-center justify-center gap-8">
          {/* Tile 1: Solid Black Envelope (Read & Parse) */}
          <div className="animate-space-left flex h-[74px] w-[74px] items-center justify-center rounded-[20px] border border-[#dcdfe4]/85 bg-gradient-to-b from-white/85 via-[#f9fafb]/78 to-[#eceef2]/72 backdrop-blur-[3px] shadow-[0_18px_36px_-8px_rgba(15,23,42,0.16),0_5px_12px_rgba(15,23,42,0.05),inset_0_2px_2px_rgba(255,255,255,0.95),inset_0_-3px_5px_rgba(15,23,42,0.06)]">
            <svg
              viewBox="0 0 24 24"
              className="h-8 w-8 text-black drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]"
              fill="currentColor"
            >
              <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
          </div>

          {/* Tile 2 (Center Hero): Solid Black Instant Reply Bubble with Lightning Bolt */}
          <div className="animate-space-center flex h-[76px] w-[76px] items-center justify-center rounded-[20px] border border-[#dcdfe4]/85 bg-gradient-to-b from-white/85 via-[#f9fafb]/78 to-[#eceef2]/72 backdrop-blur-[3px] shadow-[0_20px_40px_-8px_rgba(15,23,42,0.18),0_6px_14px_rgba(15,23,42,0.06),inset_0_2px_2px_rgba(255,255,255,0.95),inset_0_-3px_5px_rgba(15,23,42,0.06)]">
            <svg
              viewBox="0 0 24 24"
              className="h-8 w-8 text-black drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8l-4 4V5a2 2 0 0 1 2-2zm9.2 2.5-4.4 5.2h3.1l-.9 3.8 4.4-5.2h-3.1l.9-3.8z"
              />
            </svg>
          </div>

          {/* Tile 3: Solid Black Send / Route */}
          <div className="animate-space-right flex h-[74px] w-[74px] items-center justify-center rounded-[20px] border border-[#dcdfe4]/85 bg-gradient-to-b from-white/85 via-[#f9fafb]/78 to-[#eceef2]/72 backdrop-blur-[3px] shadow-[0_18px_36px_-8px_rgba(15,23,42,0.16),0_5px_12px_rgba(15,23,42,0.05),inset_0_2px_2px_rgba(255,255,255,0.95),inset_0_-3px_5px_rgba(15,23,42,0.06)]">
            <svg
              viewBox="0 0 24 24"
              className="h-7.5 w-7.5 text-black drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]"
              fill="currentColor"
            >
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
