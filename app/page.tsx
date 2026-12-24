import { Awards } from "@/components/home/awards";
import { Contact } from "@/components/home/contact";
import { Hero } from "@/components/home/hero";
import { Process } from "@/components/home/process";
import { Projects } from "@/components/home/projects";
import { Skills } from "@/components/home/skills";
import { Testimonials } from "@/components/home/testimonials";
import { WhatIDo } from "@/components/home/what-i-do";
import { SITE_URL, site } from "@/lib/site";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: SITE_URL,
  email: `mailto:${site.email}`,
  jobTitle: "iOS Engineer",
  description: site.description,
  alumniOf: { "@type": "CollegeOrUniversity", name: "BINUS University" },
  sameAs: [site.links.linkedin, site.links.github],
  knowsAbout: ["iOS development", "SwiftUI", "Product management", "User research", "Machine learning"],
};

export default function HomePage() {
  return (
    <div className="mx-auto max-w-300 px-4 sm:px-6">
      <script
        type="application/ld+json"
        // Escape "<" so the JSON can't close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <WhatIDo />
      <Process />
      <Projects />
      <Testimonials />
      <Skills />
      <Awards />
      <Contact />
    </div>
  );
}
