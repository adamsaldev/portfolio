import { ImageResponse } from "next/og";
import { personal, seo } from "@/data/portfolio";

// Typographic share card generated at build time — no photos or logos.
// TODO(PORTFOLIO): Optionally replace with a designed /src/app/opengraph-image.png
export const alt = seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: 80,
          background: "#f5f5f7",
          color: "#1d1d1f",
        }}
      >
        <div style={{ display: "flex", fontSize: 32, fontWeight: 600, color: "#86868b" }}>
          {personal.title}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 128, fontWeight: 600, letterSpacing: -3, lineHeight: 1 }}>
            {personal.name}
          </div>
          <div style={{ marginTop: 32, fontSize: 34, color: "#6e6e73", maxWidth: 900, lineHeight: 1.35 }}>
            {personal.affiliation}
          </div>
        </div>
        <div style={{ display: "flex", width: 64, height: 6, borderRadius: 3, background: "#0071e3" }} />
      </div>
    ),
    size,
  );
}
