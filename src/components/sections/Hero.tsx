"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroMedia } from "@/components/sections/HeroMedia";
import { SplitText } from "@/components/ui/SplitText";
import { ShinyText } from "@/components/ui/ShinyText";
import { Magnet } from "@/components/ui/Magnet";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Cinematic scroll-driven hero (one-of-one style): the media frame is pinned and
 * zooms while the headline reveals and the content lifts away. Degrades to a
 * static, fully-legible hero under reduced motion.
 */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    const content = contentRef.current;
    if (!section || !frame || !content || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=85%",
          scrub: true,
          pin: true,
        },
      });
      tl.to(frame, { scale: 1.18, borderRadius: 0, ease: "none" }, 0);
      tl.to(content, { yPercent: -12, opacity: 0, ease: "none" }, 0);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex h-[100svh] items-center justify-center overflow-hidden px-4"
    >
      {/* Zooming media frame (nested-frame look) */}
      <div
        ref={frameRef}
        className="absolute inset-3 overflow-hidden rounded-[2rem] border border-border sm:inset-6"
      >
        <HeroMedia />
      </div>

      {/* Foreground content — always cream: hero sits on dark video/WebGL in both themes */}
      <div ref={contentRef} className="relative z-10 mx-auto max-w-4xl text-center text-[#F5EDD6]">
        <ShinyText
          text="( 01 ) — ANCESTRAL KNOWLEDGE, WITH RECEIPTS"
          className="tracking-[0.22em]"
        />
        <SplitText
          as="h1"
          text="What our ancestors knew, and what science says today."
          className="mx-auto mt-6 max-w-3xl font-serif text-4xl leading-[1.05] text-[#F5EDD6] sm:text-6xl md:text-7xl"
        />
        <p className="mx-auto mt-6 max-w-xl text-balance text-lg text-[#F5EDD6]/60">
          Traditional remedies, rituals, and beliefs from the world&apos;s
          traditions — grounded in original sources and honestly labeled by the
          evidence.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Magnet>
            <Link
              href="/chat"
              className="inline-block rounded-full bg-accent px-8 py-3.5 font-medium text-on-accent shadow-glow transition-transform hover:scale-[1.03]"
            >
              Ask the AI
            </Link>
          </Magnet>
          <Link
            href="/library"
            className="rounded-full border border-[#F5EDD6]/30 bg-[#F5EDD6]/10 px-8 py-3.5 font-medium text-[#F5EDD6] backdrop-blur transition-colors hover:border-accent hover:text-accent"
          >
            Browse the library
          </Link>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <p className="micro-label animate-pulse text-[#F5EDD6]/50">— scroll down —</p>
      </div>
    </section>
  );
}
