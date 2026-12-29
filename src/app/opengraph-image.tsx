import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}: projector retrofits, DRLs and auxiliary lights in ${site.city}`;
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
          padding: 72,
          backgroundColor: "#0d0d0e",
          color: "#f6f5f0",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, color: "#f8b22f" }}>{site.name}</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, lineHeight: 1.1 }}>
          <div style={{ display: "flex" }}>See further at night.</div>
          <div style={{ display: "flex" }}>Blind no one.</div>
        </div>
        <div style={{ display: "flex", fontSize: 36, color: "#c9c8c4" }}>
          {`Projector retrofits, DRLs and auxiliary lights in ${site.city}`}
        </div>
        <div style={{ display: "flex", fontSize: 36, color: "#f8b22f" }}>{`Call or WhatsApp ${site.phone}`}</div>
      </div>
    ),
    size,
  );
}
