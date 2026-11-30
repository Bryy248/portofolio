"use client";

import { track } from "@vercel/analytics";
import * as m from "motion/react-m";
import Link from "next/link";
import { ViewTransition } from "react";
import { Tag } from "@/components/ui/tag";
import { ProjectVisual } from "@/components/ui/project-visual";
import type { Project } from "@/lib/projects";

const HOVER = { y: -4 } as const;
const TAP = { scale: 0.98 } as const;

export const ProjectCard = ({ project }: { project: Project }) => (
  <m.article whileHover={HOVER} whileTap={TAP} transition={{ duration: 0.2, ease: "easeOut" }} className="h-full">
    <Link
      href={`/projects/${project.slug}`}
      onClick={() => track("open_case_study", { label: project.slug })}
      className="group flex h-full flex-col gap-5 rounded-3xl border border-line bg-surface p-3 pb-6 transition-shadow duration-200 hover:shadow-xl hover:shadow-ink/5"
    >
      <ViewTransition name={`cover-${project.slug}`} share="morph" default="none">
        <ProjectVisual project={project} sizes="(min-width: 768px) 50vw, 100vw" />
      </ViewTransition>

      <div className="flex flex-1 flex-col gap-4 px-3">
        <div className="flex flex-wrap items-center gap-2">
          {project.roles.map((role) => (
            <Tag key={role} tone="accent">
              {role}
            </Tag>
          ))}
        </div>

        <h3 className="text-2xl font-semibold tracking-tight">{project.title}</h3>

        <dl className="grid gap-3 text-sm">
          <div>
            <dt className="font-mono text-xs tracking-wider text-muted uppercase">Problem</dt>
            <dd className="mt-1">{project.problem}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs tracking-wider text-muted uppercase">Outcome</dt>
            <dd className="mt-1">{project.outcome}</dd>
          </div>
        </dl>

        <p className="mt-auto pt-2 text-sm text-muted">{project.stack.join(" · ")}</p>

        <span className="inline-flex items-center gap-1 text-sm font-medium text-accent">
          Read case study
          <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
            →
          </span>
        </span>
      </div>
    </Link>
  </m.article>
);
