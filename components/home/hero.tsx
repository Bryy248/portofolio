import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { proofPoints, site } from "@/lib/site";
import { SocialLinks } from "./social-links";

const order = (i: number) => ({ "--i": i }) as CSSProperties;

export const Hero = () => (
  <section id="intro" aria-labelledby="intro-title" className="pt-12 pb-20 sm:pt-20 lg:pt-28">
    <div className="hero-reveal max-w-3xl">
      <p style={order(0)} className="mb-5 font-mono text-xs tracking-widest text-muted uppercase">
        Computer Science, BINUS University
      </p>
      <h1 id="intro-title" style={order(1)} className="text-display font-semibold tracking-tight">
        iOS engineer with a{" "}
        <em className="font-serif font-normal tracking-normal text-accent">product mindset</em>, from user
        research to App Store.
      </h1>
      <p style={order(2)} className="mt-6 max-w-xl text-lede text-muted">
        {site.bio}
      </p>
      <div style={order(3)} className="mt-8 flex flex-wrap items-center gap-3">
        <ButtonLink href={site.cv} event="download_cv" download>
          Download CV
        </ButtonLink>
        <ButtonLink href="/#projects" event="open_case_study" label="hero" intent="secondary">
          Read the case studies
        </ButtonLink>
      </div>
      <ul
        style={order(4)}
        aria-label="At a glance"
        className="mt-8 flex flex-wrap gap-x-3 gap-y-2 font-mono text-xs tracking-wide text-muted"
      >
        {/* The dot trails each item, so a wrapped line never starts with one. */}
        {proofPoints.map((point) => (
          <li key={point} className="after:ml-3 after:content-['·'] last:after:content-none">
            {point}
          </li>
        ))}
      </ul>
      <SocialLinks style={order(5)} className="mt-6 -ml-3" />
    </div>
  </section>
);
