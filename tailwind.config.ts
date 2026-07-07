import type { Config } from "tailwindcss";

/**
 * Every color resolves through a CSS variable defined in `globals.css`, so the
 * two themes (Midnight Gold / Earth & Saffron) swap purely by flipping the
 * `data-theme` attribute on <html>. Components must reference these token names
 * (e.g. `bg-surface`, `text-accent`) — never a raw hex value.
 *
 * Tokens are stored as space-separated RGB channels (`10 10 18`) so Tailwind's
 * `/<alpha-value>` opacity utilities keep working (e.g. `bg-base/50`).
 */
const withAlpha = (token: string) => `rgb(var(${token}) / <alpha-value>)`;

const config: Config = {
  darkMode: ["selector", '[data-theme="dark"]'],
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // `canvas` (not `base`) so it never collides with Tailwind's built-in
        // `text-base` font-size utility.
        canvas: withAlpha("--c-base"),
        "on-accent": withAlpha("--c-on-accent"),
        surface: withAlpha("--c-surface"),
        "surface-2": withAlpha("--c-surface-2"),
        text: withAlpha("--c-text"),
        muted: withAlpha("--c-muted"),
        border: withAlpha("--c-border"),
        accent: withAlpha("--c-accent"),
        "accent-2": withAlpha("--c-accent-2"),
        tier1: withAlpha("--c-tier1"),
        tier2: withAlpha("--c-tier2"),
        tier3: withAlpha("--c-tier3"),
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        content: "72rem",
      },
      boxShadow: {
        glow: "0 0 40px -12px rgb(var(--c-accent) / 0.45)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% center" },
          "100%": { backgroundPosition: "-200% center" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease forwards",
        shimmer: "shimmer 6s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
