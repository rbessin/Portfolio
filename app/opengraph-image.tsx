import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Raphaël Bessin, software engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#07090b",
        color: "#d7e0e6",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          fontSize: 26,
          color: "#c6ff3d",
        }}
      >
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: 7,
            background: "#c6ff3d",
          }}
        />
        Open to internships & co-ops · Jan–Aug 2028
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontSize: 120,
            fontWeight: 900,
            fontStyle: "italic",
            letterSpacing: -4,
            lineHeight: 1,
          }}
        >
          RAPHAËL BESSIN
        </div>
        <div style={{ marginTop: 24, fontSize: 36, color: "#8a98a3" }}>
          CS @ Northeastern · Incoming co-op at WHOOP
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 26,
          color: "#6b7a86",
        }}
      >
        <span>raphaelbessin.com</span>
        <div
          style={{
            width: 220,
            height: 8,
            background: "#c6ff3d",
            borderRadius: 4,
          }}
        />
      </div>
    </div>,
    size,
  );
}
