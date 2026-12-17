// --- Shared Types ---
export type NavTab =
  | "All Inquiries"
  | "Voice Calls"
  | "Email Inbox"
  | "Live Chat"
  | "Analytics"
  | "Customer Activity"
  | "New Conversation"
  | "Search Conversations"
  | "Calendar"
  | "Projects"
  | "Reports"
  | "Activity";

export interface ChatMessage {
  id: string;
  sender: "ai" | "user";
  text: string;
  badge?: string;
}

export interface AuditFinding {
  id: string;
  title: string;
  impact: string;
  sourcePage: string;
  description: string;
  status: "critical" | "warning" | "info";
}

