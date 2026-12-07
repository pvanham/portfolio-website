/** Web app manifest. */

import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Parker Van Ham — Websites, Software, and AI",
    short_name: "Parker Van Ham",
    description:
      "Websites, SEO, automations, local and cloud AI, custom software, and mobile apps for businesses.",
    start_url: "/",
    display: "standalone",
    background_color: "#100e0c",
    theme_color: "#e0a15c",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "48x48",
        type: "image/x-icon",
      },
    ],
  };
}
