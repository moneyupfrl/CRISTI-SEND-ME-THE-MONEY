import { ImageResponse } from "next/og";

export const alt = "BrainPower — Learn everything in one place!";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        alignItems: "center",
        background: "linear-gradient(135deg, #111827 0%, #252b48 58%, #171b2d 100%)",
        color: "white",
        display: "flex",
        height: "100%",
        justifyContent: "center",
        overflow: "hidden",
        padding: "64px",
        position: "relative",
        width: "100%",
      }}
    >
      <div
        style={{
          border: "1px solid rgba(255,255,255,0.28)",
          borderRadius: 38,
          boxShadow: "inset 0 2px 0 rgba(255,255,255,0.22)",
          display: "flex",
          height: 142,
          justifyContent: "center",
          marginRight: 36,
          position: "relative",
          width: 142,
          background: "linear-gradient(145deg, #303857 0%, #171b2d 52%, #10131f 100%)",
        }}
      >
        <span
          style={{
            alignItems: "center",
            color: "#fff",
            display: "flex",
            fontFamily: "Arial, Helvetica, sans-serif",
            fontSize: 104,
            fontWeight: 900,
            letterSpacing: -12,
            lineHeight: 1,
            marginLeft: -10,
          }}
        >
          B
        </span>
        <span
          style={{
            background: "#ffb84d",
            borderRadius: 4,
            height: 43,
            position: "absolute",
            right: 25,
            top: 30,
            width: 7,
          }}
        />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 770 }}>
        <div style={{ color: "#ffb84d", fontSize: 24, fontWeight: 800, letterSpacing: 4 }}>
          BRAINPOWER
        </div>
        <div style={{ fontSize: 66, fontWeight: 800, letterSpacing: -3, lineHeight: 1.05 }}>
          Learn everything in one place!
        </div>
        <div style={{ color: "#c5c6d3", fontSize: 25 }}>
          Practical answers. Clear guides. Useful next steps.
        </div>
      </div>
      <div
        style={{
          border: "1px solid rgba(255,184,77,0.28)",
          borderRadius: "50%",
          height: 500,
          position: "absolute",
          right: -210,
          top: -225,
          width: 500,
        }}
      />
      <div
        style={{
          background: "rgba(255,184,77,0.12)",
          borderRadius: "50%",
          height: 290,
          position: "absolute",
          right: -75,
          top: -100,
          width: 290,
        }}
      />
    </div>,
    size,
  );
}
