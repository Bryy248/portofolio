import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type TagProps = { children: ReactNode; tone?: "neutral" | "accent" };

export const Tag = ({ children, tone = "neutral" }: TagProps) => (
  <span
    className={cn(
      "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium",
      tone === "neutral" && "bg-ink/6 text-ink",
      tone === "accent" && "bg-accent-soft text-accent",
    )}
  >
    {children}
  </span>
);
