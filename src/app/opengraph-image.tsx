import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Ancestral Knowledge AI — Grandma's wisdom, with citations";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          background: "#0A0A12",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "Georgia, serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Radial gold glow */}
        <div
          style={{
            position: "absolute",
            top: -120,
            left: "50%",
            transform: "translateX(-50%)",
            width: 800,
            height: 500,
            background:
              "radial-gradient(ellipse at center, rgba(201,162,39,0.18) 0%, rgba(201,162,39,0.06) 45%, transparent 70%)",
            borderRadius: "50%",
          }}
        />

        {/* Bottom glow */}
        <div
          style={{
            position: "absolute",
            bottom: -80,
            left: "50%",
            transform: "translateX(-50%)",
            width: 600,
            height: 200,
            background:
              "radial-gradient(ellipse at center, rgba(201,162,39,0.08) 0%, transparent 70%)",
            borderRadius: "50%",
          }}
        />

        {/* Star icon */}
        <svg
          width="64"
          height="64"
          viewBox="0 0 512 512"
          style={{ marginBottom: 24 }}
        >
          <path
            d="M256 80 L294 220 L440 256 L294 292 L256 432 L218 292 L72 256 L218 220 Z"
            fill="#C9A227"
          />
        </svg>

        {/* Site name */}
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: "#F5EDD6",
            letterSpacing: "-1px",
            marginBottom: 16,
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          Ancestral{" "}
          <span style={{ color: "#C9A227" }}>Knowledge</span>
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: 28,
            color: "rgba(245,237,214,0.65)",
            fontFamily: "Georgia, serif",
            marginBottom: 48,
            letterSpacing: "0.01em",
          }}
        >
          Grandma&apos;s wisdom, with citations
        </div>

        {/* Evidence tier pills */}
        <div
          style={{
            display: "flex",
            gap: 32,
            alignItems: "center",
          }}
        >
          {[
            { color: "#22c55e", bg: "rgba(34,197,94,0.12)", label: "Evidence-backed" },
            { color: "#f97316", bg: "rgba(249,115,22,0.12)", label: "Traditional" },
            { color: "#ef4444", bg: "rgba(239,68,68,0.12)", label: "Unsafe — flagged" },
          ].map(({ color, bg, label }) => (
            <div
              key={label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                background: bg,
                border: `1px solid ${color}33`,
                borderRadius: 100,
                padding: "8px 20px",
              }}
            >
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: color,
                  boxShadow: `0 0 8px ${color}`,
                }}
              />
              <span style={{ color: "rgba(245,237,214,0.8)", fontSize: 18 }}>
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* URL badge */}
        <div
          style={{
            position: "absolute",
            bottom: 32,
            right: 40,
            fontSize: 18,
            color: "rgba(201,162,39,0.5)",
            fontFamily: "monospace",
            letterSpacing: "0.05em",
          }}
        >
          ancestral-knowledge.ai
        </div>
      </div>
    ),
    { ...size }
  );
}
