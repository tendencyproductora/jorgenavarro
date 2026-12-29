import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Jorge Navarro | Desarrollador Web",
    short_name: "Jorge Navarro",
    description:
      "Portfolio profesional de Jorge Navarro, desarrollador web en Mendoza.",
    start_url: "/",
    display: "standalone",
    background_color: "#0b0c09",
    theme_color: "#0b0c09",
    lang: "es-AR",
    icons: [
      {
        src: "/images/jn-icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/images/jn-icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
