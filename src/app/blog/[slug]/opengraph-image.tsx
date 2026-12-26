import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { getPostBySlug } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "BrainPower practical guide social preview";

type Props = { params: Promise<{ slug: string }> };

export default async function OpenGraphImage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();
  const siteHost = new URL(SITE_URL).host;

  return new ImageResponse(
    <div
      style={{
        alignItems: "stretch",
        background: "#171916",
        color: "#f5f1e8",
        display: "flex",
        flexDirection: "column",
        fontFamily: "Arial, Helvetica, sans-serif",
        height: "100%",
        justifyContent: "space-between",
        padding: "58px 68px",
        position: "relative",
        width: "100%",
      }}
    >
      <div
        style={{
          border: "1px solid #575a50",
          borderRadius: "999px",
          color: "#ff9677",
          display: "flex",
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: "0.12em",
          padding: "12px 20px",
          width: "fit-content",
        }}
      >
        BRAINPOWER · FIELD GUIDES
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            color: "#ff9677",
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
          }}
        >
          {post.category}
        </div>
        <div
          style={{
            color: "#f5f1e8",
            display: "flex",
            fontFamily: "Georgia, Times New Roman, serif",
            fontSize: post.title.length > 72 ? 48 : 60,
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 1.08,
            maxWidth: 1020,
          }}
        >
          {post.title}
        </div>
      </div>
      <div
        style={{
          borderTop: "1px solid #575a50",
          color: "#c5c6bb",
          display: "flex",
          fontSize: 19,
          justifyContent: "space-between",
          paddingTop: 18,
        }}
      >
        <span>Real answers. Useful next steps.</span>
        <span>{siteHost}</span>
      </div>
      <div
        style={{
          background: "#c84227",
          borderRadius: "50%",
          height: 260,
          opacity: 0.18,
          position: "absolute",
          right: -110,
          top: 130,
          width: 260,
        }}
      />
    </div>,
    size,
  );
}
