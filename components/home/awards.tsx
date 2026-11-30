import { TrackedLink } from "@/components/analytics/tracked-link";
import { FadeIn } from "@/components/motion/fade-in";
import { Section } from "@/components/ui/section";
import { awards } from "@/lib/site";

export const Awards = () => (
  <Section id="awards" eyebrow="Recognition" title="Awards & certifications">
    <FadeIn>
      <ul className="divide-y divide-line border-y border-line">
        {awards.map((award) => (
          <li key={award.event} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr_auto] sm:items-center sm:gap-6">
            <span className="font-mono text-sm text-muted tabular-nums">
              {award.year} · {award.place}
            </span>
            <span className="font-medium">{award.event}</span>
            <TrackedLink
              href={award.certificate}
              event="certificate"
              label={award.event}
              className="inline-flex min-h-11 items-center text-sm text-accent underline-offset-4 hover:underline"
            >
              Certificate (PDF)<span className="sr-only">: {award.event}</span>
            </TrackedLink>
          </li>
        ))}
      </ul>
    </FadeIn>
  </Section>
);
