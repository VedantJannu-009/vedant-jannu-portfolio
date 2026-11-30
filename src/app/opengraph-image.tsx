import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Vedant Jannu — Full-Stack Developer";
export const dynamic = "force-static";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#08090b",
          color: "#f5f3ee",
          fontFamily: "monospace",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, opacity: 0.72 }}>
          <span>vedant@portfolio:~$</span>
          <span>exit 0</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 32, color: "#5fd08a" }}>$ whoami</div>
          <div style={{ display: "flex", fontSize: 92, lineHeight: 1.05, letterSpacing: -4 }}>
            Vedant Jannu
          </div>
          <div style={{ display: "flex", fontSize: 34, opacity: 0.78 }}>
            Full-stack developer · AI features · security-minded engineering
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 26,
            opacity: 0.55,
            borderTop: "1px solid #2a2d33",
            paddingTop: 24,
          }}
        >
          <span>console-first portfolio</span>
          <span>localhost:3000</span>
        </div>
      </div>
    ),
    size,
  );
}
