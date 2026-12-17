"use client";

import React from "react";
import FeatureCard from "./features/FeatureCard";
import SecurityDialVisual from "./features/SecurityDialVisual";
import EmailTilesVisual from "./features/EmailTilesVisual";
import LiveConversionVisual from "./features/LiveConversionVisual";
import type { FeatureCardProps } from "./features/types";

export default function FeatureCards() {
  const features: FeatureCardProps[] = [
    {
      title: "Encrypted & Secure by Design",
      description:
        "Every call, transcript, and customer record is protected with end-to-end encryption and strict data isolation—zero third-party sharing.",
      visual: <SecurityDialVisual />,
    },
    {
      title: "Instant Email Management",
      description:
        "Reads customer emails and tickets, writes personalized replies in seconds, and automatically routes complex issues to your team.",
      visual: <EmailTilesVisual />,
    },
    {
      title: "Live Chat & Conversions",
      description:
        "Engages website visitors 24/7, answers product questions, and guides high-intent buyers through checkout to boost revenue.",
      visual: <LiveConversionVisual />,
    },
  ];

  return (
    <div className="w-full px-10">
      {/* Section Header */}
      <div className="pt-5 mb-14 max-w-xl flex flex-col gap-4">
        <h2 className="text-4xl font-medium leading-14.5 tracking-tight text-neutral-900 sm:text-5xl font-inter">
          Every customer channel, handled automatically.
        </h2>
        <p className="text-[16px] font-medium text-neutral-900 font-inter">
          Natural voice calls, instant inbox triage, and high-converting live
          chat working together around the clock.
        </p>
      </div>

      {/* 3-Column Feature Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </div>
    </div>
  );
}
