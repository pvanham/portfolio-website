/** Project screenshot for a positioned frame: landscape shots fill it, phone screens sit in a device. */

import Image from "next/image";
import { PhoneFrame, PhoneStage } from "@/components/PhoneFrame";
import { cn } from "@/lib/utils";
import type { ProjectData } from "@/data/projects";

interface ProjectMediaProps {
  project: ProjectData;
  sizes: string;
  priority?: boolean;
  imageClassName?: string;
}

export function ProjectMedia({
  project,
  sizes,
  priority = false,
  imageClassName,
}: ProjectMediaProps) {
  if (project.device === "phone") {
    return (
      <PhoneStage>
        {/* Width and offset keep even the squarest screen (Early Bird) tall enough to reach the fade. */}
        <PhoneFrame
          src={project.image}
          alt={project.imageAlt}
          sizes={sizes}
          priority={priority}
          className="absolute top-[14%] left-1/2 w-[46%] -translate-x-1/2 transition-transform duration-500 group-hover:-translate-y-[3%]"
        />
      </PhoneStage>
    );
  }

  return (
    <Image
      src={project.image}
      alt={project.imageAlt}
      fill
      sizes={sizes}
      placeholder="blur"
      priority={priority}
      className={cn("object-cover", imageClassName)}
    />
  );
}
