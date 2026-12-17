"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: "Is Slate AI right for my team?",
    answer:
      "If you handle inbound customer calls, support emails, or website live chat, Slate automates up to 98% of routine conversations 24/7 with zero wait time.",
  },
  {
    question: "Can I try Slate without buying?",
    answer:
      "Yes. You can start free, test voice calls and email replies in your live sandbox, and only upgrade when you're ready to go live.",
  },
  {
    question: "How does Slate book meetings on Google Calendar?",
    answer:
      "During any call or chat, Slate checks your team's real-time availability, qualifies the lead, books the slot, and sends out the calendar invite automatically.",
  },
  {
    question: "How long does it take to set up?",
    answer:
      "Most teams go live in under 5 minutes. Forward your business number, connect your support inbox, and sync your help center docs.",
  },
  {
    question: "Do you collect or store data about my customers?",
    answer:
      "Every call, transcript, and email is protected with end-to-end encryption and strict tenant isolation. Your data is never shared or used to train public models.",
  },
  {
    question: "What support do you offer?",
    answer:
      "All plans include 24/7 live chat and email support, plus dedicated onboarding help for forwarding numbers and syncing your calendar.",
  },
  {
    question: "Can I set rules so Slate never issues refunds on its own?",
    answer:
      "Yes. You configure strict guardrails—for example, requiring human approval for refunds over $100 or escalating VIP accounts directly to your team.",
  },
  {
    question: "Can I customize Slate's voice and brand tone?",
    answer:
      "Yes. Choose from natural voice presets, adjust pacing, and add plain-English instructions so every reply matches your exact brand voice.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  const leftColumn = FAQS.slice(0, 4);
  const rightColumn = FAQS.slice(4);

  const renderFaqCard = (item: FaqItem, idx: number) => {
    const isOpen = openIndex === idx;
    return (
      <div
        key={item.question}
        className={`rounded-xl border transition-all duration-150 ease-out active:scale-[0.98] ${
          isOpen
            ? "bg-gradient-to-b from-[#fafafa] to-[#f2f2f4] border-neutral-300/80 shadow-[0_6px_16px_-6px_rgba(15,23,42,0.08),inset_0_1.5px_1px_rgba(255,255,255,1),inset_0_-1px_3px_rgba(0,0,0,0.03)]"
            : "border-neutral-200/75 bg-white shadow-[inset_0_1px_1px_rgba(255,255,255,1),inset_0_-1px_2px_rgba(0,0,0,0.02)] hover:border-neutral-300/80 hover:bg-[#fafafa]"
        }`}
      >
        <button
          type="button"
          onClick={() => toggle(idx)}
          aria-expanded={isOpen}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
        >
          <span className="text-[13.5px] font-medium leading-snug text-neutral-900 font-inter">
            {item.question}
          </span>
          <ChevronDown
            className={`h-4 w-4 shrink-0 text-neutral-400 transition-transform duration-300 ease-out ${
              isOpen ? "rotate-180 text-neutral-700" : ""
            }`}
          />
        </button>

        {/* Smooth Accordion Expand / Collapse Animation */}
        <div
          className={`grid transition-all duration-300 ease-out ${
            isOpen
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <p className="px-5 pb-4 pt-0.5 text-[13px] leading-relaxed text-neutral-500 font-inter">
              {item.answer}
            </p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full px-4 sm:px-10">
      {/* Centered Header */}
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <span className="inline-flex items-center rounded-full border border-neutral-200/70 bg-[#F5F5F6] px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-neutral-500 font-inter">
          F.A.Q
        </span>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight text-neutral-900 sm:text-5xl font-inter">
          Questions &amp; answers
        </h2>
      </div>

      {/* 2 Independent Columns (Opening one card never creates a gap in the other column) */}
      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-3.5 md:grid-cols-2 items-start">
        <div className="space-y-3.5">
          {leftColumn.map((item, i) => renderFaqCard(item, i))}
        </div>
        <div className="space-y-3.5">
          {rightColumn.map((item, i) => renderFaqCard(item, i + 4))}
        </div>
      </div>

      {/* Bottom Helper Strip */}
      <p className="mt-10 text-center text-xs text-neutral-500 font-inter">
        More questions? Visit our{" "}
        <a
          href="#workspace-preview"
          className="mx-0.5 inline-block rounded-md bg-[#F5F5F6] px-2 py-0.5 font-medium text-neutral-800 hover:bg-neutral-200/70 transition-colors"
        >
          docs
        </a>{" "}
        or{" "}
        <a
          href="#top"
          className="mx-0.5 inline-block rounded-md bg-[#F5F5F6] px-2 py-0.5 font-medium text-neutral-800 hover:bg-neutral-200/70 transition-colors"
        >
          send us a message
        </a>
      </p>
    </div>
  );
}
