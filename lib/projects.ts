// Project metadata is typed here instead of MDX frontmatter, so a missing field fails the build.
// The case study body lives in content/projects/<slug>.mdx.

export type ProjectSlug = "croqet" | "heace" | "coughie" | "relic";

type Accent = "sage" | "heat" | "breath" | "film";

type Device = "iphone" | "watch-iphone";

/** Where the case study links out to. url null = not known yet; a "coming soon" placeholder is shown. */
export type ProjectLink = { kind: "github" | "app-store"; url: string | null };

export type Project = {
  slug: ProjectSlug;
  title: string;
  summary: string;
  /** Card copy: problem first, then outcome, then stack. */
  problem: string;
  outcome: string;
  roles: readonly string[];
  angle: string;
  platforms: readonly string[];
  stack: readonly string[];
  /** null = not yet confirmed; the field is left out of the TL;DR. */
  team: string | null;
  duration: string | null;
  link: ProjectLink;
  /** 16:9 cover in /public/images/projects/<slug>/. null renders the generated placeholder art. */
  cover: string | null;
  /** Real app screenshot shown inside the placeholder phone frame. */
  screen: string | null;
  /** Real watch screenshot for the watch frame (device "watch-iphone" only). */
  watchScreen: string | null;
  accent: Accent;
  device: Device;
};

export const projects: readonly Project[] = [
  {
    slug: "croqet",
    title: "Croqet",
    summary:
      "An iOS app that helps crochet beginners learn with confidence by validating stitch counts and guiding them to the next stitch.",
    problem: "Crochet beginners lose count of stitches and don't know which hole comes next.",
    outcome: "A research-led prototype that checks stitch counts and points to the next hole.",
    roles: ["Project Manager", "Product Owner", "iOS Developer"],
    angle: "Product",
    platforms: ["iOS"],
    stack: ["SwiftUI", "SwiftData", "AVFoundation", "Roboflow"],
    team: "6 people",
    duration: "1 month",
    // TODO(brian): the repo is named "Croquette"; consider renaming it to match the product.
    link: { kind: "github", url: "https://github.com/Bryy248/Croquette" },
    cover: null,
    screen: "/images/projects/croqet/stitch-counter.png",
    watchScreen: null,
    accent: "sage",
    device: "iphone",
  },
  {
    slug: "heace",
    title: "Heace",
    summary:
      "A watchOS + iOS app that gives runners and event organizers early heatstroke warnings during marathons.",
    problem: "A marathon runner's condition can turn critical in minutes, before anyone notices.",
    outcome: "Two connected apps: live risk on the wrist from watch and route sensors, help requests for organizers.",
    roles: ["Tech Lead"],
    angle: "Tech lead",
    platforms: ["watchOS", "iOS"],
    stack: ["SwiftUI", "WatchKit", "HealthKit", "MapKit", "Supabase", "ThingSpeak"],
    team: "6 people",
    duration: "1.5 months",
    link: { kind: "github", url: "https://github.com/Bryy248/HeatStroke" },
    cover: null,
    screen: "/images/projects/heace/organizer-map.png",
    watchScreen: "/images/projects/heace/watch-high.png",
    accent: "heat",
    device: "watch-iphone",
  },
  {
    slug: "coughie",
    title: "Coughie",
    summary:
      "An iOS app that monitors respiratory health while you sleep by detecting and classifying coughs.",
    problem: "Nobody can track their own coughs while asleep, yet that pattern matters to doctors.",
    outcome: "An on-device pipeline that filters out noise, detects coughs, and classifies them as dry or wet.",
    roles: ["ML Engineer", "iOS Developer"],
    angle: "ML + iOS",
    platforms: ["iOS"],
    stack: ["SwiftUI", "AVFoundation", "SoundAnalysis", "Core ML", "ActivityKit", "HealthKit"],
    team: "5 people",
    duration: "1 month",
    link: { kind: "github", url: "https://github.com/ziga-ispa/coughy" },
    cover: null,
    screen: "/images/projects/coughie/active.png",
    watchScreen: null,
    accent: "breath",
    device: "iphone",
  },
  {
    slug: "relic",
    title: "rèlic",
    summary:
      "An iOS app that turns hangouts with friends into a shared scrapbook. Friends join one disposable-style camera roll through a roll code or invite link; photos stay hidden until the roll is used up, then the group decorates the scrapbook together.",
    problem: "Friendships drift apart without conflict, and hangout photos stay forgotten in someone's gallery.",
    outcome: "A shared camera roll for hangouts that becomes a scrapbook the whole group decorates.",
    roles: ["Product Research", "iOS Developer"],
    angle: "Product research + iOS craft",
    platforms: ["iOS"],
    stack: ["SwiftUI", "AVFoundation", "PencilKit", "CloudKit"],
    team: "5 people",
    duration: "2.5 months",
    link: { kind: "app-store", url: "https://apps.apple.com/id/app/r%C3%A8lic/id6835803670" },
    cover: null,
    screen: "/images/projects/relic/home.jpg",
    watchScreen: null,
    accent: "film",
    device: "iphone",
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);

export const getNextProject = (slug: ProjectSlug) => {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
};

export const isProjectSlug = (value: string): value is ProjectSlug =>
  projects.some((project) => project.slug === value);
