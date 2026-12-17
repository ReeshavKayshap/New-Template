"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { Lock, LockOpen } from "lucide-react";

const START_ANGLE = -115; // 0 on meter (bottom-left)
const MAX_SWEEP_DEG = 177; // sweeps up and over to +62deg (final position)
const SWEEP_DURATION_MS = 2600;

const MATRIX_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>+=*#/";

function EncryptedMatrixBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const colW = 13;
    const rowH = 14;
    let cols = 0;
    let rows = 0;
    let grid: { char: string; alpha: number }[][] = [];

    interface Stream {
      col: number;
      y: number;
      length: number;
      speed: number;
      delay: number;
    }
    let streams: Stream[] = [];

    const randomChar = () =>
      MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)];

    const initGrid = (width: number, height: number) => {
      cols = Math.max(1, Math.ceil(width / colW));
      rows = Math.max(1, Math.ceil(height / rowH));

      grid = Array.from({ length: rows }, () =>
        Array.from({ length: cols }, () => ({
          char: randomChar(),
          alpha: 0.08 + Math.random() * 0.16,
        })),
      );

      const streamCount = Math.max(4, Math.floor(cols / 4));
      streams = Array.from({ length: streamCount }, (_, idx) => ({
        col: Math.floor((idx * cols) / streamCount + Math.random() * 2) % cols,
        y:
          Math.random() > 0.45
            ? -Math.random() * 4
            : Math.floor(Math.random() * Math.max(1, rows * 0.45)),
        length: 5 + Math.floor(Math.random() * 5),
        speed: 0.045 + Math.random() * 0.045,
        delay: Math.floor(Math.random() * 60),
      }));
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = window.devicePixelRatio || 1;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initGrid(w, h);
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    let frameId = 0;
    let tick = 0;

    const render = () => {
      tick++;
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;

      ctx.clearRect(0, 0, w, h);
      ctx.font =
        "500 9.5px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      // Slowly mutate a few random background characters
      if (tick % 8 === 0 && rows > 0 && cols > 0) {
        for (let i = 0; i < 3; i++) {
          const r = Math.floor(Math.random() * rows);
          const c = Math.floor(Math.random() * cols);
          grid[r][c].char = randomChar();
        }
      }

      // Advance vertical blue streams
      for (const s of streams) {
        if (s.delay > 0) {
          s.delay--;
          continue;
        }
        s.y += s.speed;
        if (Math.floor(s.y) >= 0 && Math.floor(s.y) < rows && tick % 6 === 0) {
          grid[Math.floor(s.y)][s.col].char = randomChar();
        }
        if (s.y - s.length > rows) {
          s.col = Math.floor(Math.random() * cols);
          s.y =
            Math.random() > 0.4
              ? 0
              : Math.floor(Math.random() * Math.max(1, rows * 0.45));
          s.length = 5 + Math.floor(Math.random() * 5);
          s.speed = 0.045 + Math.random() * 0.045;
          s.delay = 15 + Math.floor(Math.random() * 50);
        }
      }

      // Draw character matrix
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cell = grid[r][c];
          let blueStrength = 0;

          for (const s of streams) {
            if (s.delay > 0 || s.col !== c) continue;
            const dist = s.y - r;
            if (dist >= 0 && dist <= s.length) {
              const strength = 1 - dist / s.length;
              if (strength > blueStrength) blueStrength = strength;
            }
          }

          if (blueStrength > 0) {
            ctx.fillStyle = `rgba(37, 99, 235, ${0.22 + blueStrength * 0.62})`;
          } else {
            ctx.fillStyle = `rgba(148, 163, 184, ${cell.alpha})`;
          }

          ctx.fillText(cell.char, c * colW + colW / 2, r * rowH + rowH / 2);
        }
      }

      frameId = requestAnimationFrame(render);
    };

    frameId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frameId);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{
        maskImage: "linear-gradient(to bottom, black 45%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, black 45%, transparent 100%)",
      }}
    />
  );
}

