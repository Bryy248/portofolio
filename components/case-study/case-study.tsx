import Image from "next/image";
import type { ReactNode } from "react";
import { Tag } from "@/components/ui/tag";
import { cn } from "@/lib/cn";
import type { Project } from "@/lib/projects";

/** The nine template sections, in reading order. MDX `##` headings must match these titles. */
export const caseStudySections = [
  "TL;DR",
  "Problem",
  "Research",
  "Insight",
  "Decisions & trade-offs",
  "Solution",
  "Architecture",
  "Results",
  "Reflection",
] as const;

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const showTodos = process.env.NODE_ENV !== "production";

/** Visible reminder while drafting; never rendered in a production build. */
export const Todo = ({ children }: { children: ReactNode }) =>
  showTodos ? (
    <aside className="not-prose my-6 rounded-xl border border-dashed border-heat bg-heat/10 p-4 text-sm">
      <strong className="font-mono text-xs tracking-wider uppercase">To do · </strong>
      {children}
    </aside>
  ) : null;

export const TLDR = ({ project, children }: { project: Project; children: ReactNode }) => {
  const meta = [
    { label: "Role", value: project.roles.join(", ") },
    { label: "Platform", value: project.platforms.join(" + ") },
    { label: "Team", value: project.team },
    { label: "Duration", value: project.duration },
  ].filter((item): item is { label: string; value: string } => item.value !== null);

  return (
    <div className="not-prose my-8 rounded-2xl border border-line bg-surface p-6">
      <div className="text-lede [&>p]:my-0">{children}</div>
      <dl className="mt-6 grid gap-4 border-t border-line pt-6 sm:grid-cols-2 md:grid-cols-4">
        {meta.map((item) => (
          <div key={item.label}>
            <dt className="font-mono text-xs tracking-wider text-muted uppercase">{item.label}</dt>
            <dd className="mt-1 text-sm">{item.value}</dd>
          </div>
        ))}
      </dl>
      {project.owned.length > 0 && (
        <div className="mt-6 border-t border-line pt-6">
          <p className="font-mono text-xs tracking-wider text-muted uppercase">What I owned</p>
          <ul className="mt-3 grid gap-2 text-sm">
            {project.owned.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tools">
        {project.stack.map((tool) => (
          <li key={tool}>
            <Tag>{tool}</Tag>
          </li>
        ))}
      </ul>
    </div>
  );
};

type DecisionProps = {
  title: string;
  context: string;
  options: readonly string[];
  choice: string;
  children: ReactNode;
};

/** One decision, always written as context → options → choice → reasoning. */
export const Decision = ({ title, context, options, choice, children }: DecisionProps) => (
  <section className="not-prose my-8 rounded-2xl border border-line bg-surface p-6">
    <h3 className="text-lg font-semibold">{title}</h3>
    <dl className="mt-4 grid gap-4 text-sm">
      <div>
        <dt className="font-mono text-xs tracking-wider text-muted uppercase">Context</dt>
        <dd className="mt-1">{context}</dd>
      </div>
      <div>
        <dt className="font-mono text-xs tracking-wider text-muted uppercase">Options</dt>
        <dd className="mt-1">
          <ul className="flex flex-col gap-1">
            {options.map((option) => (
              <li key={option} className="flex gap-2">
                <span aria-hidden="true" className="text-muted">
                  {option === choice ? "●" : "○"}
                </span>
                <span className={option === choice ? "font-medium" : "text-muted"}>
                  {option}
                  {option === choice && <span className="sr-only"> (chosen)</span>}
                </span>
              </li>
            ))}
          </ul>
        </dd>
      </div>
      <div className="rounded-xl bg-accent-soft p-4">
        <dt className="font-mono text-xs tracking-wider text-accent uppercase">Why</dt>
        <dd className="mt-1 text-ink">{children}</dd>
      </div>
    </dl>
  </section>
);

type Shot = { src?: string; alt: string; caption: string };

type ShotDevice = "iphone" | "watch";

const deviceFrame = {
  iphone: "aspect-9/19 rounded-4xl border-4",
  watch: "aspect-416/496 rounded-[22%] border-[6px] bg-black",
} as const satisfies Record<ShotDevice, string>;

const ShotFrame = ({ shot, device }: { shot: Shot; device: ShotDevice }) => (
  <figure className="flex w-56 shrink-0 snap-center flex-col gap-3 md:w-[calc((100%-2rem)/3)]">
    <div className={cn("relative overflow-hidden border-ink bg-ink/5", deviceFrame[device])}>
      {shot.src ? (
        <Image src={shot.src} alt={shot.alt} fill sizes="(min-width: 768px) 30vw, 14rem" className="object-cover" />
      ) : (
        <div role="img" aria-label={`Placeholder: ${shot.alt}`} className="grid h-full place-items-center p-4 text-center text-xs text-muted">
          Screenshot coming soon
        </div>
      )}
    </div>
    <figcaption className="text-sm text-muted">{shot.caption}</figcaption>
  </figure>
);

/** App screenshots: a native scroll-snap row on mobile, centered rows of three from md up. */
type ImageGalleryProps = { shots: readonly Shot[]; label: string; device?: ShotDevice };

export const ImageGallery = ({ shots, label, device = "iphone" }: ImageGalleryProps) => (
  <div
    role="region"
    aria-label={label}
    tabIndex={0}
    className="not-prose -mx-4 my-8 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-4 pb-4 md:mx-0 md:flex-wrap md:justify-center md:overflow-visible md:px-0"
  >
    {shots.map((shot) => (
      <ShotFrame key={shot.alt} shot={shot} device={device} />
    ))}
  </div>
);

type FigureProps = { src?: string; alt: string; caption: string; width?: number; height?: number };

/** One image per section max; the caption says why it matters. */
export const Figure = ({ src, alt, caption, width = 1600, height = 900 }: FigureProps) => (
  <figure className="not-prose my-8 xl:-mx-16">
    {src ? (
      <Image src={src} alt={alt} width={width} height={height} sizes="(min-width: 1024px) 50rem, 100vw" className="rounded-2xl" />
    ) : (
      <div
        role="img"
        aria-label={`Placeholder: ${alt}`}
        className="grid aspect-video place-items-center rounded-2xl border border-dashed border-line bg-surface p-6 text-center text-sm text-muted"
      >
        {alt}
      </div>
    )}
    <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>
  </figure>
);

type FlowStep = { title: string; detail: string };

/** Architecture as a left-to-right data flow; stacks vertically on narrow screens. */
export const Flow = ({ label, steps }: { label: string; steps: readonly FlowStep[] }) => (
  <figure className="not-prose my-8">
    <ol aria-label={label} className="flex flex-col items-stretch gap-2 md:flex-row">
      {steps.map((step, index) => (
        <li key={step.title} className="flex flex-col items-center gap-2 md:flex-1 md:flex-row md:items-stretch">
          {index > 0 && (
            <span aria-hidden="true" className="text-muted md:self-center">
              <span className="md:hidden">↓</span>
              <span className="max-md:hidden">→</span>
            </span>
          )}
          <div className="w-full rounded-xl border border-line bg-surface p-3 text-center">
            <p className="text-sm font-semibold">{step.title}</p>
            <p className="mt-1 text-xs text-muted">{step.detail}</p>
          </div>
        </li>
      ))}
    </ol>
    <figcaption className="mt-3 text-sm text-muted">{label}</figcaption>
  </figure>
);

type VideoProps = { src: string; poster: string; caption: string; portrait?: boolean };

/** A demo clip that only downloads when played. Portrait screen recordings stay phone-width. */
export const Video = ({ src, poster, caption, portrait = false }: VideoProps) => (
  <figure className={cn("not-prose my-8", portrait && "mx-auto max-w-xs")}>
    <video
      src={src}
      poster={poster}
      controls
      playsInline
      preload="none"
      className={cn("w-full rounded-2xl bg-ink/5", portrait ? "aspect-576/1248" : "aspect-video")}
    />
    <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>
  </figure>
);

/** YouTube embed on the privacy-enhanced domain; the player loads only when scrolled near. */
export const YouTube = ({ id, title, caption }: { id: string; title: string; caption: string }) => (
  <figure className="not-prose my-8">
    <iframe
      src={`https://www.youtube-nocookie.com/embed/${id}`}
      title={title}
      loading="lazy"
      allow="encrypted-media; picture-in-picture; fullscreen"
      referrerPolicy="strict-origin-when-cross-origin"
      className="aspect-video w-full rounded-2xl bg-ink/5"
    />
    <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>
  </figure>
);
