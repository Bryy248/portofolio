"use client";

import { track } from "@vercel/analytics";
import * as m from "motion/react-m";
import Link from "next/link";
import { ViewTransition } from "react";
import { TrackedLink } from "@/components/analytics/tracked-link";
import { ProjectVisual } from "@/components/ui/project-visual";
import { StatusBadge } from "@/components/ui/status-badge";
import { Tag } from "@/components/ui/tag";
import type { Project } from "@/lib/projects";

const HOVER = { y: -4 } as const;
const TAP = { scale: 0.98 } as const;

const linkLabel = { github: "GitHub", "app-store": "App Store" } as const;

// The title link stretches over the whole card, so the outbound links can sit on top without nesting anchors.
export const ProjectCard = ({ project }: { project: Project }) => {
  const lenses = [
    { label: "Product", value: project.highlights.product },
    { label: "Engineering", value: project.highlights.engineering },
  ].filter((lens): lens is { label: string; value: string } => lens.value !== null);

  return (
    <m.article
      whileHover={HOVER}
      whileTap={TAP}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="group relative flex h-full flex-col gap-5 rounded-3xl border border-line bg-surface p-3 pb-6 transition-shadow duration-200 hover:shadow-xl hover:shadow-ink/5"
    >
      <ViewTransition name={`cover-${project.slug}`} share="morph" default="none">
        <ProjectVisual project={project} sizes="(min-width: 768px) 50vw, 100vw" />
      </ViewTransition>

      <div className="flex flex-1 flex-col gap-4 px-3">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={project.status} />
          {project.roles.map((role) => (
            <Tag key={role} tone="accent">
              {role}
            </Tag>
          ))}
        </div>

        <h3 className="text-2xl font-semibold tracking-tight">
          <Link
            href={`/projects/${project.slug}`}
            onClick={() => track("open_case_study", { label: project.slug })}
            className="after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent"
          >
            {project.title}
          </Link>
        </h3>

        <p className="text-sm">{project.problem}</p>

        <dl className="grid gap-3 border-t border-line pt-4 text-sm">
          {lenses.map((lens) => (
            <div key={lens.label} className="grid gap-1 sm:grid-cols-[6.5rem_1fr] sm:gap-3">
              <dt className="font-mono text-xs leading-5 tracking-wider text-muted uppercase">{lens.label}</dt>
              <dd>{lens.value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-auto pt-2 text-sm text-muted">{project.stack.join(" · ")}</p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-medium">
          <span className="inline-flex items-center gap-1 text-accent">
            Read case study
            <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </span>
          {project.link.url && (
            <TrackedLink
              href={project.link.url}
              event={project.link.kind === "github" ? "github" : "app_store"}
              label={project.slug}
              className="relative z-10 inline-flex min-h-11 items-center gap-1 text-muted underline-offset-4 hover:text-ink hover:underline"
            >
              {linkLabel[project.link.kind]} <span aria-hidden="true">↗</span>
              <span className="sr-only">: {project.title} (opens in a new tab)</span>
            </TrackedLink>
          )}
          {project.demoVideo && (
            <TrackedLink
              href={project.demoVideo}
              event="demo_video"
              label={project.slug}
              className="relative z-10 inline-flex min-h-11 items-center gap-1 text-muted underline-offset-4 hover:text-ink hover:underline"
            >
              Demo video <span aria-hidden="true">↗</span>
              <span className="sr-only">: {project.title} (opens in a new tab)</span>
            </TrackedLink>
          )}
        </div>
      </div>
    </m.article>
  );
};
