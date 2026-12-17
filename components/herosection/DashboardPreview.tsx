"use client";

import React, { useState } from "react";
import {
  Search,
  Bell,
  Settings,
  ChevronsUpDown,
  LayoutGrid,
  PhoneCall,
  Mail,
  MessageSquare,
  BarChart2,
} from "lucide-react";
import SlateLogo from "@/components/SlateLogo";
import { ChatMessage, AuditFinding } from "./types";
import { AUDIT_FINDINGS } from "./constants";

interface DashboardPreviewProps {
  messages?: ChatMessage[];
  selectedFinding?: AuditFinding | null;
  onSelectFinding?: (finding: AuditFinding, index: number) => void;
  onSendMessage?: (e: React.FormEvent, prompt: string) => void;
  onReset?: () => void;
}

interface CustomerInteraction {
  id: string;
  channel: "call" | "email" | "chat";
  title: string;
  duration: string;
  outcome: string;
  callerQuery: string;
  aiResponse: {
    prefix: string;
    highlight: string;
    suffix: string;
  };
  tags: string[];
  actionsHeader: string;
  actions: { title: string; badge: string; active?: boolean }[];
}

const CUSTOMER_INTERACTIONS: CustomerInteraction[] = [
  {
    id: "interaction-call",
    channel: "call",
    title: "Inbound Call • +1 (415) 890-2341",
    duration: "4m 12s",
    outcome: "Demo Booked",
    callerQuery:
      "Hi, we need to know if Slate can handle 500+ inbound calls daily and automatically schedule team demos on our Google Calendar?",
    aiResponse: {
      prefix: "For high-volume inbound phone calls, ",
      highlight: "Slate",
      suffix:
        " answers in under 2 seconds with natural voice. I qualified the team size (50+ seats), answered enterprise questions, and booked Tuesday at 2:00 PM directly on Google Calendar.",
    },
    tags: ["cal.com/demo-invite", "google.calendar", "crm.synced"],
    actionsHeader: "Actions completed on this call",
    actions: [
      {
        title: "Enterprise Demo Booked (Tuesday 2 PM)",
        badge: "Done",
        active: true,
      },
      { title: "Google Calendar Invite Dispatched", badge: "Sent" },
      { title: "Caller Notes & Recording Synced to CRM", badge: "Synced" },
    ],
  },
  {
    id: "interaction-email",
    channel: "email",
    title: "Support Email • Billing & Invoice",
    duration: "Replied in 4s",
    outcome: "Resolved",
    callerQuery:
      "Could you please resend our team invoice for October and update our billing credit card on file?",
    aiResponse: {
      prefix: "For billing and subscription inquiries, ",
      highlight: "Slate",
      suffix:
        " verified customer account #8492 in 4 seconds, dispatched the October PDF receipt to your email, and securely updated your payment card on file.",
    },
    tags: ["invoice-oct.pdf", "stripe.safe", "ticket.resolved"],
    actionsHeader: "Actions completed on this email",
    actions: [
      { title: "October Invoice PDF Dispatched", badge: "Sent", active: true },
      { title: "Payment Method Securely Updated", badge: "Updated" },
      { title: "Support Ticket Closed (4s turnaround)", badge: "Resolved" },
    ],
  },
  {
    id: "interaction-chat",
    channel: "chat",
    title: "Live Chat • Plan Upgrade Pricing",
    duration: "Active",
    outcome: "Converted $499",
    callerQuery:
      "What features are included in the Pro tier, and can you apply our annual startup discount before checkout?",
    aiResponse: {
      prefix: "For live website visitors, ",
      highlight: "Slate",
      suffix:
        " handles tier comparison, explains custom voice cloning, applies the 20% startup promo code, and guides the customer through checkout automatically.",
    },
    tags: ["pricing/pro", "checkout.completed", "stripe.499"],
    actionsHeader: "Actions completed in this chat",
    actions: [
      {
        title: "Startup Promo Code Applied (-20%)",
        badge: "Applied",
        active: true,
      },
      { title: "Pro Tier Checkout Completed", badge: "$499" },
      { title: "Customer Onboarding Link Sent", badge: "Sent" },
    ],
  },
];

