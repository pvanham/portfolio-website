/** /about — who the practice is, and how a client actually works with it. */

import { Container } from "@/components/marketing/Container";
import { PageIntro } from "@/components/marketing/PageIntro";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { GITHUB_URL, LINKEDIN_URL, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Parker Van Ham",
  description:
    "Parker Van Ham is an independent developer in New Hampshire. Clients work with him directly on websites, SEO, automations, AI, software, and mobile apps.",
  path: "/about",
});

const points = [
  {
    title: "Direct access, start to finish",
    body: "You work with me from the first conversation through launch. There are no handoffs between salespeople, project managers, and subcontractors, so nothing gets lost along the way.",
  },
  {
    title: "Proof you can inspect",
    body: "This site's search setup, performance, and AI assistant are the same work I deliver for clients. You can evaluate it before we ever talk.",
  },
  {
    title: "Recommendations, not packages",
    body: "Every business has different goals, so I don't sell one-size-fits-all packages. Tell me what you need, and I'll give you an honest recommendation, even if that means pointing you elsewhere.",
  },
];

export default function AboutPage() {
  return (
    <Container className="py-16 md:py-24">
      <PageIntro eyebrow="About" title="You work with me directly.">
        I&apos;m an independent developer based in New Hampshire, helping
        businesses solve problems with websites, SEO, automation, AI, custom
        software, and mobile apps. I work with clients remotely, wherever
        they&apos;re located.
      </PageIntro>

      <div className="text-muted-foreground mt-14 max-w-2xl space-y-5 text-base leading-relaxed">
        <p>
          I studied computer science at Worcester Polytechnic Institute. What
          I bring from that to every client engagement is a habit of taking a
          messy system — a website, a workflow, an inherited codebase — and
          turning it into something people can rely on.
        </p>
        <p>
          For Industrial CNC, a CNC router manufacturer, I&apos;ve built a
          lead-generation landing page, an online storefront with order and
          quote flows, structured data for Google Merchant Center, payment
          integration, and search guidance. That project reflects how I work:
          a business has something to sell, and I build the site, the path to
          a conversation or a sale, and the systems behind it.
        </p>
        <p>
          Alongside client work, I build products of my own.{" "}
          <a
            href="https://apps.apple.com/us/app/pulse-notifications/id6810440413"
            className="text-primary hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Pulse Notifications
          </a>{" "}
          is on the App Store: one HTTP request sends a notification to an
          iPhone, and the same app can point at a server you run. Some client
          tools stay private. A tee-time assistant is finished and in regular
          use, and a golf group is trying Early Bird, an installable web app
          for signups, pairings, and tee times, during a live trial.
        </p>
        <p>
          I also build larger products still in development, including a
          kitchen scheduling platform with an AI assistant. These projects
          sharpen the same skills clients rely on: working within hard
          constraints, building AI that stays accurate, and designing
          interfaces people can use under pressure.
        </p>
      </div>

      <ul className="mt-16 grid gap-8 md:grid-cols-3">
        {points.map((point) => (
          <li key={point.title} className="border-border border-t pt-6">
            <h2 className="font-display text-2xl tracking-tight">{point.title}</h2>
            <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
              {point.body}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-16 flex flex-col gap-4 sm:flex-row sm:items-center">
        <ButtonLink href="/contact">Start a project</ButtonLink>
        <p className="text-muted-foreground text-sm">
          Also on{" "}
          <a
            href={LINKEDIN_URL}
            className="text-primary hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>{" "}
          and{" "}
          <a
            href={GITHUB_URL}
            className="text-primary hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          .
        </p>
      </div>
    </Container>
  );
}
