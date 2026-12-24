// Project metadata is typed here instead of MDX frontmatter, so a missing field fails the build.
// The case study body lives in content/projects/<slug>.mdx.

export type ProjectSlug = "croqet" | "heace" | "coughie" | "relic";

type Accent = "sage" | "heat" | "breath" | "film";

type Device = "iphone" | "watch-iphone";

/** Where the case study links out to. url null = not known yet; a "coming soon" placeholder is shown. */
export type ProjectLink = { kind: "github" | "app-store"; url: string | null };

/** Release state shown as a badge. null = not confirmed yet; nothing ships to production. */
export type ProjectStatus = "app-store" | "testflight" | "prototype" | "completed";

/** One line per lens on the card: the key product call and the key engineering result. */
type Highlights = { product: string | null; engineering: string | null };

export type Project = {
  slug: ProjectSlug;
  title: string;
  summary: string;
  /** Card copy: the problem, then one product and one engineering highlight. */
  problem: string;
  highlights: Highlights;
  roles: readonly string[];
  angle: string;
  platforms: readonly string[];
  stack: readonly string[];
  /** null = not yet confirmed; the field is left out of the TL;DR. */
  team: string | null;
  duration: string | null;
  /** What Brian did himself, shown under the TL;DR. Written as "I", never "we". */
  owned: readonly string[];
  status: ProjectStatus | null;
  link: ProjectLink;
  /** 30 to 60 second demo, shown as a link on the card. null until recorded. */
  demoVideo: string | null;
  /** 16:9 cover in /public/images/projects/<slug>/. null renders the generated placeholder art. */
  cover: string | null;
  /** Real app screenshot shown inside the placeholder phone frame. */
  screen: string | null;
  /** Real watch screenshot for the watch frame (device "watch-iphone" only). */
  watchScreen: string | null;
  accent: Accent;
  device: Device;
};

