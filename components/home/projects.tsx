import { Stagger, StaggerItem } from "@/components/motion/fade-in";
import { Section } from "@/components/ui/section";
import { projects } from "@/lib/projects";
import { ProjectCard } from "./project-card";

export const Projects = () => (
  <Section
    id="projects"
    eyebrow="Selected work"
    title="Four projects, product and code in each."
    intro="Every project had a product problem and an engineering problem, and I worked on both. rèlic comes first because it's live on the App Store. Each card opens a full case study with the research, the decisions, the architecture, and the results."
  >
    <Stagger className="grid gap-6 md:grid-cols-2">
      {projects.map((project) => (
        <StaggerItem key={project.slug}>
          <ProjectCard project={project} />
        </StaggerItem>
      ))}
    </Stagger>
  </Section>
);
