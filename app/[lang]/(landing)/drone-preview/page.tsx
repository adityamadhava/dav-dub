import type { Metadata } from "next";
import DronePreview from "@/components/hero3d/DronePreview";

// A working preview of the 3D drone for the team. Not linked from the site and kept out of search.
export const metadata: Metadata = {
  title: { absolute: "Drone preview | One Glyde" },
  robots: { index: false, follow: false },
};

export default function DronePreviewPage() {
  return <DronePreview />;
}
