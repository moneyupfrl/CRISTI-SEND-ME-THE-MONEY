import { ImageResponse } from "next/og";

export const alt = "BrainPower — Ideas for a smarter everyday";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        alignItems: "center",
        background: "linear-gradient(135deg, #121528 0%, #272052 100%)",
        color: "white",
        display: "flex",
        height: "100%",
        justifyContent: "center",
        width: "100%",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 900 }}>
        <div style={{ color: "#aaa2ff", fontSize: 34, fontWeight: 700 }}>BRAINPOWER</div>
        <div style={{ fontSize: 76, fontWeight: 800, letterSpacing: -3 }}>Ideas for a smarter everyday.</div>
        <div style={{ color: "#c5c6d3", fontSize: 28 }}>Clear guides for curious minds.</div>
      </div>
    </div>,
    size,
  );
}
