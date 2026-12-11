/** Case-study card. Client-facing summary comes from the work profile. */

import Link from "next/link";
import { ProjectMedia } from "@/components/ProjectMedia";
import { projectStatusLabel, type ProjectData } from "@/data/projects";
import { getWorkProfile } from "@/data/work";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectData;
  featured?: boolean;
  className?: string;
}

export function ProjectCard({
  project,
  featured = false,
  className,
}: ProjectCardProps) {
  const profile = getWorkProfile(project.slug);
  const title = profile?.cardTitle ?? project.title;
  const summary = profile?.summary ?? project.overview;
  const outcome = profile?.outcome ?? project.role;

  return (
    <Link
      href={`/work/${project.slug}`}
      className={cn(
        "group border-border bg-card hover:border-primary/50 focus-visible:ring-ring flex h-full flex-col overflow-hidden rounded-2xl border transition-colors focus-visible:ring-2 focus-visible:outline-none",
        featured && "md:grid md:grid-cols-2",
        className,
      )}
    >
      <div
        className={cn(
          "bg-muted relative overflow-hidden",
          featured ? "min-h-64 md:min-h-full" : "aspect-video",
        )}
      >
        <ProjectMedia
          project={project}
          sizes={
            featured
              ? "(max-width: 768px) 100vw, 50vw"
              : "(max-width: 768px) 100vw, 40vw"
          }
          imageClassName="transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {project.status && (
          <span className="border-primary/40 bg-background/80 text-primary absolute top-3 left-3 rounded-full border px-2.5 py-1 text-xs font-semibold backdrop-blur-sm">
            {projectStatusLabel[project.status]}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col justify-center p-5 md:p-6">
        <p className="text-muted-foreground text-sm font-medium">{outcome}</p>
        <h3 className="font-display text-foreground mt-2 text-2xl tracking-tight md:text-3xl">
          {title}
        </h3>
        <p className="text-muted-foreground mt-3 line-clamp-3 text-sm leading-relaxed">
          {summary}
        </p>
      </div>
    </Link>
  );
}
