import React from "react";
import { PhoneCall, CheckCircle2 } from "lucide-react";
import Container from "@/components/Container";

interface HeroSectionProps {
  onCtaClick: () => void;
}

export default function HeroSection({ onCtaClick }: HeroSectionProps) {
  return (
    <section className="w-full">
      <Container className="border-x border-slate-200/80 px-6 sm:px-10 pt-14 pb-16 sm:pt-20 sm:pb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
          {/* Left Column: Headline & Description */}
          <div className="max-w-2xl text-left">
            <h1 className="text-4xl sm:text-5xl md:text-[58px] tracking-[-0.03em] text-[#171717] font-inter font-semibold leading-[1.08]">
              Manage all customer
              <br />
              conversations with AI
            </h1>

            <p className="mt-5 max-w-lg text-sm sm:text-[15px] text-slate-700 leading-relaxed font-inter font-medium">
              AI agents that handle your calls, emails, and chat 24/7—answering
              questions, booking meetings, and boosting revenue.
            </p>
          </div>

          {/* Right Column: Stats & Primary CTA */}
          <div className="flex flex-col items-start md:items-stretch gap-4 shrink-0 md:min-w-[230px]">
            <div className="flex items-center justify-between gap-5 px-1">
              <div className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-slate-500 shrink-0" />
                <div className="leading-tight">
                  <div className="text-xs font-semibold text-slate-900 font-inter">
                    142k+
                  </div>
                  <div className="text-[11px] text-slate-500 font-inter">
                    Calls handled
                  </div>
                </div>
              </div>

              <div className="h-6 w-px bg-slate-200" />

              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-slate-500 shrink-0" />
                <div className="leading-tight">
                  <div className="text-xs font-semibold text-slate-900 font-inter">
                    98%
                  </div>
                  <div className="text-[11px] text-slate-500 font-inter">
                    Resolved
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={onCtaClick}
              className="w-full px-6 py-2.5 rounded-lg text-white font-inter font-medium text-sm  bg-gradient-to-b from-[#6b94ff] via-[#3b66f5] to-[#1e42c4] shadow-[0_8px_20px_-4px_rgba(37,99,235,0.45),0_2px_4px_rgba(15,23,42,0.12),inset_0_1px_1.5px_rgba(255,255,255,0.5),inset_0_-2px_3px_rgba(0,0,0,0.2)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer text-center"
            >
              Get started for free
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
