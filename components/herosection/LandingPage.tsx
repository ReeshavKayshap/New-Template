"use client";

import React, { useState } from "react";
import { ChatMessage, AuditFinding } from "./types";
import { INITIAL_MESSAGES } from "./constants";
import Container, { SectionJoin } from "@/components/Container";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import DashboardPreview from "./DashboardPreview";
import FeatureCards from "./FeatureCards";
import WorkflowSection from "./WorkflowSection";
import PricingSection from "./PricingSection";
import FaqSection from "./FaqSection";
import CtaSection from "./CtaSection";
import Footer from "./Footer";
import Modal from "./Modal";

export default function LandingPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [selectedFinding, setSelectedFinding] = useState<AuditFinding | null>(
    null,
  );
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const handleSelectFinding = (finding: AuditFinding, index: number) => {
    setSelectedFinding(finding);
    const ordinal =
      index === 0
        ? "Show me the first call"
        : index === 1
          ? "Show me the email reply"
          : "Show me the chat conversion";

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: ordinal,
    };

    const aiResponse: ChatMessage = {
      id: `ai-${Date.now() + 1}`,
      sender: "ai",
      text: `Opened "${finding.title}" (${finding.sourcePage}). Outcome: ${finding.impact}. Meeting booked and confirmation email sent.`,
      badge: finding.sourcePage,
    };

    setMessages([...INITIAL_MESSAGES, userMsg, aiResponse]);
  };

  const handleSendMessage = (_e: React.FormEvent, prompt: string) => {
    const newMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: prompt,
    };

    const replyMsg: ChatMessage = {
      id: `ai-${Date.now() + 1}`,
      sender: "ai",
      text: `Checking communication logs for "${prompt}"... 142 calls and 89 emails processed with zero delays.`,
    };

    setMessages((prev) => [...prev, newMsg, replyMsg]);
  };

  const resetDemo = () => {
    setMessages(INITIAL_MESSAGES);
    setSelectedFinding(null);
  };

  const handleGetStarted = () => {
    const el = document.getElementById("workspace-preview");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      id="top"
      className="min-h-screen w-full bg-white text-slate-900 overflow-x-hidden selection:bg-blue-600 selection:text-white font-inter"
    >
      <Navbar
        onNavClick={(item) => setActiveModal(item)}
        onGetStarted={handleGetStarted}
      />

      <main className="pt-16">
        {/* Clean White Split Hero Section */}
        <HeroSection onCtaClick={handleGetStarted} />

        <SectionJoin />

        {/* Dashboard Showcase with /bg.png Backdrop inside Container width */}
        <section className="w-full">
          <Container
            className="border-x border-slate-200/80 py-12 sm:py-16 px-4 sm:px-8 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/bg.png')" }}
          >
            <DashboardPreview
              messages={messages}
              selectedFinding={selectedFinding}
              onSelectFinding={handleSelectFinding}
              onSendMessage={handleSendMessage}
              onReset={resetDemo}
            />
          </Container>
        </section>

        {/* Trusted By Strip */}
        <section className="w-full">
          <Container className="border-x border-slate-200/80 px-6 sm:px-10 py-14 text-center">
            <p className="text-xs font-medium text-slate-500 font-inter mb-8">
              Trusted by thousands of companies
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 text-slate-300 font-inter font-bold text-lg sm:text-xl tracking-tight select-none">
              <span>AMD</span>
              <span className="font-semibold">accenture</span>
              <span className="italic tracking-wider">ESPN</span>
              <span className="tracking-widest text-base sm:text-lg">
                SIEMENS
              </span>
              <span className="lowercase font-bold">intel.</span>
              <span className="lowercase text-2xl font-extrabold">hulu</span>
              <span className="lowercase font-extrabold">vsp</span>
            </div>
          </Container>
        </section>

        <SectionJoin />

        {/* Feature Cards Section */}
        <section id="features" className="w-full scroll-mt-16">
          <Container className="border-x border-slate-200/80 px-6 sm:px-10 py-16 sm:py-20">
            <FeatureCards />
          </Container>
        </section>

        <SectionJoin />

        {/* Workflow / Setup Section */}
        <section id="workflow" className="w-full scroll-mt-16">
          <Container className="border-x border-slate-200/80 px-6 sm:px-10 py-16 sm:py-20">
            <WorkflowSection />
          </Container>
        </section>

        <SectionJoin />

        {/* Pricing Section */}
        <section className="w-full">
          <Container className="border-x border-slate-200/80 px-6 sm:px-10 py-16 sm:py-20">
            <PricingSection onSelectPlan={(plan) => setActiveModal(`${plan} Plan`)} />
          </Container>
        </section>

        <SectionJoin />

        {/* FAQ Section */}
        <section id="faq" className="w-full scroll-mt-16">
          <Container className="border-x border-slate-200/80 px-6 sm:px-10 py-16 sm:py-20">
            <FaqSection />
          </Container>
        </section>

        <SectionJoin />

        {/* Bottom CTA Banner with /bg.png */}
        <section className="w-full">
          <Container className="border-x border-slate-200/80">
            <CtaSection onCtaClick={handleGetStarted} />
          </Container>
        </section>

        <SectionJoin />
      </main>

      <Footer onLinkClick={(label) => setActiveModal(label)} />

      <Modal activeModal={activeModal} onClose={() => setActiveModal(null)} />
    </div>
  );
}
