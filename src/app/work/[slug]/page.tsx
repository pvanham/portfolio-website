/** /work/[slug] — canonical case study. Old /projects URLs redirect here. */

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ProjectDetail } from "@/components/ProjectDetail";
import { getProjectBySlug, projects } from "@/data/projects";
import { getWorkProfile } from "@/data/work";
import { breadcrumbJsonLd, workJsonLd } from "@/lib/structured-data";
import { pageMetadata, SITE_NAME } from "@/lib/site";

interface WorkPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Work not found" };
  const profile = getWorkProfile(slug);
  const title = `${profile?.cardTitle ?? project.title} | ${SITE_NAME}`;
  const description = profile?.summary ?? project.overview;
  return pageMetadata({
    title,
    description,
    path: `/work/${project.slug}`,
  });
}

export default async function WorkDetailPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const profile = getWorkProfile(slug);
  const path = `/work/${project.slug}`;

  return (
    <>
      <JsonLd
        data={workJsonLd({
          name: profile?.cardTitle ?? project.title,
          description: profile?.summary ?? project.overview,
          path,
          sameAs: project.link?.href,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: profile?.cardTitle ?? project.title, path },
        ])}
      />
      <ProjectDetail project={project} />
    </>
  );
}
