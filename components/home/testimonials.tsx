import Image from "next/image";
import { TrackedLink } from "@/components/analytics/tracked-link";
import { Stagger, StaggerItem } from "@/components/motion/fade-in";
import { Section } from "@/components/ui/section";
import { realTestimonials, testimonials, type Testimonial } from "@/lib/site";

const showPlaceholders = process.env.NODE_ENV !== "production";

export const Testimonials = () => {
  const items = showPlaceholders ? testimonials : realTestimonials;
  if (items.length === 0) return null;

  return (
    <Section id="kind-words" eyebrow="Kind words" title="From the people I've worked with.">
      <Stagger as="ul" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map((testimonial, index) => (
          <StaggerItem as="li" key={testimonial.name ?? `placeholder-${index}`}>
            {testimonial.quote && testimonial.name ? (
              <QuoteCard testimonial={{ ...testimonial, quote: testimonial.quote, name: testimonial.name }} />
            ) : (
              <PlaceholderCard testimonial={testimonial} />
            )}
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
};

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

type RealTestimonial = Testimonial & { quote: string; name: string };

const QuoteCard = ({ testimonial }: { testimonial: RealTestimonial }) => (
  <figure className="flex h-full flex-col gap-6 rounded-2xl border border-line bg-surface p-6">
    {!testimonial.approved && (
      <span className="font-mono text-xs tracking-wider text-muted uppercase">Draft · waiting for approval</span>
    )}
    <blockquote className="text-lede">
      <p>“{testimonial.quote}”</p>
    </blockquote>
    <figcaption className="mt-auto flex items-center gap-3">
      {testimonial.avatar ? (
        <Image src={testimonial.avatar} alt="" width={44} height={44} className="size-11 rounded-full object-cover" />
      ) : (
        <span aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-accent-soft text-sm font-semibold text-accent">
          {initials(testimonial.name)}
        </span>
      )}
      <span className="flex flex-col text-sm">
        {testimonial.link ? (
          <TrackedLink
            href={testimonial.link}
            event="linkedin"
            label={testimonial.name}
            className="font-medium underline-offset-4 hover:underline"
          >
            {testimonial.name}
            <span className="sr-only"> on LinkedIn (opens in a new tab)</span>
          </TrackedLink>
        ) : (
          <span className="font-medium">{testimonial.name}</span>
        )}
        <span className="text-muted">
          {testimonial.relationship}
          {testimonial.role && ` · ${testimonial.role}`}
        </span>
      </span>
    </figcaption>
  </figure>
);

/** Dev-only stand-in: shows who to ask, never a made-up quote. */
const PlaceholderCard = ({ testimonial }: { testimonial: Testimonial }) => (
  <div className="flex h-full flex-col gap-5 rounded-2xl border border-dashed border-line p-6">
    <span className="font-mono text-xs tracking-wider text-muted uppercase">
      To do · {testimonial.relationship} quote
    </span>
    <div aria-hidden="true" className="flex flex-col gap-2">
      <div className="h-3 w-full rounded-full bg-ink/8" />
      <div className="h-3 w-11/12 rounded-full bg-ink/8" />
      <div className="h-3 w-3/5 rounded-full bg-ink/8" />
    </div>
    <p className="mt-auto text-sm text-muted">{testimonial.hint}</p>
  </div>
);
