import { CountUp } from "@/components/ui/CountUp";
import type { Stat } from "@/lib/types";

/** Animated stat counters. */
export function Stats({ stats }: { stats: Stat[] }) {
  return (
    <section className="mx-auto max-w-content px-6 py-20">
      <div className="grid gap-8 rounded-3xl border border-border bg-surface/40 p-10 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="font-serif text-4xl text-accent sm:text-5xl">
              <CountUp to={stat.value} suffix={stat.suffix ?? ""} />
            </div>
            <p className="mt-2 text-sm text-muted">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
