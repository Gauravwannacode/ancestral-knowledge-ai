import { Hero } from "@/components/sections/Hero";
import { Mission } from "@/components/sections/Mission";
import { WhyDifferent } from "@/components/sections/WhyDifferent";
import { EvidenceTierExplainer } from "@/components/sections/EvidenceTierExplainer";
import { TraditionsCarousel } from "@/components/sections/TraditionsCarousel";
import { FeaturedRemedies } from "@/components/sections/FeaturedRemedies";
import { Stats } from "@/components/sections/Stats";
import { Faq } from "@/components/sections/Faq";
import { ChatCta } from "@/components/sections/ChatCta";
import { getFeaturedEntries, getFaqs, getStats, getTraditions } from "@/lib/api";

/**
 * Home — the cinematic landing page. All data comes from the `api` seam at build
 * time (static export). Interactive/animated pieces are client components nested
 * inside these server-rendered sections.
 */
export default async function Home() {
  const [traditions, featured, stats, faqs] = await Promise.all([
    getTraditions(),
    getFeaturedEntries(4),
    getStats(),
    getFaqs(),
  ]);

  return (
    <>
      <Hero />
      <Mission />
      <WhyDifferent />
      <EvidenceTierExplainer />
      <TraditionsCarousel traditions={traditions} />
      <FeaturedRemedies entries={featured} />
      <Stats stats={stats} />
      <Faq items={faqs} />
      <ChatCta />
    </>
  );
}
