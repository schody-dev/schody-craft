import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Schody — klubokawiarnia", short_name: "Schody",
    description: "Kawa, kultura i house przy Placu Solnym 13 we Wrocławiu.",
    start_url: "/", display: "standalone", background_color: "#06121d", theme_color: "#06121d",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }],
  };
}
