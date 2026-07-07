"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";

/**
 * Full-bleed hero background.
 *
 * Renders a looping muted <video> when a file is provided for the active theme;
 * otherwise falls back to the React Bits WebGL background (Silk on light, Light
 * Rays on dark). WebGL is lazy-loaded client-only via next/dynamic so it never
 * blocks first paint or breaks the static export. A CSS gradient (from the hero
 * tokens) sits underneath so the section looks finished before/without WebGL.
 *
 * When hero videos arrive, drop them in /public/videos and set the paths here.
 */
// Download from Pexels (free, no attribution required) and place in public/videos/:
//   dark  → pexels.com/video/stone-tools-used-in-crushing-herbs-and-spices-4902170
//   light → pexels.com/video/slow-motion-burning-incense-smoke-35853611
const HERO_VIDEO: Record<"dark" | "light", string | null> = {
  dark: "/videos/hero-dark.mp4",
  light: "/videos/hero-light.mp4",
};

const LightRays = dynamic(() => import("@/components/ui/LightRays"), { ssr: false });
const Silk = dynamic(() => import("@/components/ui/Silk"), { ssr: false });

export function HeroMedia() {
  const { theme } = useTheme();
  const [videoFailed, setVideoFailed] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Defer WebGL mount until after hydration to keep first paint cheap.
  useEffect(() => setMounted(true), []);

  const videoSrc = HERO_VIDEO[theme];
  const showVideo = Boolean(videoSrc) && !videoFailed;

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Base gradient — the always-present finished-looking floor. */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% -10%, rgb(var(--hero-from)) 0%, rgb(var(--hero-via)) 45%, rgb(var(--hero-to)) 100%)",
        }}
      />

      {showVideo ? (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          onError={() => setVideoFailed(true)}
          src={videoSrc ?? undefined}
        />
      ) : (
        mounted && (theme === "light" ? <Silk /> : <LightRays />)
      )}

      {/* Legibility scrim + soft vignette. */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(90% 70% at 50% 40%, transparent 40%, rgb(var(--c-base) / 0.55) 100%)",
        }}
      />
    </div>
  );
}