export default function SecurityDialVisual() {
  const [progress, setProgress] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const needleGradId = useId();

  // Trigger 0 -> 100 sweep when scrolled into view, then lock & turn green on arrival
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let startTimer: ReturnType<typeof setTimeout> | undefined;
    let lockTimer: ReturnType<typeof setTimeout> | undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startTimer = setTimeout(() => {
            setProgress(100);
            lockTimer = setTimeout(() => {
              setIsLocked(true);
            }, SWEEP_DURATION_MS);
          }, 150);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (startTimer) clearTimeout(startTimer);
      if (lockTimer) clearTimeout(lockTimer);
    };
  }, []);

  const needleAngle = START_ANGLE + (progress / 100) * MAX_SWEEP_DEG;

  return (
    <div
      ref={containerRef}
      className="relative flex h-full w-full items-center justify-center overflow-hidden select-none"
    >
      {/* Encrypted Character Matrix Background with Falling Blue Lines */}
      <EncryptedMatrixBg />

      {/* Soft Frosted Window Backdrop behind the Dial (fades out at bottom) */}
      <div
        className="absolute bottom-0 h-34 w-[86%] rounded-t-2xl border border-b-0 border-neutral-200/80 bg-white/90 shadow-[0_2px_12px_rgba(0,0,0,0.03)]"
        style={{
          maskImage: "linear-gradient(to bottom, black 35%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 35%, transparent 100%)",
        }}
      >
        <div className="flex items-center gap-1.5 border-b border-neutral-100 px-3.5 py-2.5">
          <span className="h-2 w-2 rounded-full bg-neutral-200" />
          <span className="h-2 w-2 rounded-full bg-neutral-200" />
          <span className="h-2 w-2 rounded-full bg-neutral-200" />
        </div>
      </div>

      {/* Centerpiece: Clean 3D Tactile Gauge Dial (non-clickable) */}
      <div className="relative z-10 flex h-42 w-42 items-center justify-center rounded-full border border-[#d9dade] bg-gradient-to-b from-white via-[#f3f4f6] to-[#e2e3e7] p-[11px] shadow-[0_16px_34px_-8px_rgba(15,23,42,0.18),0_4px_12px_rgba(15,23,42,0.07),inset_0_2px_2px_rgba(255,255,255,1),inset_0_-2px_4px_rgba(0,0,0,0.05)]">
        {/* Recessed Inner Track + Glowing Blue Groove */}
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border border-black/[0.06] bg-gradient-to-b from-[#c9cbd1] via-[#dfe1e5] to-[#f1f2f5] p-[7px] shadow-[inset_0_5px_10px_rgba(0,0,0,0.16),inset_0_-2px_4px_rgba(255,255,255,0.8)]">
          {/* Static Gauge Range Mask (clips bottom gap below -115deg / +115deg) */}
          <div
            className="pointer-events-none absolute inset-0 rounded-full blur-[1.1px]"
            style={{
              maskImage:
                "conic-gradient(from 245deg, black 0deg, black 230deg, transparent 230deg, transparent 360deg)",
              WebkitMaskImage:
                "conic-gradient(from 245deg, black 0deg, black 230deg, transparent 230deg, transparent 360deg)",
            }}
          >
            {/* Dynamic Blue Trail locked to the Needle */}
            <div
              className="h-full w-full rounded-full"
              style={{
                transform: `rotate(${needleAngle}deg)`,
                transition: `transform ${SWEEP_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                background:
                  "conic-gradient(from 0deg, transparent 0deg, transparent 195deg, rgba(99, 102, 241, 0.08) 235deg, rgba(59, 130, 246, 0.35) 285deg, #0044ff 325deg, #0284c7 352deg, rgba(56, 189, 248, 0.95) 359deg, transparent 360deg)",
              }}
            />
          </div>

          {/* Inner Raised Dial Face */}
          <div className="relative z-10 flex h-full w-full items-center justify-center rounded-full border border-white/90 bg-gradient-to-b from-[#fafafc] via-[#eff0f3] to-[#e0e2e6] shadow-[0_6px_14px_rgba(0,0,0,0.16),0_1px_3px_rgba(0,0,0,0.08),inset_0_1.5px_1.5px_rgba(255,255,255,0.95)]">
            {/* Radial Tick Marks */}
            <svg
              className="pointer-events-none absolute inset-1.5 h-[calc(100%-12px)] w-[calc(100%-12px)]"
              viewBox="0 0 100 100"
            >
              {[-125, -100, -75, -50, -25, 0, 25, 50, 75, 100, 125].map(
                (deg) => (
                  <line
                    key={deg}
                    x1="50"
                    y1="5.5"
                    x2="50"
                    y2="11"
                    stroke="#9ca3af"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    opacity="0.85"
                    transform={`rotate(${deg} 50 50)`}
                  />
                ),
              )}
              {/* Subtle Inner Concentric Arc */}
              <path
                d="M 24 66 A 29 29 0 1 1 76 66"
                fill="none"
                stroke="#c9ccd2"
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.85"
              />
            </svg>

            {/* Center Recessed Pivot Ring */}
            <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-b from-[#d0d2d7] to-[#e7e8ec] shadow-[inset_0_2px_5px_rgba(0,0,0,0.18),0_1px_0_rgba(255,255,255,0.8)]">
              {/* Pixel-centered wrapper for the needle */}
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-[100px] w-[100px] -translate-x-1/2 -translate-y-1/2">
                {/* Tapered Razor-Sharp Blue Gauge Needle */}
                <svg
                  viewBox="0 0 100 100"
                  className="h-full w-full overflow-visible drop-shadow-[0_2px_5px_rgba(37,99,235,0.4)]"
                  style={{
                    transform: `rotate(${needleAngle}deg)`,
                    transition: `transform ${SWEEP_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                  }}
                >
                <defs>
                  <linearGradient
                    id={needleGradId}
                    x1="50"
                    y1="52"
                    x2="50"
                    y2="8"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#003cff" />
                    <stop offset="65%" stopColor="#1d6bff" />
                    <stop offset="100%" stopColor="#38bdf8" />
                  </linearGradient>
                </defs>
                {/* Sharp Tapered Needle Blade */}
                <path
                  d="M 46.5 49 L 49.3 8.5 Q 50 7 50.7 8.5 L 53.5 49 Z"
                  fill={`url(#${needleGradId})`}
                />
                {/* Smooth Round Center Hub */}
                <circle cx="50" cy="50" r="8.5" fill="#003cff" />
                </svg>
              </div>
            </div>

            {/* Lock Status Emblem: Unlocked during sweep, turns Locked & Green at final position */}
            <div className="pointer-events-none absolute bottom-3.5 flex items-center justify-center">
              {isLocked ? (
                <Lock className="h-4 w-4 text-emerald-500 scale-110 transition-all duration-300" />
              ) : (
                <LockOpen className="h-4 w-4 text-neutral-400/80 transition-all duration-300" />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
