# Brian Chang · Portfolio

Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + Motion. Case studies are MDX. Every page is prerendered at build time.

```bash
npm install
npm run dev      # http://localhost:3000, shows the dashed "To do" notes
npm run build    # production build; the "To do" notes are hidden
```

## Where things live

| What | Where |
| --- | --- |
| Name, bio, links, skills, awards, "How I work" | `lib/site.ts` |
| Project metadata (roles, team, duration, GitHub, cover) | `lib/projects.ts` |
| Case study text | `content/projects/<slug>.mdx` |
| Colors, fluid type, dark mode | `app/globals.css` (tokens on `:root`) |
| CV and certificates | `public/docs/` |
| Project images | `public/images/projects/<slug>/` (create it) |

Case study headings (`## Problem`, etc.) must match `caseStudySections` in `components/case-study/case-study.tsx` so the table of contents links work.

MDX components: `<TLDR>`, `<Decision title context options choice>`, `<Figure src alt caption>`, `<ImageGallery label shots>`, `<Todo>`.

## Still to do (content)

Run `npm run dev` and every gap shows as a dashed "To do" box. Summary:

- **Heace GitHub repo**: the Framer site linked Croqet's repo. Set `link.url` in `lib/projects.ts`.
- **rèlic App Store URL**: rèlic links to the App Store instead of GitHub. Set `link.url` in `lib/projects.ts` once it's live; until then a "coming soon" placeholder shows.
- **Team size and duration** for each project (`team`, `duration` in `lib/projects.ts`; Heace team is set to 2 people).
- **Decision reasoning**: the "Why" boxes in Heace and Coughie are labelled *Placeholder reasoning*. Croqet's needs checking. Rewrite them in your own words.
- **Research details, results and numbers** (testing participants, Coughie model accuracy, Heace test results) and the **Reflection** paragraphs.
- **Images**: covers (16:9, set `cover` in `lib/projects.ts`), 3–5 screenshots per project (`src` in `<ImageGallery>`), and one process artifact per project (`<Figure src>`). Until then the site shows generated placeholder art.
- Croqet's repo is named `Croquette`. Consider renaming it.

## Launch checklist

1. Push to GitHub and import the repo in Vercel (no config needed).
2. Set `NEXT_PUBLIC_SITE_URL` to the final domain. It drives the sitemap, robots, canonical URLs and OG images.
3. Turn on **Web Analytics** and **Speed Insights** in the Vercel project. Tracked events: `download_cv`, `email`, `linkedin`, `github`, `app_store`, `open_case_study`, `certificate`.
4. Connect the custom domain, then update the links on LinkedIn and in the CV.
5. Test on a real iPhone (Safari) and an Android phone.
