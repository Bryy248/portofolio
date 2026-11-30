import { Stagger, StaggerItem } from "@/components/motion/fade-in";
import { Section } from "@/components/ui/section";
import { cn } from "@/lib/cn";
import { skillGroups } from "@/lib/site";

export const Skills = () => (
  <Section id="skills" eyebrow="Skills" title="Product and engineering, side by side.">
    <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {skillGroups.map((group) => (
        <StaggerItem
          key={group.title}
          className={cn(
            "rounded-2xl border p-6",
            group.kind === "product" ? "border-accent/30 bg-accent-soft" : "border-line bg-surface",
          )}
        >
          <h3 className="mb-4 flex items-center justify-between font-semibold">
            {group.title}
            <span className="font-mono text-xs font-normal tracking-wider text-muted uppercase">{group.kind}</span>
          </h3>
          <ul className="flex flex-wrap gap-2">
            {group.items.map((item) => (
              <li key={item} className="rounded-full bg-paper px-3 py-1 text-sm">
                {item}
              </li>
            ))}
          </ul>
        </StaggerItem>
      ))}
    </Stagger>
  </Section>
);
