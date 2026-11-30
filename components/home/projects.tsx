import { Stagger, StaggerItem } from "@/components/motion/fade-in";
import { Section } from "@/components/ui/section";
import { projects } from "@/lib/projects";
import { ProjectCard } from "./project-card";

export const Projects = () => (
  <Section
    id="projects"
    eyebrow="Selected work"
    title="Four projects, four angles."
    intro="Croqet shows the product side, Heace the tech lead side, Coughie the ML side, rèlic product research and iOS craft. Each one opens a full case study: problem, research, decisions, and results."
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
