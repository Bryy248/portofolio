import { FadeIn } from "@/components/motion/fade-in";
import { ButtonLink } from "@/components/ui/button-link";
import { site } from "@/lib/site";
import { SocialLinks } from "./social-links";

export const Contact = () => (
  <section id="contact" aria-labelledby="contact-title" className="py-20 sm:py-28">
    <FadeIn className="rounded-3xl bg-ink px-6 py-14 text-center text-paper sm:px-12 sm:py-20">
      <p className="mb-3 font-mono text-xs tracking-widest uppercase opacity-70">Contact</p>
      <h2 id="contact-title" className="mx-auto max-w-2xl text-title font-semibold tracking-tight">
        Let&apos;s build something <em className="font-serif font-normal">useful</em>.
      </h2>
      <p className="mx-auto mt-4 max-w-md opacity-75">
        Open to iOS engineering and product internships or roles. The fastest way to reach me is email.
      </p>
      <div className="mt-8 flex flex-col items-center gap-4">
        <ButtonLink href={`mailto:${site.email}`} event="email" className="bg-paper text-ink hover:bg-paper/85">
          {site.email}
        </ButtonLink>
        <SocialLinks className="justify-center [&_a]:text-paper/75 [&_a:hover]:text-paper" />
      </div>
    </FadeIn>
  </section>
);
