import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";
import { TrackedLink } from "@/components/analytics/tracked-link";

const buttonLink = tv({
  base: "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-[background-color,color,scale] duration-150 active:scale-96",
  variants: {
    intent: {
      primary: "bg-ink text-paper hover:bg-ink/85",
      secondary: "border border-line bg-surface text-ink hover:border-ink/30",
      ghost: "text-muted hover:text-ink",
    },
  },
  defaultVariants: { intent: "primary" },
});

type ButtonLinkProps = ComponentProps<typeof TrackedLink> & VariantProps<typeof buttonLink>;

export const ButtonLink = ({ intent, className, ...props }: ButtonLinkProps) => (
  <TrackedLink className={buttonLink({ intent, className })} {...props} />
);
