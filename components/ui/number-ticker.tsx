"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

// Slower, smooth spring dynamics for rolling digits
const STIFFNESS = 42;
const DAMPING = 14;

interface DigitWheelProps {
  targetDigit: string;
  className?: string;
}

function DigitWheel({ targetDigit, className }: DigitWheelProps) {
  const numericValue = parseInt(targetDigit, 10);
  const isDigit = !isNaN(numericValue);

  const [springY, setSpringY] = useState<number>(
    isDigit ? numericValue * -10 : 0,
  );
  const stateRef = useRef({
    pos: isDigit ? numericValue * -10 : 0,
    vel: 0,
    target: isDigit ? numericValue * -10 : 0,
  });

  useEffect(() => {
    if (!isDigit) return;
    const nextTarget = numericValue * -10;
    stateRef.current.target = nextTarget;

    let raf = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const s = stateRef.current;
      const force = -STIFFNESS * (s.pos - s.target);
      const dampingForce = -DAMPING * s.vel;
      const accel = force + dampingForce;

      s.vel += accel * dt;
      s.pos += s.vel * dt;

      if (Math.abs(s.pos - s.target) < 0.02 && Math.abs(s.vel) < 0.05) {
        s.pos = s.target;
        s.vel = 0;
        setSpringY(s.target);
        return;
      }

      setSpringY(s.pos);
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [numericValue, isDigit]);

  if (!isDigit) {
    return (
      <span className={cn("inline-block select-none", className)}>
        {targetDigit}
      </span>
    );
  }

  const distanceToTarget = Math.abs(springY - numericValue * -10);
  const blur = Math.min(distanceToTarget * 0.12, 1.2);
  const scaleY = 1 + Math.min(distanceToTarget * 0.012, 0.08);

  return (
    <span
      className={cn(
        "relative overflow-hidden inline-block select-none h-[1em] w-[0.6em]",
        className,
      )}
    >
      <span
        className="absolute left-0 top-0 flex flex-col justify-start items-center w-full tabular-nums leading-none"
        style={{
          transform: `translateY(${springY}%) scaleY(${scaleY})`,
          filter: blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : undefined,
          transformOrigin: "center center",
          willChange: "transform, filter",
        }}
      >
        {DIGITS.map((digit) => (
          <span
            key={digit}
            className="h-[1em] flex items-center justify-center w-full select-none"
            style={{ height: "1em", lineHeight: "1em" }}
          >
            {digit}
          </span>
        ))}
      </span>
    </span>
  );
}

export interface NumberTickerProps {
  value: number;
  className?: string;
}

export function NumberTicker({ value, className }: NumberTickerProps) {
  const chars = String(value).split("");

  return (
    <span
      className={cn(
        "inline-flex items-center justify-start leading-none tracking-tight tabular-nums",
        className,
      )}
    >
      {chars.map((char, index) => {
        const positionKey = chars.length - 1 - index;
        return <DigitWheel key={`pos-${positionKey}`} targetDigit={char} />;
      })}
    </span>
  );
}
