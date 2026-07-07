import Link from "next/link";
import { Magnet } from "@/components/ui/Magnet";
import { GhostWatermark } from "@/components/sections/GhostWatermark";

/** Closing call-to-action pointing to the chat. */
export function ChatCta() {
  return (
    <section className="relative mx-auto max-w-content px-6 py-24">
      <div className="relative overflow-hidden rounded-[2.5rem] border border-border bg-surface/50 px-6 py-20 text-center">
        <GhostWatermark text="Ask" />
        <div className="relative">
          <p className="micro-label">( Start a conversation )</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-serif text-3xl leading-tight sm:text-5xl">
            Ask about any remedy, ritual, or belief
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-muted">
            Every answer comes with its source and an honest traffic light. It&apos;s
            educational — never a substitute for a doctor.
          </p>
          <div className="mt-10 flex justify-center">
            <Magnet strength={0.4}>
              <Link
                href="/chat"
                className="inline-block rounded-full bg-accent px-9 py-4 text-lg font-medium text-on-accent shadow-glow transition-transform hover:scale-[1.03]"
              >
                Ask the AI →
              </Link>
            </Magnet>
          </div>
        </div>
      </div>
    </section>
  );
}
