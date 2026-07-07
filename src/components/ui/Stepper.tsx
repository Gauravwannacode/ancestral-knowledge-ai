"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

export interface Step {
  label: string;
  content: React.ReactNode;
}

/**
 * React Bits "Stepper" — a horizontal stepper the user clicks through. Used for
 * the evidence-tier explainer (the trust centerpiece): each step reveals one
 * traffic-light tier and its meaning.
 */
export function Stepper({ steps }: { steps: Step[] }) {
  const [active, setActive] = useState(0);

  return (
    <div>
      {/* Step rail */}
      <div className="flex items-center">
        {steps.map((step, i) => {
          const done = i <= active;
          return (
            <div key={step.label} className="flex flex-1 items-center last:flex-none">
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-current={i === active ? "step" : undefined}
                className="flex items-center gap-3 text-left"
              >
                <span
                  className={cn(
                    "grid h-9 w-9 shrink-0 place-items-center rounded-full border text-sm font-semibold transition-colors",
                    done
                      ? "border-accent bg-accent text-on-accent"
                      : "border-border text-muted",
                  )}
                >
                  {i + 1}
                </span>
                <span
                  className={cn(
                    "hidden text-sm transition-colors sm:inline",
                    i === active ? "text-text" : "text-muted",
                  )}
                >
                  {step.label}
                </span>
              </button>
              {i < steps.length - 1 && (
                <span
                  aria-hidden
                  className={cn(
                    "mx-3 h-px flex-1 transition-colors",
                    i < active ? "bg-accent" : "bg-border",
                  )}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Active step content */}
      <div className="mt-8">{steps[active].content}</div>

      {/* Prev / next */}
      <div className="mt-8 flex justify-between">
        <button
          type="button"
          onClick={() => setActive((a) => Math.max(0, a - 1))}
          disabled={active === 0}
          className="rounded-full border border-border px-5 py-2 text-sm text-text transition-colors hover:border-accent disabled:opacity-30"
        >
          Back
        </button>
        <button
          type="button"
          onClick={() => setActive((a) => Math.min(steps.length - 1, a + 1))}
          disabled={active === steps.length - 1}
          className="rounded-full bg-accent px-5 py-2 text-sm font-medium text-on-accent transition-transform hover:scale-[1.03] disabled:opacity-30"
        >
          Next tier
        </button>
      </div>
    </div>
  );
}
