/** Case study: challenge, approach, and result up front, with technical detail tucked below. */

import Link from "next/link";
import { ArrowLeft, ChevronDown, ExternalLink } from "lucide-react";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";
import { ProjectMedia } from "@/components/ProjectMedia";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { H1 } from "@/components/ui/H1";
import { H2 } from "@/components/ui/H2";
import { projectStatusLabel, type ProjectData } from "@/data/projects";
import { services } from "@/data/services";
import { getWorkProfile } from "@/data/work";

function ExternalProjectLink({
  link,
}: {
  link: NonNullable<ProjectData["link"]>;
}) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-primary focus-visible:ring-ring inline-flex items-center gap-2 text-sm font-semibold hover:underline focus-visible:ring-2 focus-visible:outline-none"
    >
      <ExternalLink className="h-4 w-4" aria-hidden="true" />
      {link.label}
    </a>
  );
}

export function ProjectDetail({ project }: { project: ProjectData }) {
  const profile = getWorkProfile(project.slug);
  const relatedServices = services.filter((service) =>
    profile?.services.includes(service.slug),
  );
  const inquiry = relatedServices[0];
  const title = profile?.cardTitle ?? project.title;

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 md:py-16 lg:px-8 lg:py-20">
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: "/work", label: "Work" },
          { label: title },
        ]}
      />

      <Link
        href="/work"
        className="text-muted-foreground hover:text-primary focus-visible:ring-ring mb-8 inline-flex items-center gap-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
      >
        <ArrowLeft className="h-4 w-4" />
        All work
      </Link>

      <header className="mb-8 space-y-3">
        <Eyebrow>{profile?.outcome ?? project.role}</Eyebrow>
        <div className="flex flex-wrap items-center gap-3">
          <H1>{title}</H1>
          {project.status && (
            <span className="border-primary/40 text-primary inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold">
              {projectStatusLabel[project.status]}
            </span>
          )}
        </div>
        <p className="text-muted-foreground text-lg leading-relaxed">
          {profile?.summary ?? project.overview}
        </p>
        {project.link && <ExternalProjectLink link={project.link} />}
      </header>

      <div className="border-border bg-muted relative mb-12 aspect-video overflow-hidden rounded-2xl border">
        <ProjectMedia
          project={project}
          sizes="(max-width: 768px) 100vw, 48rem"
          priority
          imageClassName="object-top"
        />
      </div>

      {profile ? (
        <div className="space-y-12">
          <section>
            <H2 className="mb-4 text-2xl sm:text-3xl">The challenge</H2>
            <p className="text-muted-foreground leading-relaxed">
              {profile.challenge}
            </p>
          </section>

          <section>
            <H2 className="mb-4 text-2xl sm:text-3xl">What I built</H2>
            <ul className="space-y-3">
              {profile.approach.map((item) => (
                <li
                  key={item}
                  className="border-primary/40 text-foreground border-l-2 pl-4 leading-relaxed"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="border-border bg-card rounded-2xl border p-6">
            <H2 className="mb-3 text-2xl sm:text-3xl">The result</H2>
            <p className="text-muted-foreground leading-relaxed">
              {profile.result}
            </p>
            {project.link && (
              <div className="mt-4">
                <ExternalProjectLink link={project.link} />
              </div>
            )}
          </section>
        </div>
      ) : (
        <p className="text-muted-foreground leading-relaxed">
          {project.overview}
        </p>
      )}

      <details className="group border-border mt-12 rounded-2xl border">
        <summary className="hover:text-primary flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-medium transition-colors [&::-webkit-details-marker]:hidden">
          Technical details
          <ChevronDown
            className="text-muted-foreground h-5 w-5 transition-transform group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>
        <div className="border-border space-y-6 border-t p-5">
          <ul className="space-y-3">
            {project.contributions.map((item) => (
              <li
                key={item}
                className="text-muted-foreground border-border border-l-2 pl-4 text-sm leading-relaxed"
              >
                {item}
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-2" aria-label="Technologies">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="border-border bg-secondary/40 text-secondary-foreground rounded-full border px-3 py-1 text-xs font-medium"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </details>

      {relatedServices.length > 0 && (
        <section className="mt-10">
          <h2 className="text-muted-foreground mb-3 text-sm font-medium">
            Related services
          </h2>
          <ul className="flex flex-wrap gap-3">
            {relatedServices.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="text-primary text-sm font-semibold hover:underline"
                >
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <aside className="border-border bg-card mt-12 rounded-2xl border p-6">
        <h2 className="font-display text-2xl tracking-tight">
          Have a similar project in mind?
        </h2>
        <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
          Tell me about your goals, and I&apos;ll reply personally with a
          recommendation and next steps.
        </p>
        <div className="mt-5">
          <ButtonLink
            href={inquiry ? `/contact?service=${inquiry.slug}` : "/contact"}
          >
            Start a project
          </ButtonLink>
        </div>
      </aside>
    </article>
  );
}
