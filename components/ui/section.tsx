import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { FadeIn } from "@/components/motion/fade-in";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
};

export const Section = ({ id, eyebrow, title, intro, children, className }: SectionProps) => (
  <section id={id} aria-labelledby={`${id}-title`} className={cn("py-20 sm:py-24 lg:py-28", className)}>
    <FadeIn className="mb-10 max-w-2xl sm:mb-12">
      <p className="mb-3 font-mono text-xs tracking-widest text-muted uppercase">{eyebrow}</p>
      <h2 id={`${id}-title`} className="text-title font-semibold tracking-tight">
        {title}
      </h2>
      {intro && <p className="mt-4 text-lede text-muted">{intro}</p>}
    </FadeIn>
    {children}
  </section>
);
