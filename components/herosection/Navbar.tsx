import React from "react";
import Container from "@/components/Container";
import SlateLogo from "@/components/SlateLogo";

interface NavbarProps {
  onNavClick?: (item: string) => void;
  onGetStarted: () => void;
}

export default function Navbar({ onNavClick, onGetStarted }: NavbarProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-white/85 backdrop-blur-md border-b border-slate-200/80">
      <Container className="h-16 px-6 sm:px-10 flex justify-between items-center">
        {/* Brand Logo — left */}
        <a href="#top" className="flex items-center gap-2 shrink-0">
          <SlateLogo className="w-6 h-6" />
          <span className="text-[20px] font-inter text-base font-bold tracking-tight text-slate-900">
            Slate
          </span>
        </a>

        {/* Center Navigation Links (matched to page sections) */}
        <nav className="hidden md:flex items-center gap-7 font-inter text-[13px] font-semibold text-slate-600">
          {[
            { label: "Preview", target: "workspace-preview" },
            { label: "Features", target: "features" },
            { label: "Workflow", target: "workflow" },
            { label: "Pricing", target: "pricing" },
            { label: "FAQ", target: "faq" },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                const el = document.getElementById(item.target);
                if (el) {
                  el.scrollIntoView({ behavior: "smooth" });
                } else {
                  onNavClick?.(item.label);
                }
              }}
              className="transition-colors hover:text-slate-900 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Auth Actions */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => onNavClick?.("Log in")}
            className="px-3 py-1.5 text-xs font-inter font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            Log in
          </button>
          <button
            onClick={onGetStarted}
            className="px-4 py-1.5 rounded-lg text-xs font-inter font-medium text-white  bg-gradient-to-b from-[#6b94ff] via-[#3b66f5] to-[#1e42c4] shadow-[0_4px_12px_-3px_rgba(37,99,235,0.45),0_1px_2px_rgba(15,23,42,0.12),inset_0_1px_1px_rgba(255,255,255,0.5),inset_0_-1.5px_2px_rgba(0,0,0,0.2)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
          >
            Sign up
          </button>
        </div>
      </Container>
    </header>
  );
}
