"use client";

import React, { useEffect, useRef, useState } from "react";
import { DottedGlowBackground } from "@/components/ui/dotted-glow-background";
import {
  ArrowRight,
  Search,
  Headphones,
  CalendarCheck,
  Mail,
  Inbox,
  Star,
  Clock,
  Send,
  FileText,
  Pencil,
  Reply,
  Forward,
  Plus,
  Video,
  CheckCircle2,
  PhoneCall,
  MessageSquare,
} from "lucide-react";

interface WorkflowStep {
  id: string;
  step: string;
  title: string;
  description: string;
}

const STEPS: WorkflowStep[] = [
  {
    id: "analytics",
    step: "01",
    title: "Real-time call & channel analytics",
    description:
      "Monitor inbound call volume, channel mix, and AI resolution outcomes across every line in one live dashboard.",
  },
  {
    id: "messaging",
    step: "02",
    title: "Instant chat & calendar booking",
    description:
      "Engage customers across SMS and live chat, qualify leads in seconds, and book Google Calendar demos automatically.",
  },
  {
    id: "email",
    step: "03",
    title: "Automated support email inbox",
    description:
      "Read incoming customer emails, verify billing details, and send personalized replies with attachments in seconds.",
  },
];

function AnalyticsWindowPreview() {
  const bars = [
    { dark: 18, mid: 54 },
    { dark: 20, mid: 50 },
    { dark: 16, mid: 56 },
    { dark: 14, mid: 54 },
    { dark: 22, mid: 56 },
    { dark: 12, mid: 42 },
    { dark: 16, mid: 56 },
    { dark: 20, mid: 52 },
    { dark: 14, mid: 58 },
    { dark: 18, mid: 54 },
    { dark: 16, mid: 58 },
    { dark: 20, mid: 50 },
    { dark: 18, mid: 56 },
    { dark: 14, mid: 54 },
    { dark: 56, mid: 18 },
    { dark: 58, mid: 16 },
    { dark: 54, mid: 18 },
    { dark: 60, mid: 14 },
    { dark: 54, mid: 18 },
    { dark: 56, mid: 16 },
    { dark: 52, mid: 20 },
    { dark: 56, mid: 16 },
    { dark: 54, mid: 18 },
    { dark: 58, mid: 16 },
  ];

  const outcomes = [
    { name: "Demo Booked", count: "298K", pct: 75, icon: CalendarCheck },
    { name: "Billing Resolved", count: "94K", pct: 48, icon: Mail },
    { name: "Voice Answered", count: "41K", pct: 32, icon: PhoneCall },
    { name: "Plan Upgraded", count: "26K", pct: 22, icon: MessageSquare },
    { name: "Ticket Routed", count: "19K", pct: 16, icon: Inbox },
  ];

  const agents = [
    { name: "Sales Voice", tasks: "2.4K calls", initials: "SV", bg: "bg-blue-100 text-blue-700" },
    { name: "Billing Desk", tasks: "1.9K emails", initials: "BD", bg: "bg-emerald-100 text-emerald-700" },
    { name: "Demo Bot", tasks: "1.6K booked", initials: "DB", bg: "bg-indigo-100 text-indigo-700" },
    { name: "VIP Line", tasks: "980 calls", initials: "VL", bg: "bg-amber-100 text-amber-700" },
    { name: "Night Shift", tasks: "840 chats", initials: "NS", bg: "bg-sky-100 text-sky-700" },
    { name: "Onboarding", tasks: "710 emails", initials: "OB", bg: "bg-rose-100 text-rose-700" },
  ];

  return (
    <div className="animate-fade-slide-up flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/80 bg-white shadow-[0_24px_60px_-15px_rgba(15,23,42,0.28)]">
      {/* macOS Window Header */}
      <div className="flex shrink-0 items-center gap-1.5 border-b border-neutral-100 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
      </div>

      {/* 2x2 Analytics Grid */}
      <div className="grid flex-1 grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-neutral-100">
        {/* Top-Left: Call & Chat Volume Line Chart */}
        <div className="p-4 border-b border-neutral-100">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-neutral-900 font-inter">
              Call Volume
            </span>
            <span className="text-[10.5px] text-neutral-500 font-inter">
              Aug 5 · <span className="font-medium text-neutral-800">25.8K handled</span>
            </span>
          </div>
          <div className="relative h-24 w-full">
            <svg viewBox="0 0 260 90" className="h-full w-full overflow-visible">
              <defs>
                <linearGradient id="areaBlue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M 0 65 L 22 48 L 44 42 L 56 66 L 78 46 L 102 36 L 116 64 L 140 44 L 164 34 L 178 60 L 200 42 L 216 24 L 232 30 L 246 54 L 260 46 L 260 90 L 0 90 Z"
                fill="url(#areaBlue)"
              />
              <path
                d="M 0 65 L 22 48 L 44 42 L 56 66 L 78 46 L 102 36 L 116 64 L 140 44 L 164 34 L 178 60 L 200 42 L 216 24 L 232 30 L 246 54 L 260 46"
                fill="none"
                stroke="#2563eb"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <line
                x1="216"
                y1="24"
                x2="216"
                y2="86"
                stroke="#cbd5e1"
                strokeDasharray="2 2"
                strokeWidth="1"
              />
              <circle cx="216" cy="24" r="3" fill="#2563eb" />
            </svg>
          </div>
          <div className="mt-1 flex justify-between text-[9.5px] text-neutral-400 font-inter">
            <span>Jul 12</span>
            <span>Jul 27</span>
            <span>Aug 11</span>
          </div>
        </div>

        {/* Top-Right: Channel Mix Bars */}
        <div className="p-4 border-b border-neutral-100">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-neutral-900 font-inter">
              Channel Mix
            </span>
            <span className="text-[10.5px] text-neutral-500 font-inter">
              Aug 5 · <span className="font-medium text-neutral-800">Voice 75%</span>
            </span>
          </div>
          <div className="flex h-24 items-end justify-between gap-[3px]">
            {bars.map((b, idx) => (
              <div
                key={idx}
                className="flex flex-1 flex-col justify-end h-full bg-neutral-100/80 rounded-t-[1px] overflow-hidden"
              >
                <div
                  style={{ height: `${b.mid}%` }}
                  className="w-full bg-neutral-200/90"
                />
                <div
                  style={{ height: `${b.dark}%` }}
                  className="w-full bg-neutral-400/70"
                />
              </div>
            ))}
          </div>
          <div className="mt-1 flex justify-between text-[9.5px] text-neutral-400 font-inter">
            <span>Jul 12</span>
            <span>Jul 27</span>
            <span>Aug 11</span>
          </div>
        </div>

        {/* Bottom-Left: Top Outcomes */}
        <div className="p-4 space-y-2.5">
          {outcomes.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.name}
                className="flex items-center justify-between text-[11px] font-inter"
              >
                <span className="flex items-center gap-2 text-neutral-700 font-medium">
                  <Icon className="h-3.5 w-3.5 text-neutral-400" />
                  {item.name}
                </span>
                <span className="flex items-center gap-2 font-mono text-[10.5px] text-neutral-800">
                  {item.count}
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 -rotate-90">
                    <circle
                      cx="8"
                      cy="8"
                      r="6"
                      fill="none"
                      stroke="#e5e7eb"
                      strokeWidth="2"
                    />
                    <circle
                      cx="8"
                      cy="8"
                      r="6"
                      fill="none"
                      stroke="#2563eb"
                      strokeWidth="2"
                      strokeDasharray="37.7"
                      strokeDashoffset={37.7 - (item.pct / 100) * 37.7}
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </div>
            );
          })}
        </div>

        {/* Bottom-Right: AI Agent Adoption */}
        <div className="p-4">
          <p className="text-xs font-semibold text-neutral-900 font-inter mb-3">
            Adoption
          </p>
          <div className="grid grid-cols-3 gap-y-3 gap-x-2 text-center">
            {agents.map((ag) => (
              <div key={ag.name} className="flex flex-col items-center">
                <div
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-[9.5px] font-bold ${ag.bg}`}
                >
                  {ag.initials}
                </div>
                <p className="mt-1 text-[10px] font-medium text-neutral-800 truncate w-full">
                  {ag.name}
                </p>
                <p className="text-[9px] text-neutral-400">{ag.tasks}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MessagingWindowPreview() {
  return (
    <div className="animate-fade-slide-up h-full w-full overflow-hidden rounded-2xl border border-white/80 bg-white shadow-[0_24px_60px_-15px_rgba(15,23,42,0.28)]">
      <div className="grid h-full grid-cols-1 sm:grid-cols-12">
        {/* Left Conversations Sidebar */}
        <div className="sm:col-span-5 border-b sm:border-b-0 sm:border-r border-neutral-100 bg-[#fbfbfc] p-3">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            </div>
            <span className="text-[10px] text-neutral-400 font-medium">Live</span>
          </div>

          <div className="mb-3 flex items-center gap-1.5 rounded-lg border border-neutral-200/80 bg-white px-2.5 py-1.5 text-[11px] text-neutral-400">
            <Search className="h-3 w-3" />
            <span>Search</span>
          </div>

          <div className="space-y-1.5">
            <div className="rounded-xl bg-[#2563eb] p-2.5 text-white shadow-xs">
              <div className="flex items-center justify-between text-[11px] font-semibold">
                <span>Enterprise Demo</span>
                <span className="text-[9.5px] opacity-85">9:42 AM</span>
              </div>
              <p className="mt-0.5 text-[10px] opacity-90 truncate">
                Booked for Tue, 2:00 PM
              </p>
            </div>

            {[
              {
                name: "Billing Inquiry",
                time: "9:30 AM",
                preview: "October PDF invoice sent",
                dot: true,
              },
              {
                name: "Plan Upgrade",
                time: "9:12 AM",
                preview: "Pro checkout ($499) completed",
              },
              {
                name: "VIP Support",
                time: "Monday",
                preview: "Call summary synced to CRM",
              },
            ].map((thread) => (
              <div
                key={thread.name}
                className="relative rounded-xl p-2.5 hover:bg-neutral-100/80 transition-colors"
              >
                {thread.dot && (
                  <span className="absolute left-1 top-4 h-1.5 w-1.5 rounded-full bg-blue-600" />
                )}
                <div className="flex items-center justify-between text-[11px] font-semibold text-neutral-800 pl-1.5">
                  <span>{thread.name}</span>
                  <span className="text-[9.5px] font-normal text-neutral-400">
                    {thread.time}
                  </span>
                </div>
                <p className="mt-0.5 text-[10px] text-neutral-500 truncate pl-1.5">
                  {thread.preview}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Live Thread */}
        <div className="sm:col-span-7 flex flex-col justify-between p-3.5 bg-white">
          <div>
            <div className="flex items-center justify-between pb-2.5 border-b border-neutral-100">
              <div className="w-5" />
              <div className="text-center">
                <div className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-white">
                  <Headphones className="h-3 w-3" />
                </div>
                <p className="mt-0.5 text-[10.5px] font-semibold text-neutral-900">
                  Slate AI
                </p>
                <p className="text-[9px] text-neutral-400">Today 9:41 AM</p>
              </div>
              <Video className="h-3.5 w-3.5 text-neutral-400" />
            </div>

            <div className="mt-3 space-y-2.5">
              <div className="flex justify-end">
                <div className="max-w-[82%] rounded-2xl rounded-br-xs bg-[#2563eb] px-3 py-1.5 text-[10.5px] text-white">
                  Hi! Can we book a 50-seat demo for Tuesday?
                </div>
              </div>

              <div className="flex justify-start">
                <div className="max-w-[84%] rounded-2xl rounded-bl-xs bg-neutral-100 px-3 py-2 text-[10.5px] leading-relaxed text-neutral-800">
                  Yes! Tuesday at 2:00 PM is open on your team&apos;s Google
                  Calendar. Shall I lock it in?
                </div>
              </div>

              <div className="flex justify-end">
                <div className="max-w-[75%] rounded-2xl rounded-br-xs bg-[#2563eb] px-3 py-1.5 text-[10.5px] text-white">
                  Yes, please book it and send the invite.
                </div>
              </div>

              <div className="flex justify-start">
                <div className="max-w-[88%] rounded-2xl rounded-bl-xs bg-neutral-100 px-3 py-2 text-[10.5px] leading-relaxed text-neutral-800">
                  Booked for Tuesday at 2:00 PM. Calendar invite &amp; summary
                  dispatched.
                  <div className="mt-2 flex items-center gap-2 rounded-xl border border-neutral-200 bg-white p-2">
                    <CalendarCheck className="h-4 w-4 text-blue-600 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold text-neutral-900 truncate">
                        Enterprise Demo · 50 Seats
                      </p>
                      <p className="text-[9px] text-emerald-600 font-medium">
                        Confirmed · Google Calendar
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2 pt-2 border-t border-neutral-100">
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-neutral-200 text-neutral-500">
              <Plus className="h-3.5 w-3.5" />
            </span>
            <div className="flex-1 rounded-full border border-neutral-200 px-3 py-1 text-[10.5px] text-neutral-400">
              Message Slate AI...
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function EmailWindowPreview() {
  return (
    <div className="animate-fade-slide-up flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/80 bg-white shadow-[0_24px_60px_-15px_rgba(15,23,42,0.28)]">
      {/* Top Bar */}
      <div className="flex shrink-0 items-center justify-between border-b border-neutral-100 px-4 py-2.5">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          <span className="flex items-center gap-1.5 text-xs font-semibold text-neutral-700 font-inter">
            <Mail className="h-3.5 w-3.5 text-blue-600" />
            Slate Mail
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-[11px] text-neutral-400 w-56">
          <Search className="h-3 w-3" />
          <span>Search mail</span>
        </div>

        <div className="h-6 w-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-semibold">
          R
        </div>
      </div>

      {/* Sidebar + Email Thread */}
      <div className="grid flex-1 grid-cols-1 sm:grid-cols-12">
        {/* Left Folders */}
        <div className="sm:col-span-4 border-b sm:border-b-0 sm:border-r border-neutral-100 p-3 bg-[#fbfbfc]">
          <div className="mb-3 inline-flex w-full items-center gap-2 rounded-xl bg-sky-100 px-3 py-2 text-xs font-semibold text-sky-900">
            <Pencil className="h-3.5 w-3.5" />
            Compose
          </div>

          <div className="space-y-1 text-[11px]">
            <div className="flex items-center justify-between rounded-full bg-blue-100/80 px-3 py-1.5 font-semibold text-blue-900">
              <span className="flex items-center gap-2">
                <Inbox className="h-3.5 w-3.5" />
                Inbox
              </span>
              <span>24</span>
            </div>
            {[
              { icon: Star, label: "Starred" },
              { icon: Clock, label: "Auto-Replied", count: "18" },
              { icon: Send, label: "Sent" },
              { icon: FileText, label: "Drafts", count: "3" },
            ].map((folder) => {
              const Icon = folder.icon;
              return (
                <div
                  key={folder.label}
                  className="flex items-center justify-between px-3 py-1.5 text-neutral-600"
                >
                  <span className="flex items-center gap-2">
                    <Icon className="h-3.5 w-3.5 text-neutral-400" />
                    {folder.label}
                  </span>
                  {folder.count && (
                    <span className="text-[10px] text-neutral-400">
                      {folder.count}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Thread */}
        <div className="sm:col-span-8 flex flex-col justify-between p-4">
          <div>
            <div className="flex items-center gap-2 pb-3 border-b border-neutral-100">
              <h4 className="text-xs font-semibold text-neutral-900 font-inter">
                October Invoice &amp; Billing Card Update
              </h4>
              <span className="rounded bg-neutral-100 px-1.5 py-0.5 text-[9.5px] font-medium text-neutral-500">
                Inbox
              </span>
            </div>

            <div className="divide-y divide-neutral-100 text-[11px]">
              <div className="flex items-center justify-between py-2.5 gap-2">
                <div className="min-w-0">
                  <span className="font-semibold text-neutral-900 mr-1.5">
                    Maya Patel
                  </span>
                  <span className="text-neutral-500 truncate">
                    Can you resend our October invoice &amp; update our card?
                  </span>
                </div>
                <span className="text-[10px] text-neutral-400 shrink-0">
                  2:34 PM
                </span>
              </div>

              <div className="flex items-center justify-between py-2.5 gap-2">
                <div className="min-w-0">
                  <span className="font-semibold text-neutral-900 mr-1.5">
                    Slate AI
                  </span>
                  <span className="text-neutral-500 truncate">
                    Verified account #8492 &amp; sent secure card update link.
                  </span>
                </div>
                <span className="text-[10px] text-neutral-400 shrink-0">
                  2:34 PM
                </span>
              </div>

              <div className="py-3">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-white">
                      <Headphones className="h-3 w-3" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold text-neutral-900">
                        Slate AI{" "}
                        <span className="font-normal text-neutral-400">
                          &lt;agent@slate.ai&gt;
                        </span>
                      </p>
                      <p className="text-[9.5px] text-neutral-400">to Maya</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-600">
                    <CheckCircle2 className="h-3 w-3" />
                    Replied in 4s
                  </span>
                </div>
                <p className="text-[11px] leading-relaxed text-neutral-700 pl-8">
                  Done! Your October PDF invoice is attached and your billing
                  card is updated. Ticket marked resolved.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-3 border-t border-neutral-100">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-3 py-1 text-[10.5px] font-medium text-neutral-600">
              <Reply className="h-3 w-3" />
              Reply
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-3 py-1 text-[10.5px] font-medium text-neutral-600">
              <Forward className="h-3 w-3" />
              Forward
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

const STEP_DURATION_MS = 4500;

export default function WorkflowSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [fillProgress, setFillProgress] = useState<number>(0);
  const [isInView, setIsInView] = useState<boolean>(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const activeStep = STEPS[activeIndex].id;

  // Observe when section enters viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Fill active step with glowing particles 0 -> 100%, then advance to next step
  useEffect(() => {
    if (!isInView) return;

    let raf = 0;
    let startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, (elapsed / STEP_DURATION_MS) * 100);
      setFillProgress(pct);

      if (pct >= 100) {
        setActiveIndex((prev) => (prev + 1) % STEPS.length);
        startTime = performance.now();
        setFillProgress(0);
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [activeIndex, isInView]);

  const handleStepClick = (idx: number) => {
    setActiveIndex(idx);
    setFillProgress(0);
  };

  return (
    <div ref={sectionRef} className="w-full px-10">
      {/* Section Header */}
      <div className="pt-4 mb-12 max-w-xl flex flex-col gap-4">
        <h2 className="text-4xl font-medium leading-14.5 tracking-tight text-neutral-900 sm:text-5xl font-inter">
          Set up in minutes. Works with your stack.
        </h2>
        <p className="text-[16px] font-medium text-neutral-500 font-inter">
          Connect your phone number, support inbox, and calendar—Slate starts
          handling customer conversations right away.
        </p>
      </div>

      {/* 2-Column Interactive Workflow */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Clickable 1, 2, 3 Steps with Sequential Dotted Glow Fill */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-3">
          {STEPS.map((item, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleStepClick(idx)}
                className={`group relative overflow-hidden w-full text-left rounded-xl p-5 border transition-all duration-200 cursor-pointer active:scale-[0.99] ${
                  isActive
                    ? "bg-gradient-to-b from-[#fafafa] to-[#f2f2f4] border-neutral-300/80 shadow-[0_6px_16px_-6px_rgba(15,23,42,0.08),inset_0_1.5px_1px_rgba(255,255,255,1),inset_0_-1px_3px_rgba(0,0,0,0.03)]"
                    : "bg-white border-neutral-200/60 shadow-[inset_0_1px_1px_rgba(255,255,255,1),inset_0_-1px_2px_rgba(0,0,0,0.02)] hover:border-neutral-300/70 hover:bg-[#fafafa]"
                }`}
              >
                {/* Sequential Dotted Glow Fill expanding from the step badge */}
                {isActive && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-0"
                    style={{
                      clipPath: `circle(${fillProgress * 1.45}% at 10% 22%)`,
                    }}
                  >
                    <DottedGlowBackground
                      gap={10}
                      radius={1.5}
                      color="rgba(59, 130, 246, 0.35)"
                      glowColor="rgba(37, 99, 235, 0.9)"
                      opacity={0.55}
                      speedMin={0.6}
                      speedMax={1.6}
                    />
                    {/* Soft white tint to keep text crisp over glowing particles */}
                    <div className="absolute inset-0 bg-white/55" />
                  </div>
                )}

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-1.5">
                    <span
                      className={`font-mono text-xs font-semibold ${
                        isActive ? "text-blue-600" : "text-neutral-400"
                      }`}
                    >
                      {item.step}
                    </span>
                    <ArrowRight
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isActive
                          ? "text-neutral-900 translate-x-0"
                          : "text-neutral-300 -translate-x-1 group-hover:translate-x-0 group-hover:text-neutral-500"
                      }`}
                    />
                  </div>
                  <h3 className="text-[15px] font-semibold text-neutral-900 font-inter">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-neutral-500 font-inter">
                    {item.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Fixed-Height Light-Mode Dashboard Previews over /bg.png */}
        <div
          className="lg:col-span-7 lg:h-[470px] overflow-hidden rounded-xl border border-neutral-200/50 bg-cover bg-center p-5 sm:p-7 flex items-center justify-center"
          style={{ backgroundImage: "url('/bg.png')" }}
        >
          {activeStep === "analytics" && <AnalyticsWindowPreview />}
          {activeStep === "messaging" && <MessagingWindowPreview />}
          {activeStep === "email" && <EmailWindowPreview />}
        </div>
      </div>
    </div>
  );
}
