"use client";

import { useEffect, useRef, useState } from "react";
import { TextType } from "@/components/ui/TextType";
import { TierLight } from "@/components/ui/TierLight";
import { sendChatMessage, getSuggestedQuestions } from "@/lib/api";
import type { ChatMessage } from "@/lib/types";
import { cn } from "@/lib/cn";

let idCounter = 0;
const nextId = () => `m${++idCounter}`;

/**
 * Chat UI wired to the mock responder in `api.ts`. The mock demonstrates all
 * three tiers plus an emergency redirect; the real backend (safety layer → RAG →
 * Claude) will replace `sendChatMessage` behind the same contract.
 */
export function ChatInterface() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const suggestions = getSuggestedQuestions();

  const scrollToBottom = () => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages, pending]);

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || pending) return;

    const userMsg: ChatMessage = { id: nextId(), role: "user", content: trimmed };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setPending(true);

    const res = await sendChatMessage(trimmed, messages);
    setMessages((m) => [
      ...m,
      {
        id: nextId(),
        role: "assistant",
        content: res.content,
        tier: res.tier,
        citations: res.citations,
        emergency: res.emergency,
      },
    ]);
    setPending(false);
  };

  return (
    <div className="flex h-[calc(100dvh-9rem)] flex-col overflow-hidden rounded-3xl border border-border bg-surface/40">
      {/* Persistent disclaimer */}
      <div className="shrink-0 border-b border-border bg-tier2/10 px-5 py-2.5 text-center text-xs text-muted">
        <span aria-hidden className="mr-1">⚕️</span>
        Educational only — not medical advice. In an emergency, contact your local
        emergency services.
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 space-y-6 overflow-y-auto px-4 py-6 sm:px-6">
        {messages.length === 0 && (
          <div className="mx-auto max-w-lg py-10 text-center">
            <p className="micro-label">( Ask the AI )</p>
            <h2 className="mt-3 font-serif text-2xl">What would you like to know?</h2>
            <p className="mt-2 text-sm text-muted">
              Ask about a remedy, ritual, or belief. Every answer comes with its
              source and an honest traffic light.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {suggestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => send(q)}
                  className="rounded-full border border-border px-4 py-2 text-sm text-muted transition-colors hover:border-accent hover:text-text"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) =>
          msg.role === "user" ? (
            <div key={msg.id} className="flex justify-end">
              <div className="max-w-[80%] rounded-2xl rounded-br-sm bg-accent/15 px-4 py-3 text-text">
                {msg.content}
              </div>
            </div>
          ) : (
            <div key={msg.id} className="flex justify-start">
              <div
                className={cn(
                  "max-w-[85%] rounded-2xl rounded-bl-sm border px-4 py-3",
                  msg.emergency
                    ? "border-tier3/60 bg-tier3/15"
                    : "border-border bg-surface/70",
                )}
              >
                {msg.emergency && (
                  <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-tier3">
                    <span aria-hidden>⚠️</span> Possible emergency
                  </p>
                )}
                {msg.tier && (
                  <div className="mb-2">
                    <TierLight tier={msg.tier} full size="sm" />
                  </div>
                )}
                <p className="leading-relaxed text-text">
                  <TextType text={msg.content} onUpdate={scrollToBottom} />
                </p>
                {msg.citations && msg.citations.length > 0 && (
                  <ul className="mt-3 space-y-1 border-t border-border pt-3">
                    {msg.citations.map((c, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-muted">
                        <span aria-hidden className="text-accent">§</span>
                        <span>
                          {c.source}
                          {c.locator ? `, ${c.locator}` : ""}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ),
        )}

        {pending && (
          <div className="flex justify-start">
            <div className="rounded-2xl rounded-bl-sm border border-border bg-surface/70 px-4 py-3">
              <span className="flex gap-1" aria-label="Thinking">
                <span className="h-2 w-2 animate-bounce rounded-full bg-muted [animation-delay:-0.3s]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-muted [animation-delay:-0.15s]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-muted" />
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="shrink-0 border-t border-border p-3"
      >
        <div className="flex items-center gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about a remedy, ritual, or belief…"
            aria-label="Your message"
            className="flex-1 rounded-full border border-border bg-canvas/60 px-5 py-3 text-text placeholder:text-muted focus:border-accent focus:outline-none"
          />
          <button
            type="submit"
            disabled={pending || !input.trim()}
            className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent text-on-accent transition-transform hover:scale-105 disabled:opacity-40"
            aria-label="Send message"
          >
            ↑
          </button>
        </div>
      </form>
    </div>
  );
}
