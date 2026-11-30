import type { CSSProperties } from "react";
import { TrackedLink } from "@/components/analytics/tracked-link";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";

const links = [
  { label: "LinkedIn", href: site.links.linkedin, event: "linkedin" },
  { label: "GitHub", href: site.links.github, event: "github" },
  { label: "Email", href: `mailto:${site.email}`, event: "email" },
] as const;

type SocialLinksProps = { className?: string; style?: CSSProperties };

export const SocialLinks = ({ className, style }: SocialLinksProps) => (
  <ul className={cn("flex flex-wrap items-center", className)} style={style}>
    {links.map((link) => (
      <li key={link.label}>
        <TrackedLink
          href={link.href}
          event={link.event}
          className="inline-flex min-h-11 items-center gap-1 px-3 text-sm text-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
        >
          {link.label}
          {link.event !== "email" && (
            <>
              <span aria-hidden="true">↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </>
          )}
        </TrackedLink>
      </li>
    ))}
  </ul>
);
