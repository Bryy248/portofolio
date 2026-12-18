import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ViewTransition } from "react";
import { TrackedLink, type TrackedEvent } from "@/components/analytics/tracked-link";
import { TLDR, Todo, caseStudySections, slugify } from "@/components/case-study/case-study";
import { ReadingProgress } from "@/components/motion/reading-progress";
import { ProjectVisual } from "@/components/ui/project-visual";
import { StatusBadge } from "@/components/ui/status-badge";
import {
  getNextProject,
  getProject,
  isProjectSlug,
  projects,
  type Project,
  type ProjectLink,
} from "@/lib/projects";

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export const generateMetadata = async ({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> => {
  const project = getProject((await params).slug);
  if (!project) return {};
  const description = `${project.summary} Case study: ${project.roles.join(", ")}.`;
  return {
    title: `${project.title} case study`,
    description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: `${project.title} · case study`, description, type: "article" },
  };
};

export default async function CaseStudyPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  if (!isProjectSlug(slug)) notFound();

  const project = getProject(slug);
  if (!project) notFound();

  const { default: Content } = await import(`@/content/projects/${slug}.mdx`);
  const next = getNextProject(slug);

  return (
    <>
      <ReadingProgress />
      <article className="mx-auto max-w-300 px-4 pt-10 pb-20 sm:px-6 lg:pt-16">
        <header className="max-w-3xl">
          <Link
            href="/#projects"
            className="-ml-3 inline-flex min-h-11 items-center gap-1 px-3 text-sm text-muted transition-colors hover:text-ink"
          >
            <span aria-hidden="true">←</span> All projects
          </Link>
          <p className="mt-6 font-mono text-xs tracking-widest text-muted uppercase">
            Case study · {project.angle}
          </p>
          <h1 className="mt-3 text-display font-semibold tracking-tight">{project.title}</h1>
          <p className="mt-4 text-lede text-muted">{project.summary}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
            <StatusBadge status={project.status} />
            <ProjectLinkOut project={project} />
          </div>
        </header>

        <ViewTransition name={`cover-${project.slug}`} share="morph" default="none">
          <ProjectVisual project={project} sizes="(min-width: 1200px) 1200px, 100vw" priority className="mt-10 rounded-3xl" />
        </ViewTransition>

        <div className="mt-14 grid gap-12 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-16">
          <TableOfContents />
          <div className="max-w-prose min-w-0 text-ink">
            <Content components={{ TLDR: ({ children }: { children: ReactNode }) => <TLDR project={project}>{children}</TLDR> }} />
          </div>
        </div>

        <nav aria-label="Next case study" className="mt-24 border-t border-line pt-10">
          <p className="font-mono text-xs tracking-widest text-muted uppercase">Next case study</p>
          <Link href={`/projects/${next.slug}`} className="group mt-3 inline-flex items-baseline gap-3">
            <span className="text-title font-semibold tracking-tight">{next.title}</span>
            <span aria-hidden="true" className="text-2xl text-accent transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </Link>
          <p className="mt-2 max-w-xl text-muted">{next.problem}</p>
        </nav>
      </article>
    </>
  );
}

const linkCopy = {
  github: { label: "View on GitHub", pending: "GitHub repo coming soon", event: "github" },
  "app-store": { label: "Download on the App Store", pending: "App Store link coming soon", event: "app_store" },
} as const satisfies Record<ProjectLink["kind"], { label: string; pending: string; event: TrackedEvent }>;

const ProjectLinkOut = ({ project }: { project: Project }) => {
  const copy = linkCopy[project.link.kind];

  if (!project.link.url) {
    return (
      <>
        <span className="inline-flex min-h-11 items-center rounded-full border border-dashed border-line px-4 text-sm text-muted">
          {copy.pending}
        </span>
        <Todo>
          Add the {project.link.kind === "github" ? "GitHub repo" : "App Store URL"} for {project.title} in lib/projects.ts.
        </Todo>
      </>
    );
  }

  return (
    <TrackedLink
      href={project.link.url}
      event={copy.event}
      label={project.slug}
      className="-ml-3 inline-flex min-h-11 items-center gap-1 px-3 text-sm font-medium text-accent underline-offset-4 hover:underline"
    >
      {copy.label} <span aria-hidden="true">↗</span>
      <span className="sr-only">(opens in a new tab)</span>
    </TrackedLink>
  );
};

const TableOfContents = () => (
  <nav aria-label="On this page" className="hidden lg:block">
    <div className="sticky top-24">
      <p className="mb-3 font-mono text-xs tracking-widest text-muted uppercase">On this page</p>
      <ol className="flex flex-col border-l border-line text-sm">
        {caseStudySections.map((section) => (
          <li key={section}>
            <a
              href={`#${slugify(section)}`}
              className="-ml-px flex min-h-9 items-center border-l border-transparent pl-4 text-muted transition-colors hover:border-ink hover:text-ink"
            >
              {section}
            </a>
          </li>
        ))}
      </ol>
    </div>
  </nav>
);
