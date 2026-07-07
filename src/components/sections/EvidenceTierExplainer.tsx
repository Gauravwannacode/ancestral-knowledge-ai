"use client";

import { Stepper, type Step } from "@/components/ui/Stepper";
import { TrafficLight, TierLight } from "@/components/ui/TierLight";
import { GhostWatermark } from "@/components/sections/GhostWatermark";
import { getTierInfo } from "@/lib/api";
import type { EvidenceTier } from "@/lib/types";

const BEHAVIOUR: Record<EvidenceTier, string> = {
  1: "The AI links the supporting studies and still reminds you it complements — never replaces — medical care.",
  2: "The AI is upfront that it's unproven, suggests moderation for minor issues, and points you to a doctor.",
  3: "The AI shows it as history only, with a clear 'do not use', and never provides a dosage.",
};

function TierStepContent({ tier }: { tier: EvidenceTier }) {
  const info = getTierInfo(tier);
  return (
    <div className="grid items-center gap-8 rounded-3xl border border-border bg-surface/50 p-8 sm:grid-cols-[auto_1fr]">
      <div className="flex items-center justify-center">
        <TrafficLight active={tier} />
      </div>
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <TierLight tier={tier} full size="lg" />
          <span className="micro-label">the {info.light} light</span>
        </div>
        <p className="mt-5 font-serif text-xl leading-snug sm:text-2xl">
          {info.message}
        </p>
        <p className="mt-4 text-sm text-muted">{BEHAVIOUR[tier]}</p>
      </div>
    </div>
  );
}

const STEPS: Step[] = ([1, 2, 3] as EvidenceTier[]).map((tier) => ({
  label: getTierInfo(tier).label,
  content: <TierStepContent tier={tier} />,
}));

/**
 * The evidence-tier explainer — the trust centerpiece of the home page. Walks
 * the reader through the green / orange / red traffic light with the verbatim
 * per-tier safety message.
 */
export function EvidenceTierExplainer() {
  return (
    <section className="relative overflow-hidden py-24">
      <GhostWatermark text="Evidence" position="right" />
      <div className="relative mx-auto max-w-4xl px-6">
        <div className="text-center">
          <p className="micro-label">( How we label knowledge )</p>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl">
            One glance tells you what science says
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            Every remedy carries a single, honest traffic light. No jargon, no
            hedging — just green, orange, or red.
          </p>
        </div>
        <div className="mt-14">
          <Stepper steps={STEPS} />
        </div>
      </div>
    </section>
  );
}
