import type { FaqItem } from "@/lib/types";

/**
 * Numbered FAQ accordion (taxo style). Uses native <details>/<summary> so it's
 * keyboard-accessible and works without JavaScript.
 */
export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <section className="mx-auto max-w-3xl px-6 py-24">
      <div className="text-center">
        <p className="micro-label">( FAQ )</p>
        <h2 className="mt-3 font-serif text-3xl sm:text-5xl">
          The honest questions
        </h2>
      </div>

      <div className="mt-12 divide-y divide-border border-y border-border">
        {items.map((item, i) => (
          <details key={item.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-start gap-4">
              <span className="micro-label mt-1 shrink-0">
                ( {String(i + 1).padStart(2, "0")} )
              </span>
              <span className="flex-1 font-serif text-lg text-text sm:text-xl">
                {item.q}
              </span>
              <span
                aria-hidden
                className="mt-1 shrink-0 text-accent transition-transform duration-300 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-3 pl-[3.25rem] pr-8 text-sm leading-relaxed text-muted">
              {item.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
