import Link from "next/link";
import { Stagger, StaggerItem } from "@/components/motion/fade-in";
import { Section } from "@/components/ui/section";
import { cn } from "@/lib/cn";
import { capabilityLanes } from "@/lib/site";

export const WhatIDo = () => (
  <Section
    id="what-i-do"
    eyebrow="What I do"
    title="Two jobs, one person."
    intro="Hiring for product or for iOS? Each line links to the part of a case study that shows it."
  >
    <Stagger className="grid gap-4 md:grid-cols-2">
      {capabilityLanes.map((lane) => (
        <StaggerItem
          key={lane.title}
          className={cn(
            "rounded-2xl border p-6 sm:p-8",
            lane.kind === "product" ? "border-accent/30 bg-accent-soft" : "border-line bg-surface",
          )}
        >
          <h3 className="mb-6 flex items-center justify-between text-xl font-semibold">
            {lane.title}
            <span className="font-mono text-xs font-normal tracking-wider text-muted uppercase">{lane.kind}</span>
          </h3>
          <ul className="divide-y divide-line">
            {lane.items.map((item) => (
              <li key={item.title} className="py-4 first:pt-0 last:pb-0">
                <p className="font-medium">{item.title}</p>
                <p className="mt-1 text-muted">{item.body}</p>
                <ul aria-label={`Proof for ${item.title}`} className="mt-3 flex flex-wrap gap-2">
                  {item.proof.map((proof) => (
                    <li key={proof.href}>
                      <Link
                        href={proof.href}
                        className="inline-flex min-h-9 items-center gap-1 rounded-full bg-paper px-3 text-sm transition-colors hover:text-accent"
                      >
                        {proof.label}
                        <span aria-hidden="true">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </StaggerItem>
      ))}
    </Stagger>
  </Section>
);
