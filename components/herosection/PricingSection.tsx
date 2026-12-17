"use client";

import React, { useState } from "react";
import { NumberTicker } from "@/components/ui/number-ticker";
import {
  PhoneCall,
  Mail,
  MessageSquare,
  CalendarCheck,
  ShieldCheck,
  FileText,
  Sliders,
  Sparkles,
  GitBranch,
  BarChart2,
  CreditCard,
  Headphones,
  Layers,
  Clock,
} from "lucide-react";

interface PricingSectionProps {
  onSelectPlan?: (planName: string) => void;
}

type BillingCycle = "monthly" | "yearly";

export default function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [billing, setBilling] = useState<BillingCycle>("yearly");

  const plans = [
    {
      name: "Essential",
      subtitle: "For small teams automating calls, inbox replies, and chat.",
      monthlyPrice: 59,
      yearlyPrice: 49,
      featured: false,
      listHeader: "ESSENTIAL PLAN INCLUDES:",
      features: [
        { icon: PhoneCall, text: "500 AI voice minutes / month" },
        { icon: Mail, text: "2,500 automated emails / month" },
        { icon: MessageSquare, text: "24/7 Website Live Chat" },
        { icon: CalendarCheck, text: "Google Calendar demo booking" },
        { icon: ShieldCheck, text: "End-to-end encrypted transcripts" },
        { icon: FileText, text: "Help center & PDF doc sync" },
        { icon: Sliders, text: "Custom brand voice & tone" },
      ],
    },
    {
      name: "Performance",
      subtitle: "For growing teams needing CRM sync and guardrails.",
      monthlyPrice: 189,
      yearlyPrice: 149,
      featured: true,
      listHeader: "EVERYTHING IN ESSENTIAL, PLUS:",
      features: [
        { icon: PhoneCall, text: "2,500 AI voice minutes / month" },
        { icon: Mail, text: "15,000 automated emails / month" },
        { icon: GitBranch, text: "Multi-number & inbox routing" },
        { icon: Layers, text: "HubSpot & Salesforce CRM sync" },
        { icon: ShieldCheck, text: "Custom approval guardrails" },
        { icon: CreditCard, text: "Stripe billing & invoice lookup" },
        { icon: BarChart2, text: "Real-time call & chat analytics" },
      ],
    },
    {
      name: "Scale",
      subtitle: "For high-volume operations and dedicated support.",
      monthlyPrice: 625,
      yearlyPrice: 499,
      featured: false,
      listHeader: "EVERYTHING IN PERFORMANCE, PLUS:",
      features: [
        { icon: PhoneCall, text: "15,000+ AI voice minutes / month" },
        { icon: Sparkles, text: "Unlimited email & live chat" },
        { icon: Headphones, text: "Custom voice cloning" },
        { icon: Clock, text: "Custom SLA & data retention" },
        { icon: ShieldCheck, text: "Dedicated account manager" },
        { icon: Layers, text: "Priority onboarding & integration" },
      ],
    },
  ];

  return (
    <div id="pricing" className="w-full px-4 sm:px-10 scroll-mt-24">
      {/* Centered Header */}
      <div className="mx-auto max-w-xl text-center">
        <span className="inline-flex items-center rounded-full border border-neutral-200/70 bg-[#F5F5F6] px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-neutral-500 font-inter">
          PRICING
        </span>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight text-neutral-900 sm:text-5xl font-inter leading-[1.1]">
          Choose a plan
          <br />
          that fits your needs
        </h2>
        <p className="mt-4 text-sm text-neutral-500 font-inter">
          All of our plans include a{" "}
          <span className="font-semibold text-neutral-800">
            7-day free trial.
          </span>
        </p>

        {/* Monthly / Yearly (-20%) Smooth Sliding Toggle */}
        <div className="relative mt-7 inline-grid grid-cols-2 items-center rounded-xl border border-neutral-200/80 bg-[#F5F5F6] p-1 font-inter">
          {/* Smooth Sliding White Active Pill */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-lg bg-white shadow-xs transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform:
                billing === "yearly" ? "translateX(100%)" : "translateX(0%)",
            }}
          />

          <button
            type="button"
            onClick={() => setBilling("monthly")}
            className={`relative z-10 rounded-lg px-4 py-2 text-xs font-medium transition-colors duration-200 active:scale-[0.97] cursor-pointer text-center ${
              billing === "monthly"
                ? "text-neutral-900"
                : "text-neutral-500 hover:text-neutral-800"
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBilling("yearly")}
            className={`relative z-10 inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-xs font-medium transition-colors duration-200 active:scale-[0.97] cursor-pointer ${
              billing === "yearly"
                ? "text-neutral-900"
                : "text-neutral-500 hover:text-neutral-800"
            }`}
          >
            <span>Yearly</span>
            <span className="rounded-md bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold text-blue-600">
              -20%
            </span>
          </button>
        </div>
      </div>

      {/* 3-Column Pricing Grid */}
      <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 lg:grid-cols-3 items-stretch">
        {plans.map((plan) => {
          const price =
            billing === "yearly" ? plan.yearlyPrice : plan.monthlyPrice;
          const isDark = plan.featured;

          return (
            <div
              key={plan.name}
              className={`flex flex-col rounded-[20px] border p-0.5 overflow-hidden transition-shadow ${
                isDark
                  ? "border-neutral-800 bg-[#121214] text-white shadow-[inset_0_2px_10px_rgba(0,0,0,0.45),0_24px_60px_-15px_rgba(15,23,42,0.35)]"
                  : "border-neutral-200/80 bg-[#F4F5F7] text-neutral-900 shadow-[inset_0_2px_10px_rgba(15,23,42,0.05),0_8px_24px_-8px_rgba(15,23,42,0.06)]"
              }`}
            >
              {/* Raised Top Plan Header Box with tight outer gap */}
              <div
                className={`rounded-2xl border px-5 py-4 ${
                  isDark
                    ? "border-neutral-800 bg-linear-to-b from-[#232327] to-[#1b1b1f] shadow-[0_6px_16px_-4px_rgba(0,0,0,0.35),inset_0_1px_8px_rgba(255,255,255,0.09)]"
                    : "border-neutral-200/70 bg-white shadow-[0_6px_16px_-4px_rgba(15,23,42,0.07)]"
                }`}
              >
                <h3 className="text-lg font-semibold font-inter">
                  {plan.name}
                </h3>
                <p
                  className={`mt-1 text-xs leading-relaxed font-inter ${
                    isDark ? "text-neutral-400" : "text-neutral-500"
                  }`}
                >
                  {plan.subtitle}
                </p>
              </div>

              {/* Price + CTA + Features */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-baseline gap-1.5 font-inter">
                  <span className="text-4xl font-semibold tracking-tight inline-flex items-center">
                    <span>$</span>
                    <NumberTicker value={price} />
                  </span>
                  <span
                    className={`text-xs font-medium ${
                      isDark ? "text-neutral-400" : "text-neutral-500"
                    }`}
                  >
                    / Month
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan?.(plan.name)}
                  className={`mt-6 w-full rounded-full py-2.5 text-xs font-semibold font-inter transition-all cursor-pointer active:scale-[0.98] ${
                    isDark
                      ? "text-white bg-gradient-to-b from-[#5582ff] via-[#3b66f5] to-[#1e40af] shadow-[0_3px_10px_-2px_rgba(37,99,235,0.22),inset_0_0_10px_rgba(255,255,255,0.22)] hover:brightness-105"
                      : "border border-neutral-200/90 bg-white text-neutral-900 shadow-xs hover:bg-neutral-50"
                  }`}
                >
                  Start free trial
                </button>

                <p
                  className={`mt-7 mb-4 font-mono text-[10px] font-semibold tracking-wider ${
                    isDark ? "text-neutral-400" : "text-neutral-400"
                  }`}
                >
                  {plan.listHeader}
                </p>

                <ul className="space-y-3">
                  {plan.features.map((feat) => {
                    const Icon = feat.icon;
                    return (
                      <li
                        key={feat.text}
                        className={`flex items-center gap-2.5 text-xs font-inter ${
                          isDark ? "text-neutral-300" : "text-neutral-600"
                        }`}
                      >
                        <Icon
                          className={`h-3.5 w-3.5 shrink-0 ${
                            isDark ? "text-neutral-400" : "text-neutral-400"
                          }`}
                        />
                        <span>{feat.text}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
