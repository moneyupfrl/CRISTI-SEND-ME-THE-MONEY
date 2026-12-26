import { ImageResponse } from "next/og";

export const size = { width: 96, height: 96 };
export const contentType = "image/png";
export const alt = "BrainPower B logo";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        alignItems: "center",
        background: "linear-gradient(145deg, #303857 0%, #171b2d 52%, #10131f 100%)",
        border: "2px solid rgba(255,255,255,0.28)",
        borderRadius: 23,
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.24)",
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
          fontSize: 67,
          fontWeight: 900,
          letterSpacing: "-8px",
          lineHeight: 1,
          marginLeft: -6,
        }}
      >
        B
      </span>
      <span
        style={{
          background: "#ffb84d",
          borderRadius: 3,
          height: 30,
          position: "absolute",
          right: 17,
          top: 20,
          width: 5,
        }}
      />
    </div>,
    size,
  );
}
