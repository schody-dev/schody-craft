import { ImageResponse } from "next/og";
import { OG_IMAGE_DATA_URI } from "@/lib/og-image-data";

export const alt = "Klubokawiarnia Schody — bar, Plac Solny 13, Wrocław";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%" }}>
        <img src={OG_IMAGE_DATA_URI} alt="" width={1200} height={630} style={{ objectFit: "cover" }} />
      </div>
    ),
    { ...size },
  );
}
