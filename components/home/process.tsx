import { Stagger, StaggerItem } from "@/components/motion/fade-in";
import { Section } from "@/components/ui/section";
import { processSteps } from "@/lib/site";

export const Process = () => (
  <Section
    id="process"
    eyebrow="How I work"
    title="Problem first, then code."
    intro="Every project runs the same loop. The examples are real decisions from the case studies below."
  >
    <Stagger as="ol" className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
      {processSteps.map((item) => (
        <StaggerItem as="li" key={item.title} className="flex flex-col gap-3 bg-surface p-6">
          <span className="font-mono text-xs text-muted">{item.step}</span>
          <h3 className="text-lg font-semibold">{item.title}</h3>
          <p className="text-muted">{item.body}</p>
          <p className="mt-auto border-t border-line pt-3 text-sm">{item.example}</p>
        </StaggerItem>
      ))}
    </Stagger>
  </Section>
);
