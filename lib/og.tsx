import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

type OgCardProps = { eyebrow: string; title: string; subtitle: string; accent: string };

// Satori only understands inline styles and hex/rgb colors, so this can't reuse the Tailwind tokens.
export const renderOgCard = ({ eyebrow, title, subtitle, accent }: OgCardProps) =>
  new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#fbfaf7",
          color: "#1d1f2b",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, color: "#62657a" }}>
          <div style={{ width: 20, height: 20, borderRadius: 999, background: accent }} />
          {eyebrow}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>{title}</div>
          <div style={{ fontSize: 34, color: "#62657a", lineHeight: 1.35, maxWidth: 980 }}>{subtitle}</div>
        </div>
        <div style={{ fontSize: 26, color: "#4a4fd1" }}>Brian Chang · iOS engineer with a product mindset</div>
      </div>
    ),
    OG_SIZE,
  );

// Matches the "BC" mark in the site header: paper text on an ink rounded square.
export const renderMonogram = ({ width, height }: { width: number; height: number }) =>
  new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: width * 0.25,
          background: "#1d1f2b",
          color: "#fbfaf7",
          fontFamily: "sans-serif",
          fontSize: width * 0.44,
          fontWeight: 700,
          letterSpacing: -width * 0.01,
        }}
      >
        BC
      </div>
    ),
    { width, height },
  );
