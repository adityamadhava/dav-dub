import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "One Glyde",
    short_name: "One Glyde",
    description: "Drone façade cleaning for high-rise buildings in the Middle East and Asia.",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#7b1830",
    icons: [{ src: "/oneglyde-mark.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
