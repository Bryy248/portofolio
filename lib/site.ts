export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://brianchang.site";

export const site = {
  name: "Brian Chang",
  headline: "iOS engineer with a product mindset, from user research to App Store.",
  description:
    "Brian Chang is an iOS engineer who thinks like a product person. He runs user research, owns the product, and ships apps for iOS, iPadOS, watchOS, and macOS.",
  bio: "Final-year Computer Science student at BINUS University. I lead small teams from user research to shipped iOS, iPadOS, watchOS, and macOS apps, switching between Product Owner, Tech Lead, and ML Engineer as the product needs.",
  email: "brianchang2011@gmail.com",
  cv: "/docs/brian-chang-cv.pdf",
  links: {
    linkedin: "https://www.linkedin.com/in/brian-chang-bryy248/",
    github: "https://github.com/Bryy248",
  },
} as const;

// Each item must be checkable elsewhere on the site or in the CV.
export const proofPoints = [
  "1 app live on the App Store",
  "4 Apple platforms",
  "35 users in research and testing",
  "Product Owner, Tech Lead, ML Engineer",
] as const;

export const homeSections = [
  { id: "intro", label: "Intro" },
  { id: "process", label: "How I work" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "awards", label: "Awards" },
  { id: "contact", label: "Contact" },
] as const;

export type HomeSectionId = (typeof homeSections)[number]["id"];

type SkillGroup = { title: string; kind: "product" | "engineering"; items: readonly string[] };

export const skillGroups: readonly SkillGroup[] = [
  {
    title: "Product",
    kind: "product",
    items: ["User research", "Personas", "Concept & usability testing", "Prioritisation", "Roadmapping"],
  },
  { title: "Mobile", kind: "engineering", items: ["Swift", "SwiftUI", "iOS", "watchOS", "macOS", "HealthKit"] },
  {
    title: "ML & Data",
    kind: "engineering",
    items: ["Python", "scikit-learn", "OpenCV", "NumPy", "Machine Learning"],
  },
  { title: "Web", kind: "engineering", items: ["React", "TypeScript", "JavaScript", "HTML/CSS"] },
  { title: "Databases", kind: "engineering", items: ["PostgreSQL", "Supabase", "MySQL"] },
  { title: "Tools", kind: "engineering", items: ["Git/GitHub", "Xcode", "Figma"] },
];

type Award = { place: string; event: string; year: number; certificate: string };

export const awards: readonly Award[] = [
  {
    place: "3rd Place",
    event: "Equity Research, Gemilang KSPM Fair",
    year: 2025,
    certificate: "/docs/cert-gemilang-kspm-equity-research.pdf",
  },
  {
    place: "3rd Place",
    event: "Stockprime Trading Competition",
    year: 2025,
    certificate: "/docs/cert-stockprime-trading.pdf",
  },
  { place: "Finalist", event: "BRIN AIdeaNation", year: 2025, certificate: "/docs/cert-brin-aideanation.pdf" },
];

type Proof = { label: string; href: string };

type Capability = { title: string; body: string; proof: readonly Proof[] };

type CapabilityLane = { title: string; kind: "product" | "engineering"; items: readonly Capability[] };

/** "What I do": each claim links to the case study section that backs it. */
export const capabilityLanes: readonly CapabilityLane[] = [
  {
    title: "Product",
    kind: "product",
    items: [
      {
        title: "User research",
        body: "Interviews, field observation, and personas before any screen gets drawn.",
        proof: [
          { label: "rèlic", href: "/projects/relic#research" },
          { label: "Croqet", href: "/projects/croqet#research" },
        ],
      },
      {
        title: "Concept testing",
        body: "Testing ideas early, and dropping the ones that fail.",
        proof: [
          { label: "rèlic", href: "/projects/relic#decisions-and-trade-offs" },
          { label: "Croqet", href: "/projects/croqet#decisions-and-trade-offs" },
        ],
      },
      {
        title: "PRDs and metrics",
        body: "A core hypothesis, a target for each objective, and acceptance criteria the team can test.",
        proof: [{ label: "Croqet", href: "/projects/croqet#results" }],
      },
      {
        title: "Leading the team",
        body: "Splitting the work, keeping it moving, and calling a pivot early.",
        proof: [
          { label: "Heace", href: "/projects/heace#results" },
          { label: "Croqet", href: "/projects/croqet#reflection" },
        ],
      },
    ],
  },
  {
    title: "iOS",
    kind: "engineering",
    items: [
      {
        title: "SwiftUI apps",
        body: "iPhone, iPad, and Apple Watch, with one app live on the App Store.",
        proof: [
          { label: "rèlic", href: "/projects/relic#solution" },
          { label: "Heace", href: "/projects/heace#solution" },
        ],
      },
      {
        title: "Realtime sync",
        body: "Live scrapbook editing over Supabase Realtime, with CloudKit snapshots for catch-up.",
        proof: [{ label: "rèlic", href: "/projects/relic#architecture" }],
      },
      {
        title: "On-device ML",
        body: "An adaptive noise gate and the pipeline spec around a Core ML cough model.",
        proof: [{ label: "Coughie", href: "/projects/coughie#architecture" }],
      },
      {
        title: "Apple frameworks",
        body: "HealthKit, Live Activities, PencilKit, and AVFoundation.",
        proof: [
          { label: "Coughie", href: "/projects/coughie#solution" },
          { label: "rèlic", href: "/projects/relic#solution" },
        ],
      },
    ],
  },
];

