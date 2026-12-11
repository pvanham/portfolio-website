/** Client-facing framing for case studies. Technical detail stays in projects.ts. */

export type WorkKind = "client" | "product" | "studio" | "earlier";

export interface WorkProfile {
  kind: WorkKind;
  cardTitle: string;
  summary: string;
  outcome: string;
  services: string[];
  challenge: string;
  approach: string[];
  result: string;
}

/** Homepage grid. Pulse Notifications and Early Bird are left out because the hero already shows them. */
export const featuredWorkSlugs = [
  "best-cnc-router",
  "buy-a-cnc-router",
  "tee-time-bot",
  "sous",
] as const;

export const workOrder = [
  "early-bird",
  "tee-time-bot",
  "buy-a-cnc-router",
  "industrial-cnc-router-leads",
  "pulse-notifications",
  "best-cnc-router",
  "sous",
  "portfolio-website",
  "z3-wellness",
  "hospital-system",
  "el-parque",
] as const;

export const workGroups: {
  kind: WorkKind;
  title: string;
  lede: string;
}[] = [
  {
    kind: "client",
    title: "Client work",
    lede: "Websites, search, automation, and private tools delivered for clients, including work that stays off the public web.",
  },
  {
    kind: "product",
    title: "Products",
    lede: "Pulse Notifications on the App Store, the Best CNC Router buyer's guide, and larger software still in development.",
  },
  {
    kind: "studio",
    title: "This site",
    lede: "The site you're on, built with the same design, SEO, and AI approach I bring to client projects.",
  },
  {
    kind: "earlier",
    title: "Earlier work",
    lede: "Academic and research projects involving user research, outside stakeholders, and team-based engineering.",
  },
];

