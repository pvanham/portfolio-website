/** /services/[slug] — a single service, its scope, related work, and an inquiry path. */

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";
import { Container } from "@/components/marketing/Container";
import { FaqList } from "@/components/marketing/FaqList";
import { ServiceIcon } from "@/components/marketing/ServiceIcon";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { H2 } from "@/components/ui/H2";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { getServiceBySlug, services } from "@/data/services";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  serviceJsonLd,
} from "@/lib/structured-data";
import { pageMetadata } from "@/lib/site";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service not found" };
  return pageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const path = `/services/${service.slug}`;
  const related = service.relatedWork
    .map((workSlug) => projects.find((project) => project.slug === workSlug))
    .filter((project) => project !== undefined);

  return (
    <Container className="py-16 md:py-24">
      <JsonLd
        data={serviceJsonLd({
          name: service.name,
          description: service.metaDescription,
          path,
        })}
      />
      <JsonLd data={faqJsonLd(service.faqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.name, path },
        ])}
      />

      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: "/services", label: "Services" },
          { label: service.name },
        ]}
      />

      <header className="max-w-3xl">
        <div className="flex items-center gap-3">
          <ServiceIcon slug={service.slug} />
          <Eyebrow>{service.name}</Eyebrow>
        </div>
        <h1 className="font-display mt-4 text-4xl leading-[1.08] font-normal tracking-tight text-balance sm:text-5xl">
          {service.headline}
        </h1>
        <p className="text-muted-foreground mt-5 text-lg leading-relaxed">
          {service.lede}
        </p>
        <div className="mt-8">
          <ButtonLink href={`/contact?service=${service.slug}`}>
            Start a project
          </ButtonLink>
        </div>
      </header>

      <div className="mt-16 grid gap-12 lg:grid-cols-2">
        <section aria-labelledby="includes-heading">
          <H2 id="includes-heading" className="text-3xl">
            What this includes
          </H2>
          <ul className="mt-6 space-y-3">
            {service.includes.map((item) => (
              <li
                key={item}
                className="border-primary/40 border-l-2 pl-4 text-sm leading-relaxed"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="steps-heading">
          <H2 id="steps-heading" className="text-3xl">
            How it works
          </H2>
          <ol className="mt-6 space-y-5">
            {service.steps.map((step, index) => (
              <li key={step} className="flex gap-4">
                <span className="text-muted-foreground font-mono text-sm">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {related.length > 0 && (
        <section className="mt-20" aria-labelledby="related-heading">
          <div className="mb-8 flex items-end justify-between gap-4">
            <H2 id="related-heading" className="text-3xl">
              Related work
            </H2>
            <Link
              href="/work"
              className="text-primary text-sm font-semibold hover:underline"
            >
              All work
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {related.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      )}

      <section className="mt-20" aria-labelledby="service-faq-heading">
        <H2 id="service-faq-heading" className="mb-8 text-3xl">
          Questions about {service.name}
        </H2>
        <FaqList faqs={service.faqs} />
      </section>

      <aside className="border-border bg-card mt-16 rounded-2xl border p-6 md:p-8">
        <h2 className="font-display text-3xl tracking-tight">
          Ready to get started?
        </h2>
        <p className="text-muted-foreground mt-3 max-w-xl text-sm leading-relaxed">
          Tell me about your project, and I&apos;ll reply personally with my
          recommendation and next steps.
        </p>
        <div className="mt-6">
          <ButtonLink href={`/contact?service=${service.slug}`}>
            Start a project
          </ButtonLink>
        </div>
      </aside>
    </Container>
  );
}