// Order matters: rèlic leads because it is the one app live on the App Store.
export const projects: readonly Project[] = [
  {
    slug: "relic",
    title: "rèlic",
    summary:
      "An iOS app that turns hangouts with friends into a shared scrapbook. Friends join one disposable-style camera roll through a roll code or invite link; photos stay hidden until the roll is used up, then the group decorates the scrapbook together.",
    problem: "Friendships drift apart without conflict, and hangout photos stay forgotten in someone's gallery.",
    highlights: {
      product: "Dropped the first concept after testing it with 12 people. The redesign held up with 6 more.",
      engineering: "Live scrapbook editing over Supabase Realtime, with encrypted CloudKit snapshots so nobody misses an edit.",
    },
    roles: ["Product Research", "iOS Developer"],
    angle: "Product research + iOS craft",
    platforms: ["iOS", "iPadOS"],
    stack: ["SwiftUI", "AVFoundation", "PencilKit", "CloudKit", "Supabase"],
    team: "5 people",
    duration: "2.5 months",
    owned: [
      "Product research with the team: 6 in-depth interviews, then concept tests with 12 and 6 people.",
      "Live scrapbook sync: page identity across phones, the connection lock, and catch-up after missed edits.",
      "Scrapbook tools on PencilKit, including the freehand scissors and its cut geometry.",
      "The disposable camera, with the team: hidden shots and a shared shot counter.",
      "Accessibility: iOS text styles for Larger Text, Reduce Motion, and Voice Control.",
    ],
    status: "app-store",
    link: { kind: "app-store", url: "https://apps.apple.com/id/app/r%C3%A8lic/id6835803670" },
    demoVideo: "/videos/relic-demo.mp4",
    cover: null,
    screen: "/images/projects/relic/home.jpg",
    watchScreen: null,
    accent: "film",
    device: "iphone",
  },
  {
    slug: "heace",
    title: "Heace",
    summary:
      "A watchOS and iOS app that warns runners and race organizers about heatstroke risk during a marathon.",
    problem: "A marathon runner's condition can turn critical in minutes, before anyone notices.",
    highlights: {
      product: "Used the Apple Watch and the route's existing sensors instead of new hardware for every runner.",
      engineering: "An on-watch risk score from heart rate, estimated core temperature, and heat index.",
    },
    roles: ["Tech Lead"],
    angle: "Tech lead",
    platforms: ["watchOS", "iOS"],
    stack: ["SwiftUI", "WatchKit", "HealthKit", "MapKit", "Supabase", "ThingSpeak"],
    team: "6 people, I led the 3 engineers",
    duration: "1.5 months",
    owned: [
      "Technical planning: split the watchOS and iOS work across 3 engineers and kept the two apps in sync.",
      "The team's workflow and task coordination, through to delivering every planned task.",
      "The event organizer interview that shaped the organizer side of the product.",
    ],
    status: "prototype",
    link: { kind: "github", url: "https://github.com/Bryy248/HeatStroke" },
    demoVideo: "https://youtu.be/kfqgGaGGYg8",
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
      "An iOS app that listens while you sleep, picks out coughs, and labels each one dry or wet.",
    problem: "Nobody can track their own coughs while asleep, yet that pattern matters to doctors.",
    highlights: {
      product: "Turns a night of coughs into a summary and a PDF report the patient brings to the doctor.",
      engineering: "A fully on-device pipeline: adaptive noise gate, cough detection, then dry or wet.",
    },
    roles: ["ML Engineer", "iOS Developer"],
    angle: "ML + iOS",
    platforms: ["iOS"],
    stack: ["SwiftUI", "AVFoundation", "SoundAnalysis", "Core ML", "ActivityKit", "HealthKit"],
    team: "5 people",
    duration: "1 month",
    owned: [
      "The adaptive noise gate, which follows the room's noise floor, and the spec for the on-device pipeline.",
      "The notebook model track: YAMNet and MFCC features into an MLP, 76.4% test accuracy on 602 clips.",
      "Sharing what that track learned with the shipping model's team: dataset optimization and parameter choices.",
      "Live Activities and the Dynamic Island for overnight monitoring.",
      "Apple Health sync and the PDF report for the doctor.",
    ],
    status: "prototype",
    link: { kind: "github", url: "https://github.com/ziga-ispa/coughy" },
    demoVideo: null,
    cover: null,
    screen: "/images/projects/coughie/active.png",
    watchScreen: null,
    accent: "breath",
    device: "iphone",
  },
  {
    slug: "croqet",
    title: "Croqet",
    summary:
      "An iOS app for crochet beginners that checks the stitch count from a photo and shows where the next stitch goes.",
    problem: "Crochet beginners can't tell if their piece is right, and lose the next hole once rows stack up.",
    highlights: {
      product: "Killed the tripod concept after testing, but kept its job: a photo check that tells beginners if the row is right.",
      engineering: "Photos go to a Roboflow detection model; projects and rows live on-device in SwiftData.",
    },
    roles: ["Project Manager", "Product Owner", "iOS Developer"],
    angle: "Product",
    platforms: ["iOS"],
    stack: ["SwiftUI", "SwiftData", "AVFoundation", "Roboflow"],
    team: "6 people",
    duration: "1 month",
    owned: [
      "12 user interviews, observation sessions, and the personas built from them.",
      "The concept tests that killed the tripod idea, and the pivot to photo-based counting.",
      "Coordinating the 6-person team from concept to a TestFlight build.",
      "Part of the SwiftUI front-end.",
    ],
    status: "testflight",
    // TODO(brian): the repo is named "Croquette"; consider renaming it to match the product.
    link: { kind: "github", url: "https://github.com/Bryy248/Croquette" },
    demoVideo: "/videos/croqet-demo.mp4",
    cover: null,
    screen: "/images/projects/croqet/stitch-counter.png",
    watchScreen: null,
    accent: "sage",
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
