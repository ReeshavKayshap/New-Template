"use client";

import React from "react";
import {
  Sparkles,
  Paperclip,
  Settings,
  ArrowUp,
  User,
  CheckCircle2,
} from "lucide-react";

const KEYBOARD_ROW_1 = [
  { label: "esc", w: "w-6" },
  { label: "F1", w: "w-4.5" },
  { label: "F2", w: "w-4.5" },
  { label: "F3", w: "w-4.5" },
  { label: "F4", w: "w-4.5" },
  { label: "F5", w: "w-4.5" },
  { label: "F6", w: "w-4.5" },
  { label: "F7", w: "w-4.5" },
  { label: "F8", w: "w-4.5" },
  { label: "F9", w: "w-4.5" },
  { label: "F10", w: "w-4.5" },
  { label: "F11", w: "w-4.5" },
  { label: "F12", w: "w-4.5" },
];

const KEYBOARD_ROW_2 = [
  { label: "~", w: "w-4.5" },
  { label: "1", w: "w-4.5" },
  { label: "2", w: "w-4.5" },
  { label: "3", w: "w-4.5" },
  { label: "4", w: "w-4.5" },
  { label: "5", w: "w-4.5" },
  { label: "6", w: "w-4.5" },
  { label: "7", w: "w-4.5" },
  { label: "8", w: "w-4.5" },
  { label: "9", w: "w-4.5" },
  { label: "0", w: "w-4.5" },
  { label: "-", w: "w-4.5" },
  { label: "del", w: "w-6" },
];

const KEYBOARD_ROW_3 = [
  { label: "tab", w: "w-6.5" },
  { label: "Q", w: "w-4.5" },
  { label: "W", w: "w-4.5" },
  { label: "E", w: "w-4.5" },
  { label: "R", w: "w-4.5" },
  { label: "T", w: "w-4.5" },
  { label: "Y", w: "w-4.5" },
  { label: "U", w: "w-4.5" },
  { label: "I", w: "w-4.5" },
  { label: "O", w: "w-4.5" },
  { label: "P", w: "w-4.5" },
  { label: "[", w: "w-4.5" },
  { label: "]", w: "w-4.5" },
];

function TactileKeyboardBg() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-1 -inset-x-3 z-0 flex justify-center"
      style={{
        maskImage: "linear-gradient(to bottom, black 62%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, black 62%, transparent 100%)",
      }}
    >
      {/* 3D Aluminum Keyboard Chassis (Wider than the chat window so esc/keys peek out) */}
      <div className="w-full max-w-[348px] rounded-2xl border border-[#d5d7dc] bg-gradient-to-b from-[#e8eaee] to-[#dcdee3] p-2 shadow-[0_10px_24px_rgba(15,23,42,0.08),inset_0_2px_3px_rgba(255,255,255,0.9),inset_0_-2px_4px_rgba(0,0,0,0.06)]">
        <div className="space-y-1.5">
          {[KEYBOARD_ROW_1, KEYBOARD_ROW_2, KEYBOARD_ROW_3].map(
            (row, rowIdx) => (
              <div
                key={rowIdx}
                className="flex items-center justify-between gap-[3px]"
              >
                {row.map((key) => (
                  <div
                    key={`${rowIdx}-${key.label}`}
                    className={`${key.w} flex-1 flex h-[26px] items-center justify-center rounded-[5px] border border-white/95 bg-gradient-to-b from-white to-[#f1f2f5] text-[6.5px] font-medium text-neutral-400 shadow-[0_1.5px_2px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,1)]`}
                  >
                    {key.label}
                  </div>
                ))}
              </div>
            ),
          )}
        </div>
      </div>
    </div>
  );
}

export default function LiveConversionVisual() {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-start overflow-hidden px-2 pt-8 select-none">
      {/* Background: 3D Tactile Keyboard Peeking Underneath */}
      <TactileKeyboardBg />

      {/* Foreground: Compact 3D Tactile Chat Window (Narrower than keyboard, matching reference) */}
      <div className="relative z-10 w-full max-w-[262px] rounded-[18px] border border-[#d9dade] bg-gradient-to-b from-white via-[#f5f6f8] to-[#e7e8ec] p-[4px] shadow-[0_18px_36px_-10px_rgba(15,23,42,0.18),0_4px_12px_rgba(15,23,42,0.06),inset_0_2px_2px_rgba(255,255,255,1)]">
        <div className="overflow-hidden rounded-[14px] border border-white/95 bg-white shadow-[inset_0_1px_2px_rgba(255,255,255,1)]">
          {/* Chat Conversation Body */}
          <div className="space-y-2 p-2.5">
            {/* Top-Right Dark User Question Pill + Avatar */}
            <div className="flex items-center justify-end gap-1.5">
              <div className="rounded-xl rounded-br-xs bg-gradient-to-b from-neutral-800 to-neutral-950 px-2.5 py-1 text-[9px] font-medium text-white shadow-[0_4px_10px_rgba(15,23,42,0.2),inset_0_1px_1px_rgba(255,255,255,0.22)]">
                Does Pro include 24/7 AI?
              </div>
              <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-neutral-100 text-neutral-700 shadow-xs">
                <User className="h-3 w-3" />
              </div>
            </div>

            {/* AI Agent Response Row */}
            <div className="flex items-start gap-1.5">
              <div className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-emerald-400 to-emerald-600 text-white shadow-[0_3px_8px_rgba(16,185,129,0.35),inset_0_1px_1px_rgba(255,255,255,0.4)]">
                <Sparkles className="h-2.5 w-2.5" />
              </div>

              {/* Recessed Response Box */}
              <div className="flex-1 rounded-lg border border-neutral-200/75 bg-gradient-to-b from-[#fafafa] to-[#f3f4f6] p-2 shadow-[inset_0_1px_3px_rgba(0,0,0,0.04)]">
                <p className="text-[9px] leading-[1.4] text-neutral-700 font-inter">
                  Yes!{" "}
                  <span className="font-semibold text-neutral-900">Slate</span>{" "}
                  answers calls &amp; chat 24/7. Applied promo and completed
                  checkout{" "}
                  <span className="font-semibold text-emerald-700">
                    (+$149 · +34% CVR)
                  </span>
                  .
                </p>

                <div className="mt-1.5 flex items-center justify-between border-t border-neutral-200/70 pt-1 text-[8px] text-neutral-400 font-inter">
                  <span className="inline-flex items-center gap-1 font-medium text-neutral-500">
                    <CheckCircle2 className="h-2.5 w-2.5 text-emerald-500" />
                    Order Completed
                  </span>
                  <span>slate.ai/pro</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Window Toolbar */}
          <div className="flex items-center justify-between border-t border-neutral-100 bg-[#fafafa] px-2.5 py-1.5">
            <div className="flex items-center gap-1.5 text-neutral-400">
              <Paperclip className="h-2.5 w-2.5" />
              <Settings className="h-2.5 w-2.5" />
            </div>
            <div className="flex h-4 w-4 items-center justify-center rounded-full bg-neutral-900 text-white shadow-xs">
              <ArrowUp className="h-2.5 w-2.5" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
