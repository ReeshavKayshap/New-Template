import { ChatMessage, AuditFinding } from "./types";

export const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "1",
    sender: "ai",
    text: "Hey Roktim. I'm Slate, your AI communication agent.",
  },
  {
    id: "2",
    sender: "ai",
    text: "I handled 142 calls and 89 emails today with zero wait time. Three customer requests are ready for your review:",
  },
  {
    id: "3",
    sender: "ai",
    text: "Pick any channel below to inspect the call recording, email reply, or live chat.",
  },
];

export const AUDIT_FINDINGS: AuditFinding[] = [
  {
    id: "finding-1",
    title: "Inbound Call: Enterprise Demo",
    impact: "4m 12s • Resolved",
    sourcePage: "Voice Call • +1 (415) 890-2341",
    description:
      "Answered caller questions, qualified team size (50+ seats), and booked a live demo on Google Calendar.",
    status: "critical",
  },
  {
    id: "finding-2",
    title: "Support Email: Billing & Invoice",
    impact: "Replied in 4s",
    sourcePage: "Email • support@company.com",
    description:
      "Verified customer account #8492, sent invoice receipt, and updated payment method securely.",
    status: "warning",
  },
  {
    id: "finding-3",
    title: "Live Chat: Plan Upgrade",
    impact: "Converted $499",
    sourcePage: "Web Chat • Visitor #318",
    description:
      "Answered questions on team seats, applied monthly promo, and guided customer through checkout.",
    status: "info",
  },
];

