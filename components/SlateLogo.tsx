import React from "react";
import { cn } from "@/lib/utils";

interface SlateLogoProps {
  className?: string;
}

export default function SlateLogo({ className }: SlateLogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className ?? "h-6 w-6")}
    >
      {/* Left & Right Gray Pillars + Base Feet */}
      <path
        d="M6.5 7.5V19M4 19H9M17.5 7.5V19M15 19H20"
        stroke="#8e8e93"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      {/* Top Black Ball Caps */}
      <circle cx="6.5" cy="5.5" r="2.2" fill="#000000" />
      <circle cx="17.5" cy="5.5" r="2.2" fill="#000000" />
      {/* Curved Black Connecting Arc */}
      <path
        d="M9 7.8Q12 10.2 15 7.8"
        stroke="#000000"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}
