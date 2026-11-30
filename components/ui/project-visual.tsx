import Image from "next/image";
import { cn } from "@/lib/cn";
import type { Project } from "@/lib/projects";

const accentBackground = {
  heat: "bg-heat",
  breath: "bg-breath",
  film: "bg-film",
  sage: "bg-sage",
} as const satisfies Record<Project["accent"], string>;

type ProjectVisualProps = {
  project: Project;
  sizes: string;
  priority?: boolean;
  className?: string;
};

export const ProjectVisual = ({ project, sizes, priority = false, className }: ProjectVisualProps) => (
  <div
    className={cn(
      "@container relative aspect-video overflow-hidden rounded-2xl outline outline-1 -outline-offset-1 outline-ink/10",
      accentBackground[project.accent],
      className,
    )}
  >
    {project.cover ? (
      <Image
        src={project.cover}
        alt=""
        fill
        sizes={sizes}
        {...(priority ? { fetchPriority: "high", loading: "eager" } : { loading: "lazy" })}
        className="object-cover"
      />
    ) : (
      <PlaceholderArt project={project} />
    )}
  </div>
);

// Generated stand-in until real covers exist. Decorative, so hidden from assistive tech.
const PlaceholderArt = ({ project }: { project: Project }) => (
  <div aria-hidden="true" className="absolute inset-0 flex items-end justify-center gap-[4%] pt-[8%]">
    <div className="absolute inset-0 bg-radial-[at_30%_20%] from-white/45 to-transparent to-60%" />
    {project.device === "watch-iphone" && <WatchFrame title={project.title} screen={project.watchScreen} />}
    <PhoneFrame title={project.title} screen={project.screen} />
  </div>
);

// The phone is ~30% of the visual: at most ~360px wide on the 1200px case study cover.
const SCREEN_SIZES = "(min-width: 1200px) 360px, 30vw";

type PhoneFrameProps = { title: string; screen: string | null };

const PhoneFrame = ({ title, screen }: PhoneFrameProps) => (
  <div className="relative w-[30%] translate-y-[12%] rounded-[14%/7%] bg-ink p-[2.5%] shadow-2xl">
    {screen ? (
      <div className="relative aspect-9/19 overflow-hidden rounded-[11%/5.5%] bg-paper">
        <Image src={screen} alt="" fill sizes={SCREEN_SIZES} className="object-cover object-top" />
      </div>
    ) : (
      <div className="flex aspect-9/19 flex-col gap-[6%] rounded-[11%/5.5%] bg-paper p-[9%]">
        <div className="mx-auto h-[3%] w-1/3 rounded-full bg-ink" />
        <p className="text-[clamp(0.5rem,2.4cqi,1rem)] font-semibold tracking-tight text-ink">{title}</p>
        <div className="h-[22%] rounded-xl bg-ink/8" />
        <div className="h-[4%] w-3/4 rounded-full bg-ink/12" />
        <div className="h-[4%] w-1/2 rounded-full bg-ink/12" />
        <div className="mt-auto h-[8%] rounded-full bg-ink" />
      </div>
    )}
  </div>
);

// The watch is ~17% of the visual: at most ~200px wide on the cover.
const WATCH_SIZES = "(min-width: 1200px) 200px, 17vw";

type WatchFrameProps = { title: string; screen: string | null };

const WatchFrame = ({ title, screen }: WatchFrameProps) => (
  <div className="relative mb-[12%] w-[17%] rounded-[28%] bg-ink p-[2%] shadow-2xl">
    {screen ? (
      <div className="relative aspect-416/496 overflow-hidden rounded-[24%] bg-black">
        <Image src={screen} alt="" fill sizes={WATCH_SIZES} className="object-cover" />
      </div>
    ) : (
      <div className="flex aspect-4/5 flex-col justify-between rounded-[24%] bg-paper p-[12%]">
        <p className="text-[clamp(0.4rem,1.6cqi,0.75rem)] font-semibold text-ink">{title}</p>
        <div className="aspect-square w-3/5 self-center rounded-full border-4 border-ink/80" />
      </div>
    )}
  </div>
);
