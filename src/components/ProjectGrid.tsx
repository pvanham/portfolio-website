/** Responsive grid of case-study cards. */

import { ProjectCard } from "@/components/ProjectCard";
import type { ProjectData } from "@/data/projects";

export function ProjectGrid({ projects }: { projects: ProjectData[] }) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  );
}
