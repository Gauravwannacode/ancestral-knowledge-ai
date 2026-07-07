import { MagicBento, type BentoItem } from "@/components/ui/MagicBento";
import { AnimatedContent } from "@/components/ui/AnimatedContent";

const ITEMS: BentoItem[] = [
  {
    title: "Cited from the source",
    description:
      "Every entry pairs the original text — verse, translation, citation — with its historical context. Not hearsay.",
    icon: "📜",
    span: "md:col-span-2",
  },
  {
    title: "Honestly labeled",
    description:
      "A simple green / orange / red light tells you what modern evidence says — supported, unproven, or unsafe.",
    icon: "🚦",
  },
  {
    title: "Safety first",
    description:
      "Emergencies route you to medical care immediately. We never give risky dosages or advise stopping prescribed medicine.",
    icon: "⚕️",
  },
  {
    title: "Many traditions",
    description:
      "Built as a pipeline, launched one tradition at a time with expert review — Ayurveda first, the world next.",
    icon: "🌍",
    span: "md:col-span-2",
  },
];

/** "What makes us different" — a Magic Bento features grid. */
export function WhyDifferent() {
  return (
    <section className="mx-auto max-w-content px-6 py-24">
      <AnimatedContent>
        <p className="micro-label">( Why we&apos;re different )</p>
        <h2 className="mt-3 max-w-2xl font-serif text-3xl sm:text-5xl">
          Not folklore. A cited, honest record.
        </h2>
      </AnimatedContent>
      <div className="mt-12">
        <MagicBento items={ITEMS} />
      </div>
    </section>
  );
}
