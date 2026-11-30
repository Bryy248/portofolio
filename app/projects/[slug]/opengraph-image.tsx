import { getProject, projects, type Project } from "@/lib/projects";
import { OG_SIZE, renderOgCard } from "@/lib/og";

export const alt = "Case study by Brian Chang";
export const size = OG_SIZE;
export const contentType = "image/png";

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

const accentHex = { sage: "#c2d4b0", heat: "#f0a052", breath: "#7cc6d4", film: "#e6cf7a" } as const satisfies Record<
  Project["accent"],
  string
>;

export default async function OpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  if (!project) throw new Error("Unknown project slug");

  return renderOgCard({
    eyebrow: `Case study · ${project.roles.join(", ")}`,
    title: project.title,
    subtitle: project.summary,
    accent: accentHex[project.accent],
  });
}