export default function DashboardPreview({
  onSelectFinding,
}: DashboardPreviewProps) {
  const [selectedId, setSelectedId] = useState<string>("interaction-call");
  const [activeNav, setActiveNav] = useState<string>("Inquiries");
  const [searchQuery, setSearchQuery] = useState("");

  const currentItem =
    CUSTOMER_INTERACTIONS.find((item) => item.id === selectedId) ||
    CUSTOMER_INTERACTIONS[0];

  const handleRowClick = (item: CustomerInteraction, idx: number) => {
    setSelectedId(item.id);
    if (onSelectFinding && AUDIT_FINDINGS[idx]) {
      onSelectFinding(AUDIT_FINDINGS[idx], idx);
    }
  };

  return (
    <div
      id="workspace-preview"
      className="max-w-[1140px] mx-auto rounded-xl sm:rounded-2xl bg-white border border-white/70 ring-8 ring-white/25 shadow-[0_30px_90px_-15px_rgba(15,23,42,0.28)] overflow-hidden font-inter text-slate-800 scroll-mt-24"
    >
      <div className="flex flex-col lg:flex-row min-h-180">
        {/* ===================================================================
            LEFT COLUMN: CLEAN SIDEBAR
        ==================================================================== */}
        <aside className="w-full lg:w-56 shrink-0 border-b lg:border-b-0 lg:border-r border-slate-100 p-5 sm:p-6 flex flex-col justify-between bg-white">
          <div className="space-y-8">
            {/* Top Brand with Selector Chevrons */}
            <div className="flex items-center justify-between px-2 py-1">
              <div className="flex items-center gap-2.5">
                <SlateLogo className="w-5 h-5" />
                <span className="font-semibold text-sm text-slate-900 tracking-tight">
                  Slate AI
                </span>
              </div>
              <ChevronsUpDown className="w-3.5 h-3.5 text-slate-400" />
            </div>

            {/* Navigation Menu (Real Product Channels) */}
            <nav className="space-y-1">
              {[
                { name: "Overview", icon: LayoutGrid },
                { name: "Inquiries", icon: MessageSquare },
                { name: "Voice Calls", icon: PhoneCall },
                { name: "Email Inbox", icon: Mail },
                { name: "Reports", icon: BarChart2 },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeNav === tab.name;
                return (
                  <button
                    key={tab.name}
                    onClick={() => setActiveNav(tab.name)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                      isActive
                        ? "bg-slate-100 text-slate-900 font-semibold"
                        : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                    }`}
                  >
                    <Icon className="w-4 h-4 text-slate-400" />
                    <span>{tab.name}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Bottom Settings Link */}
          <div className="pt-4 border-t border-slate-100/80">
            <button className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors w-full rounded-xl hover:bg-slate-50">
              <Settings className="w-4 h-4 text-slate-400" />
              <span>Settings</span>
            </button>
          </div>
        </aside>

        {/* ===================================================================
            MIDDLE COLUMN: RESOLUTION SCORE + SPARKLINE + INQUIRIES QUEUE
        ==================================================================== */}
        <section className="flex-1 p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 border-slate-100 bg-white min-w-0">
          <div className="space-y-7">
            {/* Top Bar: Search Input & Header Actions */}
            <div className="flex items-center justify-between gap-4">
              {/* Search Pill */}
              <div className="relative flex-1 max-w-xs">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search calls, emails, or callers..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-full bg-slate-50 hover:bg-slate-100/70 focus:bg-white text-xs text-slate-800 placeholder:text-slate-400 border border-slate-200/60 focus:border-slate-300 focus:outline-none transition-all font-inter"
                />
              </div>

              {/* Right Utility Icons & Live Status */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  title="Notifications"
                  className="text-slate-400 hover:text-slate-700 transition-colors relative"
                >
                  <Bell className="w-4 h-4" />
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 absolute -top-0.5 -right-0.5" />
                </button>
                <button
                  type="button"
                  title="Settings"
                  className="text-slate-400 hover:text-slate-700 transition-colors"
                >
                  <Settings className="w-4 h-4" />
                </button>
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-700 text-white flex items-center justify-center text-[10px] font-semibold">
                  R
                </div>
              </div>
            </div>

            {/* Resolution Score & Upward Trending Sparkline */}
            <div className="pt-2 flex items-end justify-between gap-4">
              <div>
                <span className="text-xs font-medium text-slate-400 block mb-1">
                  Resolution rate
                </span>
                <div className="flex items-baseline gap-2.5">
                  <span className="text-4xl sm:text-5xl font-bold font-inter text-slate-900 tracking-tight">
                    98%
                  </span>
                  <span className="text-xs font-semibold text-emerald-600 font-inter">
                    +12% this week
                  </span>
                </div>
              </div>

              {/* Smooth Upward Bezier Sparkline Chart */}
              <div className="w-40 sm:w-56 pb-1">
                <svg
                  className="w-full h-11 overflow-visible"
                  viewBox="0 0 200 48"
                  fill="none"
                >
                  <path
                    d="M 6 38 C 24 38, 36 34, 52 30 C 68 26, 80 32, 98 28 C 116 24, 130 18, 150 16 C 168 14, 180 8, 192 6"
                    stroke="#0f172a"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle cx="192" cy="6" r="4" fill="#0f172a" />
                </svg>
              </div>
            </div>

            {/* Table of Inbound Communications */}
            <div className="pt-3">
              {/* Header Row */}
              <div className="grid grid-cols-12 text-[11px] font-medium text-slate-400 pb-2.5 border-b border-slate-100">
                <span className="col-span-7">Inquiry / Caller</span>
                <span className="col-span-2 text-center">Duration</span>
                <span className="col-span-3 text-right">Outcome</span>
              </div>

              {/* Interactive Inquiries List */}
              <div className="divide-y divide-slate-100/60">
                {CUSTOMER_INTERACTIONS.map((item, idx) => {
                  const isSelected = item.id === selectedId;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleRowClick(item, idx)}
                      className={`w-full grid grid-cols-12 items-center py-3.5 text-left transition-colors group cursor-pointer ${
                        isSelected
                          ? "bg-slate-50/70 -mx-2 px-2 rounded-lg"
                          : "hover:bg-slate-50/40"
                      }`}
                    >
                      {/* Left: Channel Icon + Caller/Title */}
                      <div className="col-span-7 flex items-center gap-2.5 pr-2">
                        {item.channel === "call" && (
                          <div className="w-5 h-5 rounded-full bg-slate-900 text-white flex items-center justify-center shrink-0">
                            <PhoneCall className="w-2.5 h-2.5 text-white" />
                          </div>
                        )}
                        {item.channel === "email" && (
                          <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0">
                            <Mail className="w-2.5 h-2.5 text-emerald-700" />
                          </div>
                        )}
                        {item.channel === "chat" && (
                          <div className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-700 flex items-center justify-center shrink-0">
                            <MessageSquare className="w-2.5 h-2.5 text-amber-700" />
                          </div>
                        )}
                        <span className="text-xs font-semibold text-slate-900 truncate font-inter">
                          {item.title}
                        </span>
                      </div>

                      {/* Center: Duration / Time */}
                      <div className="col-span-2 text-center text-xs font-medium text-slate-600 font-inter">
                        {item.duration}
                      </div>

                      {/* Right: Outcome */}
                      <div className="col-span-3 text-right text-xs font-semibold text-emerald-600 font-inter">
                        {item.outcome}
                      </div>
                    </button>
                  );
                })}

                {/* Clean Skeleton Rows (Preserves layout aesthetic) */}
                <div className="grid grid-cols-12 items-center py-3.5 opacity-60">
                  <div className="col-span-7 flex items-center gap-2.5">
                    <div className="w-3.5 h-3.5 rounded-full bg-slate-100" />
                    <div className="w-36 h-2 bg-slate-100 rounded-full" />
                  </div>
                  <div className="col-span-2 flex justify-center">
                    <div className="w-8 h-2 bg-slate-100 rounded-full" />
                  </div>
                  <div className="col-span-3 flex justify-end">
                    <div className="w-12 h-2 bg-slate-100 rounded-full" />
                  </div>
                </div>

                <div className="grid grid-cols-12 items-center py-3.5 opacity-40">
                  <div className="col-span-7 flex items-center gap-2.5">
                    <div className="w-3.5 h-3.5 rounded-full bg-slate-100" />
                    <div className="w-28 h-2 bg-slate-100 rounded-full" />
                  </div>
                  <div className="col-span-2 flex justify-center">
                    <div className="w-8 h-2 bg-slate-100 rounded-full" />
                  </div>
                  <div className="col-span-3 flex justify-end">
                    <div className="w-12 h-2 bg-slate-100 rounded-full" />
                  </div>
                </div>

                <div className="grid grid-cols-12 items-center py-3.5 opacity-25">
                  <div className="col-span-7 flex items-center gap-2.5">
                    <div className="w-3.5 h-3.5 rounded-full bg-slate-100" />
                    <div className="w-44 h-2 bg-slate-100 rounded-full" />
                  </div>
                  <div className="col-span-2 flex justify-center">
                    <div className="w-8 h-2 bg-slate-100 rounded-full" />
                  </div>
                  <div className="col-span-3 flex justify-end">
                    <div className="w-12 h-2 bg-slate-100 rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            RIGHT COLUMN: REAL-TIME CALL/EMAIL TRANSCRIPT & ACTIONS TAKEN
        ==================================================================== */}
        <section className="w-full lg:w-[400px] shrink-0 border-l border-slate-100 p-6 sm:p-8 flex flex-col justify-between bg-white">
          <div className="space-y-5">
            {/* Header: Slate AI Receptionist + Timestamp */}
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 text-xs">
              <div className="flex items-center gap-2 font-semibold text-slate-900 font-inter">
                <SlateLogo className="w-4 h-4" />
                <span>Slate AI Receptionist</span>
              </div>
              <span className="text-[11px] text-slate-400 font-inter">
                Live • Today
              </span>
            </div>

            {/* Conversation Bubbles */}
            <div className="space-y-4 pt-1">
              {/* Customer Voice/Email Request (Top Right Bubble) */}
              <div className="flex justify-end">
                <div className="max-w-[88%] bg-slate-100 text-slate-800 text-xs p-4 rounded-2xl rounded-tr-xs leading-relaxed font-inter font-normal">
                  {currentItem.callerQuery}
                </div>
              </div>

              {/* AI Agent Response (Left Aligned with Avatar) */}
              <div className="flex items-start gap-2.5 pt-1">
                <div className="w-5 h-5 rounded-full border border-neutral-200 bg-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                  <SlateLogo className="w-3.5 h-3.5" />
                </div>
                <div className="space-y-3 flex-1">
                  <p className="text-xs text-slate-700 leading-relaxed font-inter">
                    {currentItem.aiResponse.prefix}
                    <span className="font-semibold text-slate-900 bg-emerald-100/70 px-1 py-0.5 rounded mx-0.5">
                      {currentItem.aiResponse.highlight}
                    </span>
                    {currentItem.aiResponse.suffix}
                  </p>

                  {/* Resource Action Pills */}
                  <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                    {currentItem.tags.map((tag, i) => (
                      <span
                        key={tag}
                        className={`px-2.5 py-1 rounded text-[11px] font-medium font-inter ${
                          i === 0
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200/60"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Actions Completed By Slate AI */}
            <div className="pt-4 border-t border-slate-100">
              <span className="text-[11px] font-medium text-slate-400 block mb-2.5 font-inter">
                {currentItem.actionsHeader}
              </span>

              <div className="space-y-1.5">
                {currentItem.actions.map((act) => (
                  <div
                    key={act.title}
                    className={`flex items-center justify-between px-3.5 py-2 rounded-lg text-xs font-inter transition-all ${
                      act.active
                        ? "bg-emerald-50 text-slate-900 font-semibold"
                        : "text-slate-600 font-normal hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          act.active ? "bg-emerald-500" : "bg-slate-300"
                        }`}
                      />
                      <span>{act.title}</span>
                    </div>
                    <span
                      className={`text-[11px] font-semibold ${
                        act.active ? "text-emerald-700" : "text-slate-400"
                      }`}
                    >
                      {act.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Live Reception Status */}
          <div className="pt-5 mt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-inter">
            <span>24/7 AI Receptionist</span>
            <span className="flex items-center gap-1 text-emerald-600 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Active & Listening
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}
