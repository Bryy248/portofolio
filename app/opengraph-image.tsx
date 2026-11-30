import { OG_SIZE, renderOgCard } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = `${site.name}: ${site.headline}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgCard({
    eyebrow: "Portfolio",
    title: site.name,
    subtitle: site.headline,
    accent: "#4a4fd1",
  });
}