type ProcessStep = { step: string; title: string; body: string; example: string };

export const processSteps: readonly ProcessStep[] = [
  {
    step: "1",
    title: "Discover",
    body: "Talk to the people who have the problem before deciding what to build.",
    example: "Heace: from news of runners collapsing at JAKIM 2026 to an interview with a race organizer.",
  },
  {
    step: "2",
    title: "Define",
    body: "Narrow the problem until one thing is worth solving first.",
    example: 'rèlic: from "it depends on the person" to one pattern. Friendships fade when nothing tangible holds them.',
  },
  {
    step: "3",
    title: "Build",
    body: "Pick an architecture the team can ship and the product can grow on.",
    example: "rèlic: page ids in every live edit, so a friend's sticker lands on the same page on every phone.",
  },
  {
    step: "4",
    title: "Validate",
    body: "Put it in front of users again and let the feedback change the plan.",
    example: "Croqet: concept testing killed the tripod idea; the photo-based redesign held up.",
  },
];

type Relationship = "Mentor" | "Supervisor" | "Teammate" | "Lecturer";

export type Testimonial = {
  relationship: Relationship;
  /** null = placeholder. Placeholders render in dev only. */
  quote: string | null;
  name: string | null;
  role: string | null;
  /** Optional 1:1 photo in /public/images/people/. Initials are shown without one. */
  avatar: string | null;
  /** Optional LinkedIn URL so readers can verify the person. */
  link: string | null;
  /** false = a draft written for the person to edit or approve. Only approved quotes ship to production. */
  approved: boolean;
  /** Dev-only hint: who to ask and what to ask them about. */
  hint: string;
};

// TODO(brian): send each draft to the person, replace it with the words they approve, then set approved: true.
export const testimonials: readonly Testimonial[] = [
  {
    relationship: "Mentor",
    quote:
      "Brian a person who light up a discussion with ideas and curiosity in mind. One of the Developer behind Relic, a social scrapbooking app. He also actively engage with user and held a fun event to introduce Relic and showing how memory can be collaboratively crafted together.",
    name: "Haryanto Salim",
    role: "rèlic",
    avatar: null,
    link: null,
    approved: true,
    hint: "Mentor during rèlic development.",
  },
  {
    relationship: "Teammate",
    quote:
      "With Brian as our lead, I always knew what I was responsible for and why it mattered. He split the work clearly, unblocked us fast, and still made time to help when something got hard. We shipped everything we planned.",
    name: "Haikal Izzanour",
    role: null,
    avatar: null,
    link: null,
    approved: false,
    hint: "A teammate: what it was like to be led by you as PO or Tech Lead.",
  },
  {
    relationship: "Supervisor",
    quote:
      "Brian is someone you can hand responsibility to and stop worrying. Whether he's mentoring first-year students or leading a project team, he follows through, asks for feedback, and acts on it. I've watched him grow from a dependable member into a leader others rely on.",
    name: "Octavianus Gandjaja",
    role: "Personal Mentor",
    avatar: null,
    link: null,
    approved: false,
    hint: "A supervisor or personal mentor: your reliability, leadership, and growth.",
  },
];

export const realTestimonials = testimonials.filter(
  (testimonial): testimonial is Testimonial & { quote: string; name: string } =>
    testimonial.approved && testimonial.quote !== null && testimonial.name !== null,
);
