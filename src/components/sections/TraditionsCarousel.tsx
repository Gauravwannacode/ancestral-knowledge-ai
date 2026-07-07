import Link from "next/link";
import { Carousel } from "@/components/ui/Carousel";
import type { Tradition } from "@/lib/types";

/** Traditions showcase — a carousel of tradition cards with coming-soon states. */
export function TraditionsCarousel({ traditions }: { traditions: Tradition[] }) {
  return (
    <section className="mx-auto max-w-content px-6 py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="micro-label">( Traditions )</p>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl">
            One tradition at a time, done right
          </h2>
        </div>
        <p className="max-w-sm text-sm text-muted">
          Each tradition launches only after expert review. Ayurveda and Indian
          folk practice are live; more are on the way.
        </p>
      </div>

      <div className="mt-12">
        <Carousel ariaLabel="Traditions">
          {traditions.map((t) => {
            const live = t.status === "live";
            const card = (
              <div
                className={`flex h-full flex-col rounded-3xl border border-border bg-surface/50 p-6 transition-colors ${
                  live ? "hover:border-accent" : "opacity-70"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="micro-label">{t.region}</span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs ${
                      live
                        ? "border-tier1/40 text-tier1"
                        : "border-border text-muted"
                    }`}
                  >
                    {live ? "Live" : "Coming soon"}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-2xl">{t.name}</h3>
                <p className="mt-2 flex-1 text-sm text-muted">{t.blurb}</p>
                <span
                  className={`mt-6 text-sm font-medium ${
                    live ? "text-accent" : "text-muted"
                  }`}
                >
                  {live ? "Explore →" : "Notify me"}
                </span>
              </div>
            );

            return live ? (
              <Link key={t.slug} href="/library" className="block h-full">
                {card}
              </Link>
            ) : (
              <div key={t.slug} className="h-full">
                {card}
              </div>
            );
          })}
        </Carousel>
      </div>
    </section>
  );
}
