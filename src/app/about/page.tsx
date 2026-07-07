import Link from "next/link";
import type { Metadata } from "next";
import { getTierInfo } from "@/lib/api";
import { TierLight } from "@/components/ui/TierLight";
import { GhostWatermark } from "@/components/sections/GhostWatermark";
import type { EvidenceTier } from "@/lib/types";

export const metadata: Metadata = {
  title: "About",
  description:
    "Our mission, how the evidence traffic light works, and how we source and review traditional knowledge.",
};

const STEPS = [
  { n: "01", label: "Source", text: "We start from original, public-domain texts and documented folk records — not second-hand folklore." },
  { n: "02", label: "Translate", text: "We pair the original passage with a reputable translation, and store both so you can verify." },
  { n: "03", label: "Structure", text: "Each entry captures the practice, its source citation, the traditional rationale, and historical context." },
  { n: "04", label: "Rate", text: "We map each remedy against modern literature to assign its evidence traffic light and flag anything unsafe." },
  { n: "05", label: "Review", text: "A scholar or practitioner of that tradition reviews entries for accuracy and respectful framing before publishing." },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden py-24">
        <GhostWatermark text="Heritage" />
        <div className="relative mx-auto max-w-3xl px-6">
          <p className="micro-label">( About )</p>
          <h1 className="mt-3 font-serif text-4xl leading-tight sm:text-6xl">
            Grandma&apos;s knowledge, with citations
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            We preserve and deliver traditional knowledge — remedies, rituals,
            and beliefs from the world&apos;s traditions — to a younger, global
            audience. Every answer is grounded in original sources and honestly
            labeled by what modern evidence says. It complements medical care; it
            never replaces it.
          </p>
        </div>
      </section>

      {/* Evidence tiers */}
      <section className="mx-auto max-w-3xl px-6 py-16">
        <p className="micro-label">( How the traffic light works )</p>
        <h2 className="mt-3 font-serif text-3xl sm:text-4xl">
          One honest light per remedy
        </h2>
        <div className="mt-8 space-y-4">
          {([1, 2, 3] as EvidenceTier[]).map((tier) => {
            const info = getTierInfo(tier);
            return (
              <div
                key={tier}
                className="flex flex-col gap-3 rounded-2xl border border-border bg-surface/40 p-5 sm:flex-row sm:items-center"
              >
                <div className="sm:w-48 sm:shrink-0">
                  <TierLight tier={tier} full size="md" />
                </div>
                <p className="text-text">{info.message}</p>
              </div>
            );
          })}
          <div className="flex flex-col gap-3 rounded-2xl border border-accent-2/40 bg-accent-2/10 p-5 sm:flex-row sm:items-center">
            <div className="sm:w-48 sm:shrink-0">
              <span className="inline-flex items-center gap-2 rounded-full border border-accent-2/40 px-3 py-1 text-sm font-medium text-accent-2">
                <span aria-hidden className="h-2 w-2 rounded-full bg-accent-2" />
                Heritage
              </span>
            </div>
            <p className="text-text">
              Rituals, customs, and beliefs are presented as cultural and
              spiritual heritage — never as medical claims.
            </p>
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="mx-auto max-w-3xl px-6 py-16">
        <p className="micro-label">( Our method )</p>
        <h2 className="mt-3 font-serif text-3xl sm:text-4xl">
          The same pipeline, every tradition
        </h2>
        <ol className="mt-8 space-y-6">
          {STEPS.map((s) => (
            <li key={s.n} className="flex gap-5">
              <span className="micro-label mt-1 shrink-0">( {s.n} )</span>
              <div>
                <h3 className="font-serif text-xl">{s.label}</h3>
                <p className="mt-1 text-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Safety note */}
      <section className="mx-auto max-w-3xl px-6 py-16">
        <div className="rounded-2xl border border-tier3/40 bg-tier3/10 p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
            Our red lines
          </p>
          <p className="mt-2 text-text">
            Emergencies route you to medical care before anything else. We never
            give dosages for potent or toxic substances, never advise stopping
            prescribed medication, and never diagnose. Pregnancy, children, and
            chronic illness always carry an extra-strong reminder to see a doctor.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-3xl px-6 pb-24 text-center">
        <h2 className="font-serif text-3xl sm:text-4xl">See it in action</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/library" className="rounded-full border border-border px-7 py-3 font-medium text-text transition-colors hover:border-accent hover:text-accent">
            Browse the library
          </Link>
          <Link href="/chat" className="rounded-full bg-accent px-7 py-3 font-medium text-on-accent transition-transform hover:scale-[1.03]">
            Ask the AI
          </Link>
        </div>
      </section>
    </div>
  );
}
