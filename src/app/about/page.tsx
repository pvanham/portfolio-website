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
    body: "This site's search setup, performance, and AI assistant reflect the work I deliver for clients, so you can evaluate it before we ever talk.",
  },
  {
    title: "Recommendations, not packages",
    body: "Every business has different goals, so I don't sell one-size-fits-all packages. Tell me what you need, and I'll give you an honest recommendation, even if that means referring you elsewhere.",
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
          I studied computer science at Worcester Polytechnic Institute, and I
          bring the same discipline to client work: taking a messy system — a
          website, a workflow, an inherited codebase — and turning it into
          something people can rely on.
        </p>
        <p>
          For Industrial CNC, a CNC router manufacturer, I&apos;ve built a
          lead-generation landing page and an online storefront with order and
          quote flows, payment integration, and structured data for Google
          Merchant Center. It&apos;s a good example of how I approach a
          project: the business has something to sell, and I build the site,
          the path to an inquiry or a sale, and the systems behind it. Other
          client tools stay private, including a tee-time booking assistant
          that is finished and in regular use, and Early Bird, an installable
          web app for signups, pairings, and tee times that a golf group is
          using in a live trial.
        </p>
        <p>
          I also build and run products of my own.{" "}
          <a
            href="https://www.bestcncrouter.com"
            className="text-primary hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Best CNC Router
          </a>{" "}
          is a buyer&apos;s guide for shops choosing a professional CNC router,
          with guides, comparisons, and an ROI calculator built to earn search
          visibility.{" "}
          <a
            href="https://apps.apple.com/us/app/pulse-notifications/id6810440413"
            className="text-primary hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Pulse Notifications
          </a>
          , available on the App Store, sends a notification to your iPhone
          with a single HTTP request and can connect to a server you host.
        </p>
        <p>
          Larger products are in development, including a kitchen scheduling
          platform with an AI assistant. This work sharpens the skills clients
          rely on: working within hard constraints, building AI that stays
          accurate, and designing interfaces people can use under pressure.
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
