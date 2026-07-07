import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { GhostWatermark } from "@/components/sections/GhostWatermark";

/** Mission statement — large word-by-word revealing prose over a ghost word. */
export function Mission() {
  return (
    <section className="relative overflow-hidden py-28">
      <GhostWatermark text="Wisdom" />
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <p className="micro-label mb-6">( Our mission )</p>
        <ScrollReveal className="font-serif text-2xl leading-snug sm:text-4xl sm:leading-snug">
          We preserve what our grandmothers knew — remedies, rituals, and
          beliefs — and hand it forward with its original source and an honest
          note on what modern evidence says. Not folklore forwarded on WhatsApp.
          Knowledge, with receipts.
        </ScrollReveal>
      </div>
    </section>
  );
}
