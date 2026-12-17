"use client";

import React from "react";
import Container from "@/components/Container";

interface FooterProps {
  onLinkClick?: (label: string) => void;
}

const FOOTER_COLUMNS = [
  {
    heading: "Features",
    links: [
      { label: "AI Voice Calls" },
      { label: "Email Management" },
      { label: "Live Chat" },
      { label: "Calendar Booking" },
      { label: "Security & Privacy" },
    ],
  },
  {
    heading: "Use cases",
    links: [
      { label: "Customer Support" },
      { label: "Sales & Demos" },
      { label: "Billing & Invoices" },
      { label: "After-Hours" },
      { label: "E-commerce" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Documentation" },
      { label: "Blog" },
      { label: "Changelog" },
      { label: "Help Center", external: true },
      { label: "Status", external: true },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About" },
      { label: "Careers", external: true },
      { label: "Contact" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Pricing" },
      { label: "Terms of Service" },
      { label: "Privacy Policy" },
      { label: "Trust Center", external: true },
    ],
  },
];

export default function Footer({ onLinkClick }: FooterProps) {
  return (
    <footer className="w-full bg-white font-inter">
      <Container className="px-6 sm:px-10 py-14 sm:py-16">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-5">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h3 className="text-xs font-medium text-neutral-400 mb-4">
                {col.heading}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => onLinkClick?.(link.label)}
                      className="inline-flex items-center gap-1 text-[13px] font-medium text-neutral-800 hover:text-black hover:underline decoration-black underline-offset-2 transition-colors cursor-pointer"
                    >
                      <span>{link.label}</span>
                      {link.external && (
                        <span className="text-[11px] text-neutral-400">↗</span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>

      {/* Bottom Copyright & Social Bar (Divider spans exact Container max-w-345 width up to corner dot) */}
      <Container className="border-t border-slate-200/80 px-6 sm:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-neutral-400">
            © 2026 Slate AI Inc. All rights reserved.
          </p>

          <div className="flex items-center gap-4 text-neutral-400">
            {/* X / Twitter */}
            <a
              href="#top"
              aria-label="X"
              className="hover:text-neutral-700 transition-colors"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            {/* LinkedIn */}
            <a
              href="#top"
              aria-label="LinkedIn"
              className="hover:text-neutral-700 transition-colors"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
          </div>
      </Container>
    </footer>
  );
}
