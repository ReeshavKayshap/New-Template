import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Slate AI — AI Agent for Calls, Emails & Live Chat",
  description:
    "AI agent ready to manage all your calls, emails, and customer support effortlessly 24/7.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-inter">
        {children}
      </body>
    </html>
  );
}
