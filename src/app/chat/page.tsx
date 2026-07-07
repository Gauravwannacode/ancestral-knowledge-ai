import type { Metadata } from "next";
import { ChatInterface } from "@/components/sections/ChatInterface";

export const metadata: Metadata = {
  title: "Chat",
  description:
    "Ask about any remedy, ritual, or belief. Every answer comes with its source and an honest evidence traffic light.",
};

/** Chat — AI assistant UI wired to the mock responder in the api seam. */
export default function ChatPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
      <ChatInterface />
    </div>
  );
}