export const workProfiles: Record<string, WorkProfile> = {
  "pulse-notifications": {
    kind: "product",
    cardTitle: "Pulse Notifications",
    summary:
      "An iPhone app that turns one HTTP request into a push notification. A script publishes to a topic, and the phone keeps that topic as a channel.",
    outcome: "Live on the App Store",
    services: ["mobile", "software"],
    challenge:
      "Getting a message onto your phone usually means a dashboard, a vendor SDK, or a push service that is awkward to run yourself. A backup, a deploy, or a small script just needs to say that something happened.",
    approach: [
      "Publish with one HTTP request to a topic, from curl or any script",
      "An iPhone app that turns each topic into a channel and keeps the messages in a searchable feed",
      "Filters, unread state, and quiet hours stored on the device",
      "A hosted service, or the same app pointed at a server you run",
      "Accounts, including Sign in with Apple, with notification permission only after you ask for it",
    ],
    result:
      "Pulse Notifications is on the App Store. Docs, privacy, and support live at pulsenotifications.app.",
  },
  "early-bird": {
    kind: "client",
    cardTitle: "Early Bird",
    summary:
      "An installable web app a golf group is using to run its days: who books, who is playing, and the foursome once it is set.",
    outcome: "Private app, in a live trial",
    services: ["mobile", "software"],
    challenge:
      "A golf group was lining up tee times, signups, and foursomes by hand. Members needed that on their phones, and the people running the group needed one place to manage the day.",
    approach: [
      "A phone app for what you need to book, which days you're playing, and your foursome",
      "Sign up for the day, and join a waitlist when the day is full",
      "An admin site for the schedule, the roster, and publishing pairings",
      "Email, and a home-screen alert, when a reminder or a change needs someone",
      "No public link while this version is only for that group",
    ],
    result:
      "The group is using Early Bird in a live trial. It stays private to them, with updates to follow from that use, and a more general version possible after.",
  },
  "best-cnc-router": {
    kind: "product",
    cardTitle: "Best CNC Router",
    summary:
      "A buyer's guide built to rank for people shopping for a professional CNC router. They start from the job, the material, or the budget, then read a guide, compare machine classes, or estimate payback.",
    outcome: "Search visibility for CNC router buyers",
    services: ["websites", "seo"],
    challenge:
      "People buying a professional CNC router search by the work they do, the material they cut, and what a machine costs. Winning those searches takes a complete answer, structured so a search engine or answer engine can cite it.",
    approach: [
      "Guides for cabinet making, sign making, furniture, guitar building, woodworking, and exhibits, plus material guides for wood, plastics, and aluminum",
      "Size, drive, and spindle comparisons that score machine classes on published criteria",
      "An ROI calculator that estimates how long a machine takes to pay for itself from a shop's hours, labor, and price",
      "A searchable FAQ library, with questions that restate a guide pointing at that guide",
      "Structured data, a sitemap of the finished guides, and indexing that stays on in production and off on previews",
    ],
    result:
      "Best CNC Router is live at bestcncrouter.com. It is written for people shopping for a professional machine, and each guide is built to be crawled and cited.",
  },
  "buy-a-cnc-router": {
    kind: "client",
    cardTitle: "Buy a CNC Router",
    summary:
      "A storefront for Industrial CNC so a buyer can order or request a quote on the Short Cut 203, with structured data aimed at Google Merchant Center.",
    outcome: "Storefront, checkout, and search markup",
    services: ["websites", "seo", "software"],
    challenge:
      "Industrial CNC wanted to sell its Short Cut 203 router directly online, give buyers who weren't ready to order a way to request a quote, and qualify the product for Google Shopping through Merchant Center, which has strict requirements for checkout, policies, and product data.",
    approach: [
      "A fast storefront that presents the machine with the manufacturer's existing specs, videos, and testimonials",
      "Two ways to buy: place an order directly, or request a quote",
      "Automatic email notifications for every order and quote, with replies going straight to the customer",
      "Product structured data, shipping and return policies, and a payment setup built to meet Merchant Center's requirements",
      "Links that route interest in the other Pro Series models back to the manufacturer's main site",
    ],
    result:
      "The storefront is live, giving buyers a way to order or request a quote online at any hour, with every inquiry landing in the sales team's inbox.",
  },
  "industrial-cnc-router-leads": {
    kind: "client",
    cardTitle: "CNC Router Promotions",
    summary:
      "A campaign landing page for Industrial CNC that turns ad traffic into a sales lead, with a validated form that emails the inbox the team already answers.",
    outcome: "A page built to capture the lead",
    services: ["websites", "seo"],
    challenge:
      "Industrial CNC was running a promotional ad campaign and needed a landing page that would turn paid traffic into qualified sales leads while matching the existing brand.",
    approach: [
      "A single focused page with tiered promotions, feature highlights, testimonials, and financing information",
      "A validated lead form that emails each inquiry directly to the sales inbox, ready for a one-click reply",
      "Spam filtering that discards bot submissions without getting in the way of real visitors",
      "Search and social metadata, security headers, and fast, brand-matched styling",
    ],
    result:
      "The page is live, and every campaign lead arrives in the inbox the sales team already works from.",
  },
  "tee-time-bot": {
    kind: "client",
    cardTitle: "TeeTimeBot",
    summary:
      "A finished booking assistant that reserves a client's preferred tee time when bookings open, then reports the outcome of every run.",
    outcome: "In use, private to the client",
    services: ["automations", "mobile", "software"],
    challenge:
      "The tee times he wanted opened at a fixed moment and were gone almost immediately. Getting one meant being online at that moment, every time.",
    approach: [
      "An assistant that reserves the earliest time in his preferred window when bookings open",
      "Each run timed to that opening",
      "Safety checks before anything is submitted, including a dry run and a confirmation that exactly one time is ready",
      "A phone app for the preferred window, course, and group size, and for turning the assistant on or off",
      "A notification after every run: booked, nothing available, or an error",
    ],
    result:
      "He sets his preferences once and gets a notification after each run. TeeTimeBot is finished and in regular use. It stays private to him, with no public link.",
  },
  sous: {
    kind: "product",
    cardTitle: "Sous",
    summary:
      "A kitchen scheduling platform that pairs an optimization engine with an AI assistant, so managers can build and adjust schedules in plain language.",
    outcome: "AI assistant and an optimization engine",
    services: ["ai", "software", "mobile"],
    challenge:
      "Building a weekly schedule for a busy kitchen means balancing staff availability, labor rules, station coverage, and fairness. Doing it by hand is slow and error-prone.",
    approach: [
      "An optimization engine that generates schedules respecting hour limits, coverage needs, back-to-back closing and opening shifts, and fairness",
      "An AI assistant managers can ask to check schedule health, propose swaps, or generate a new week in plain language",
      "A visual schedule builder and dashboard with live coverage and labor metrics",
      "Support for multiple locations, role-based access, and subscription billing",
    ],
    result:
      "Sous is in active development. The scheduling engine, assistant, and dashboard are built, with further assistant refinement and a mobile app for staff planned next.",
  },
  "portfolio-website": {
    kind: "studio",
    cardTitle: "This website",
    summary:
      "A lead-generating site with technical SEO, structured data, and an AI assistant that answers from the site's own content and cites its sources.",
    outcome: "Design, SEO, and a working AI assistant",
    services: ["websites", "seo", "ai"],
    challenge:
      "I needed a site that explains my services clearly, is easy to find in search, and demonstrates my work instead of just describing it.",
    approach: [
      "Service pages, case studies, and an inquiry form designed around one clear next step",
      "Technical SEO: structured data, metadata, sitemaps, and fast, indexable pages",
      "An AI assistant that answers only from this site's content, cites its sources, and declines to guess",
      "Rate limiting, input validation, and bot protection on every public endpoint",
    ],
    result:
      "The site you're on is the result. Try the assistant to see grounded AI in action, or view the source code on GitHub.",
  },
  "z3-wellness": {
    kind: "earlier",
    cardTitle: "Z³-Wellness",
    summary:
      "A sleep and wellness app built on an inherited codebase. The redesign was driven by a user study, and the backend was rebuilt for easier long-term maintenance.",
    outcome: "Inherited product, redesigned through user research",
    services: ["software"],
    challenge:
      "Z³-Wellness, a sleep and wellness app for college students started by previous WPI teams, had usability problems and a backend that was hard to maintain and extend.",
    approach: [
      "A user study to identify where students were getting stuck",
      "A redesigned interface with better navigation, mobile responsiveness, and customizable dashboard graphs",
      "A rebuilt backend with a clean, organized structure and faster database queries",
      "Google and Outlook calendar integration to connect stress levels to scheduled events",
    ],
    result:
      "The app was handed off in a more usable, maintainable state, documented in a published WPI report.",
  },
  "hospital-system": {
    kind: "earlier",
    cardTitle: "Hospital system",
    summary:
      "A service-management app for a hospital, built with a ten-person team: meal requests, search, and a map of the building.",
    outcome: "Team-built software for a complex environment",
    services: ["software"],
    challenge:
      "Brigham and Women's Hospital needed a single application for staff to request services and find their way around a large, complex building.",
    approach: [
      "A meal delivery request system for managing patient dietary needs",
      "Search across hospital services, departments, and staff",
      "An interactive map for navigating the building",
      "Consistent interface design across the main dashboard",
    ],
    result:
      "Delivered as a working application by a ten-person team as part of a software engineering course.",
  },
  "el-parque": {
    kind: "earlier",
    cardTitle: "El Parque",
    summary:
      "Community research for a public park in Panama: surveys, data analysis, and prioritized recommendations delivered to the stakeholders responsible for acting on them.",
    outcome: "Research-driven recommendations",
    services: [],
    challenge:
      "Fundación Ciudad del Saber in Panama City wanted to understand who used El Parque, a major public green space, and what the community needed from it before planning further development.",
    approach: [
      "Community surveys distributed through QR-code fliers, in-person intercepts, and email lists",
      "Analysis of 173 survey responses to identify trends and gaps",
      "Prioritized recommendations grounded in the data",
    ],
    result:
      "Four prioritized recommendations, covering lighting, restrooms, drinking water access, and community communication, delivered to local stakeholders in a final proposal.",
  },
};

export function getWorkProfile(slug: string): WorkProfile | undefined {
  return workProfiles[slug];
}
