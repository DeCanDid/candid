import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} | ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 80,
          background: "#080c24",
          color: "#eceffd",
        }}
      >
        <div style={{ fontSize: 220, fontWeight: 700, letterSpacing: -10, lineHeight: 0.9 }}>{site.name}</div>
        <div style={{ fontSize: 56, color: "#7c8cff", marginTop: 24 }}>{site.title}</div>
      </div>
    ),
    size,
  );
}
