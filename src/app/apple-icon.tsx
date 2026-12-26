import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";
export const alt = "BrainPower B logo";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        alignItems: "center",
        background: "linear-gradient(145deg, #303857 0%, #171b2d 52%, #10131f 100%)",
        border: "3px solid rgba(255,255,255,0.28)",
        borderRadius: 42,
        boxShadow: "inset 0 2px 0 rgba(255,255,255,0.24)",
        display: "flex",
        height: "100%",
        justifyContent: "center",
        position: "relative",
        width: "100%",
      }}
    >
      <span
        style={{
          color: "#fff",
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: 126,
          fontWeight: 900,
          letterSpacing: "-15px",
          lineHeight: 1,
          marginLeft: -11,
        }}
      >
        B
      </span>
      <span
        style={{
          background: "#ffb84d",
          borderRadius: 5,
          height: 54,
          position: "absolute",
          right: 33,
          top: 38,
          width: 9,
        }}
      />
    </div>,
    size,
  );
}
