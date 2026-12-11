/** Service lines marketed on the site. Inquiry values match the contact form. */

import type { ContactPurpose } from "@/lib/constants";
import type { Faq } from "@/data/faqs";

export type ServiceGroupId = "operations" | "ai" | "growth";

export interface ServiceGroup {
  id: ServiceGroupId;
  title: string;
  summary: string;
}

/** Ordered by the work the practice leads with. */
export const serviceGroups: ServiceGroup[] = [
  {
    id: "operations",
    title: "Save your team time",
    summary:
      "Automate repetitive work and replace the spreadsheets and workarounds your team has outgrown.",
  },
  {
    id: "ai",
    title: "Put AI to work",
    summary:
      "Assistants and agents grounded in your own data, in the cloud or on infrastructure you control.",
  },
  {
    id: "growth",
    title: "Get found and win customers",
    summary:
      "Websites and search visibility that turn the right visitors into inquiries.",
  },
];

export interface Service {
  slug: string;
  group: ServiceGroupId;
  name: string;
  summary: string;
  headline: string;
  lede: string;
  includes: string[];
  steps: string[];
  faqs: Faq[];
  relatedWork: string[];
  inquiry: ContactPurpose;
  metaTitle: string;
  metaDescription: string;
}

export const services: Service[] = [
  {
    slug: "automations",
    group: "operations",
    name: "Automations",
    summary:
      "Lead routing, scheduled jobs, checkout flows, and integrations that take repetitive tasks off your team's plate.",
    headline: "Automate the repetitive work slowing your team down.",
    lede: "If someone on your team copies the same information between systems, checks the same dashboard every morning, or processes orders by hand, that work can usually be automated. I build reliable automations around your real constraints, such as deadlines, payments, and notifications, with safeguards so nothing goes wrong silently.",
    includes: [
      "Lead forms that route to the right inbox, ready for a quick reply",
      "Scheduled jobs that run precisely when they need to",
      "Checkout, invoicing, and quote flows connected to the tools you already use",
      "Notifications for successes, failures, and anything that needs attention",
      "Safety checks before any costly or irreversible action",
    ],
    steps: [
      "We walk through the task as it happens today, including the edge cases.",
      "I identify what must be exact and what simply needs to be faster.",
      "I build the automation, the alerts, and an easy way to pause it.",
    ],
    faqs: [
      {
        question: "Can you connect tools we already pay for?",
        answer:
          "Yes, as long as they offer an API or a reliable integration point. Email, payment processors, calendars, and internal databases are common. If a tool can only be automated through workarounds, I'll walk you through the tradeoffs before we commit.",
      },
      {
        question: "What if the automation makes a mistake?",
        answer:
          "Irreversible actions include dry-run testing, a verification step before submission, and a notification either way. If something looks wrong, the automation stops and alerts you rather than completing the wrong order, booking, or email.",
      },
    ],
    relatedWork: ["tee-time-bot", "buy-a-cnc-router", "industrial-cnc-router-leads"],
    inquiry: "An automation",
    metaTitle: "Business Automations | Parker Van Ham",
    metaDescription:
      "Lead routing, scheduled jobs, checkout flows, and notifications that take repetitive work off your team. Built by Parker Van Ham.",
  },
  {
    slug: "software",
    group: "operations",
    name: "Software",
    summary:
      "Custom tools, dashboards, and products for workflows that off-the-shelf software doesn't fit.",
    headline: "Custom software built around how your business works.",
    lede: "Some problems aren't solved by a website or a chatbot. They call for an internal tool, a scheduling system, a quoting engine, or a replacement for the spreadsheet your team has outgrown. I design and build that software end to end, from the interface to the data, with the scope kept focused on the problem you need solved.",
    includes: [
      "Internal tools and dashboards",
      "Multi-user products with accounts, roles, and billing when needed",
      "APIs and services that other parts of your business can connect to",
      "A data model that reflects how your business actually operates",
      "Intuitive interfaces anyone on your team can use without training",
    ],
    steps: [
      "We document the workflow and the rules it must follow.",
      "I build the smallest version that solves the core problem correctly.",
      "You put it to use, and we expand based on what delivers the most value.",
    ],
    faqs: [
      {
        question: "Can you take over software someone else started?",
        answer:
          "Yes. Inheriting an existing codebase is a normal part of the work. Tell me what the software does, what isn't working, and what you need next, and I'll assess the best path forward.",
      },
      {
        question: "What technologies do you use?",
        answer:
          "Web interfaces are typically built in TypeScript. Beyond that, I choose tools that fit the problem, such as Python for optimization and data work, or whatever your existing system already uses. The technology serves the solution, not the other way around.",
      },
    ],
    relatedWork: ["early-bird", "sous", "tee-time-bot"],
    inquiry: "Custom software",
    metaTitle: "Custom Software Development | Parker Van Ham",
    metaDescription:
      "Internal tools, dashboards, and custom software for workflows that off-the-shelf apps don't fit. Built by Parker Van Ham.",
  },
  {
    slug: "mobile",
    group: "operations",
    name: "Mobile apps",
    summary:
      "Mobile apps and installable web apps for work that happens away from a desk.",
    headline: "Mobile apps for work that happens on the go.",
    lede: "When the people using your tool are on a job site, in a kitchen, or between meetings, a desktop interface isn't enough. I build mobile apps and installable web apps designed for those moments, with simple settings, clear status updates, and notifications when something needs attention.",
    includes: [
      "Installable web apps that live on the home screen",
      "Mobile interfaces for systems that already have a backend",
      "Push notifications when a job finishes or needs attention",
      "Accounts and settings that are safe to manage from a phone",
      "A focused feature set designed for mobile, not a shrunken desktop app",
    ],
    steps: [
      "We identify the core task the app needs to handle.",
      "I design that experience first, then build the accounts and notifications around it.",
      "You get an app people can install and use right away, with no training required.",
    ],
    faqs: [
      {
        question: "Do you build native App Store apps?",
        answer:
          "Yes. Pulse Notifications is on the App Store. When speed and integration with your existing systems matter most, an installable web app is often the smarter first step. I'll recommend the right approach and explain why.",
      },
      {
        question: "Can the mobile app share data with our website?",
        answer:
          "Yes, and that's the typical setup: one shared system, with a mobile interface for people in the field and a full desktop view for those managing it.",
      },
    ],
    relatedWork: ["pulse-notifications", "early-bird", "tee-time-bot"],
    inquiry: "A mobile app",
    metaTitle: "Mobile App Development | Parker Van Ham",
    metaDescription:
      "Mobile apps and installable web apps for work that happens on the go, with settings, status updates, and notifications. Built by Parker Van Ham.",
  },
  {
    slug: "ai",
    group: "ai",
    name: "AI applications",
    summary:
      "AI assistants and agents that run in the cloud, or privately on your own infrastructure when your data needs to stay in-house.",
    headline: "AI tools grounded in your business, not the open internet.",
    lede: "I build AI applications that do a specific job well: an assistant that answers only from your content, an agent that completes defined tasks, or a scheduler that explains its decisions. They can run in the cloud for browser-based access, or privately on your own infrastructure when your data needs to stay in your environment. The assistant on this site is a live example, answering from this site's knowledge base and citing its sources.",
    includes: [
      "Assistants grounded in your documents, products, or website (retrieval-augmented generation)",
      "Agents with a focused set of tools and clear boundaries",
      "Cloud deployments for customer-facing products",
      "Private, on-premises setups when data shouldn't be sent to a third-party model",
      "Citations, guardrails, and rate limits that keep the system accurate and on task",
    ],
    steps: [
      "We define what the system should answer and which actions it can take.",
      "I determine what it needs to retrieve, what it should decline, and where it should run.",
      "I build it and test it rigorously for wrong or misleading answers. A trustworthy assistant says when it doesn't know.",
    ],
    faqs: [
      {
        question: "Can the assistant use our private documents?",
        answer:
          "Yes, and that's usually the goal. Together we'll decide whether your documents can live in a secure hosted index or need to stay on infrastructure you control. Sensitive data is never sent to a third-party model without your approval.",
      },
      {
        question: "Will it sound like it's from our company?",
        answer:
          "It answers from material you approve, in a tone that fits your brand. It won't invent policies, prices, or commitments. If the answer isn't in your source material, it says so.",
      },
      {
        question: "Is this the same as adding a chat widget?",
        answer:
          "No. A generic chat widget draws on the open internet and can say inaccurate things about your business. A grounded assistant is built on your own knowledge, with clear limits and a deployment that fits your needs.",
      },
    ],
    relatedWork: ["portfolio-website", "sous"],
    inquiry: "An AI application",
    metaTitle: "Local and Cloud AI Applications | Parker Van Ham",
    metaDescription:
      "AI assistants and agents grounded in your content, running in the cloud or privately on your own infrastructure. Built by Parker Van Ham.",
  },
  {
    slug: "websites",
    group: "growth",
    name: "Websites",
    summary:
      "Marketing sites, landing pages, and storefronts that clearly explain your offer and guide visitors to take the next step.",
    headline: "Websites that turn visitors into customers.",
    lede: "I design and build websites around one goal: turning the right visitors into inquiries, quote requests, or sales. That means clear messaging about what you offer, a straightforward path to the next step, and a fast, polished experience on every device. This site is an example of that approach.",
    includes: [
      "Marketing sites and campaign landing pages",
      "Online storefronts, quote requests, and order flows",
      "Page structure built around a single, clear call to action",
      "Responsive design, fast load times, and a clean handoff",
      "Contact forms, email delivery, and analytics to track what's working",
    ],
    steps: [
      "We define who the site is for and what you want them to do.",
      "I plan the pages and messaging around that goal.",
      "I design and build the site, then hand it off with forms, email delivery, and easy-to-edit content in place.",
    ],
    faqs: [
      {
        question: "Can you redesign a site I already have?",
        answer:
          "Yes. Send me your current URL and what you want visitors to do. I'll recommend whether a full rebuild, a focused landing page, or targeted improvements will get you there most efficiently.",
      },
      {
        question: "Do you use templates?",
        answer:
          "No. Each site is custom-designed and built on a modern, production-grade stack, so it reflects your business rather than a generic theme.",
      },
      {
        question: "Will customers be able to contact us or buy directly from the site?",
        answer:
          "Yes. Every site includes the conversion path your business needs, whether that's a contact form, a quote request, a checkout, or a booking flow.",
      },
    ],
    relatedWork: [
      "best-cnc-router",
      "buy-a-cnc-router",
      "industrial-cnc-router-leads",
      "portfolio-website",
    ],
    inquiry: "A new website",
    metaTitle: "Website Design and Development | Parker Van Ham",
    metaDescription:
      "Custom marketing sites, landing pages, and storefronts designed to explain your offer and turn visitors into customers. Built by Parker Van Ham.",
  },
  {
    slug: "seo",
    group: "growth",
    name: "SEO",
    summary:
      "Technical SEO, structured data, and content that helps search engines and AI answer engines understand your business.",
    headline: "Get found by the customers already searching for you.",
    lede: "I make sure Google and AI-powered answer engines can clearly understand what you do, who you serve, and which pages to show. That means solid site structure, fast performance, accurate metadata and structured data, and content that answers the questions your buyers are asking. No one can honestly guarantee page-one rankings, but a strong foundation gives you the best chance to earn them.",
    includes: [
      "Site architecture and page titles aligned with what customers search for",
      "Metadata, canonical URLs, sitemaps, and indexable HTML",
      "Schema.org structured data for your business, services, and work",
      "Content shaped around the questions buyers ask, including answer-engine optimization",
      "Technical fixes so a new site launches ready to be indexed",
    ],
    steps: [
      "I review what you want to be found for and identify what's holding your current site back.",
      "I fix the structure, markup, and key pages that should be earning traffic.",
      "You get a site that's easy to crawl, cite, and measure, and we track what improves.",
    ],
    faqs: [
      {
        question: "Do you offer link building or paid ads?",
        answer:
          "No. My focus is on-site SEO: architecture, technical setup, structured data, and content worth ranking. Paid advertising and link building are separate services I don't offer.",
      },
      {
        question: "Can you improve SEO on a site you didn't build?",
        answer:
          "Often, yes. Send me the URL and the searches that matter to you. If your platform limits what can be fixed, I'll tell you up front, before any work begins.",
      },
      {
        question: "Why combine SEO with design and development?",
        answer:
          "A well-designed site without proper structure and metadata leaves search engines guessing. Building both together means your site looks great and is easy to find from launch day.",
      },
    ],
    relatedWork: [
      "best-cnc-router",
      "buy-a-cnc-router",
      "industrial-cnc-router-leads",
      "portfolio-website",
    ],
    inquiry: "SEO and search visibility",
    metaTitle: "SEO and Search Visibility | Parker Van Ham",
    metaDescription:
      "Technical SEO, structured data, and content that helps search engines and AI answer engines understand your business. Built by Parker Van Ham.",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
