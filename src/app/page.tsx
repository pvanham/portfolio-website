/** Homepage — offer, proof, services, process, a working assistant, and a project inquiry. */

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AssistantMark } from "@/components/AssistantMark";
import { HomeChatPrompt } from "@/components/chat/HomeChatPrompt";
import { JsonLd } from "@/components/JsonLd";
import { Container } from "@/components/marketing/Container";
import { FaqList } from "@/components/marketing/FaqList";
import { HeroShowcase } from "@/components/marketing/HeroShowcase";
import { PersonBadge } from "@/components/marketing/PersonBadge";
import { ServiceList } from "@/components/marketing/ServiceList";
import ContactForm from "@/components/ContactForm";
import { ProjectCard } from "@/components/ProjectCard";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { H2 } from "@/components/ui/H2";
import { homeFaqs } from "@/data/faqs";
import { projects } from "@/data/projects";
import { featuredWorkSlugs } from "@/data/work";
import { faqJsonLd } from "@/lib/structured-data";
import { pageMetadata, SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";

export const metadata = pageMetadata({
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  path: "/",
});

const featured = featuredWorkSlugs
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project) => project !== undefined);

const steps = [
  {
    title: "Share your goals",
    body: "Send a short note through the form, or ask the assistant which service fits. Tell me about your business, the outcome you want, and anything already in place, like an existing system, a deadline, or tools you need to keep.",
  },
  {
    title: "Get a clear recommendation",
    body: "I review every inquiry personally and reply with my read on the project, whether I'm the right fit, and a proposed next step. Each project is scoped and quoted individually.",
  },
  {
    title: "I design, build, and launch",
    body: "You work with one accountable person through design, development, and launch. When it's done, you get a finished product and a clean handoff your team can run with.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(homeFaqs)} />

      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,hsl(32_45%_22%/0.35),transparent_52%)]" />
        <Container className="relative grid items-center gap-14 py-16 md:py-24 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16 lg:py-28">
          <div>
            <Eyebrow>Independent developer · Accepting new projects</Eyebrow>
            <h1 className="font-display text-foreground mt-5 text-[2.7rem] leading-[1.02] font-normal tracking-tight text-balance sm:text-6xl lg:text-[4.25rem]">
              I build software that{" "}
              <em className="text-primary italic">
                takes work off your plate.
              </em>
            </h1>
            <p className="text-muted-foreground mt-6 max-w-xl text-lg leading-relaxed">
              Automations, custom tools, and AI that replace repetitive tasks
              and the spreadsheets your team has outgrown, plus the websites
              and search setup that bring new customers in. You work directly
              with me from the first conversation through launch.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact">
                Start a project
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/work" variant="secondary">
                View case studies
              </ButtonLink>
            </div>
            <p className="text-muted-foreground mt-8 text-sm">
              Based in New Hampshire · Working with clients remotely · Every
              project scoped to your goals
            </p>
          </div>
          <HeroShowcase />
        </Container>
      </section>

      <section
        id="work"
        aria-labelledby="work-heading"
        className="border-border border-t py-20 md:py-28"
      >
        <Container>
          <div className="mb-10 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Eyebrow>Work</Eyebrow>
              <H2 id="work-heading" className="mt-3">
                Selected work, live and in use.
              </H2>
            </div>
            <ButtonLink href="/work" variant="secondary" className="self-start md:self-auto">
              View all work
            </ButtonLink>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {featured.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Container>
      </section>

      <section
        id="services"
        aria-labelledby="services-heading"
        className="border-border border-t py-20 md:py-28"
      >
        <Container>
          <div className="mb-10 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Eyebrow>Services</Eyebrow>
              <H2 id="services-heading" className="mt-3">
                Services built around your goals.
              </H2>
            </div>
            <p className="text-muted-foreground max-w-sm text-sm leading-relaxed">
              Most projects span more than one area. Tell me the outcome you
              need, and I&apos;ll recommend the right approach.
            </p>
          </div>
          <ServiceList />
        </Container>
      </section>

      <section
        id="process"
        aria-labelledby="process-heading"
        className="border-border border-t py-20 md:py-28"
      >
        <Container>
          <Eyebrow>How we work together</Eyebrow>
          <H2 id="process-heading" className="mt-3 max-w-2xl">
            A clear process, from first message to launch.
          </H2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {steps.map((item, index) => (
              <li key={item.title} className="border-border border-t pt-6">
                <p className="text-muted-foreground font-mono text-sm">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="font-display mt-3 text-2xl tracking-tight">
                  {item.title}
                </h3>
                <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section
        id="sample"
        aria-labelledby="assistant-heading"
        className="border-border border-t py-20 md:py-28"
      >
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>See it in action</Eyebrow>
            <H2 id="assistant-heading" className="mt-3">
              Ask it about a project like yours.
            </H2>
            <p className="text-muted-foreground mt-5 text-lg leading-relaxed">
              This assistant answers using only the services and work described
              on this site, and cites the page behind each answer. It
              doesn&apos;t guess or make promises the site doesn&apos;t
              support, which is exactly how a business AI tool should behave.
            </p>
            <p className="text-muted-foreground mt-4 text-sm leading-relaxed">
              I build the same kind of system for clients: grounded in your own
              content, with clear limits and citations, running in the cloud or
              on infrastructure you control.{" "}
              <Link
                href="/work/portfolio-website"
                className="text-primary hover:underline"
              >
                How this site was built
              </Link>
            </p>
          </div>
          <div className="border-border bg-card/80 relative z-10 rounded-2xl border shadow-2xl">
            <div className="border-border flex items-center gap-2 border-b px-5 py-3">
              <AssistantMark className="text-primary h-4 w-4" />
              <span className="text-sm font-medium">Studio assistant</span>
            </div>
            <div className="p-5 md:p-6">
              <HomeChatPrompt />
            </div>
          </div>
        </Container>
      </section>

      <section
        id="questions"
        aria-labelledby="questions-heading"
        className="border-border border-t py-20 md:py-28"
      >
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <Eyebrow>Questions</Eyebrow>
            <H2 id="questions-heading" className="mt-3">
              Common questions.
            </H2>
          </div>
          <FaqList faqs={homeFaqs} />
        </Container>
      </section>

      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="border-border border-t py-20 md:py-28"
      >
        <Container className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div>
            <Eyebrow>Start a project</Eyebrow>
            <H2 id="contact-heading" className="mt-3">
              Let&apos;s talk about your project.
            </H2>
            <p className="text-muted-foreground mt-5 text-lg leading-relaxed">
              I read every inquiry personally and reply by email. A few details
              up front help me give you a useful response:
            </p>
            <ul className="text-muted-foreground mt-6 list-disc space-y-2 pl-5 text-sm leading-relaxed">
              <li>What your business does</li>
              <li>The task, workflow, or problem you want solved</li>
              <li>The tools or systems you already use, if any</li>
              <li>Any important deadlines</li>
            </ul>
            <PersonBadge className="mt-10" />
          </div>
          <ContactForm />
        </Container>
      </section>
    </>
  );
}
