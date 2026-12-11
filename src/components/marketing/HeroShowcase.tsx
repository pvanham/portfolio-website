/** The two strongest shipped projects, as a pair of phones, for the homepage hero. */

import Link from "next/link";
import { PhoneFrame, PhoneStage } from "@/components/PhoneFrame";
import { getProjectBySlug, type ProjectData } from "@/data/projects";

const earlyBird = getProjectBySlug("early-bird");
const pulse = getProjectBySlug("pulse-notifications");

function PhoneLink({
  project,
  className,
  priority = false,
}: {
  project: ProjectData;
  className: string;
  priority?: boolean;
}) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className={className}
      aria-label={`${project.title} case study`}
    >
      <PhoneFrame
        src={project.image}
        alt={project.imageAlt}
        sizes="(max-width: 1024px) 46vw, 20vw"
        priority={priority}
        className="transition-transform duration-500 hover:-translate-y-[3%]"
      />
    </Link>
  );
}

export function HeroShowcase() {
  if (!earlyBird || !pulse) return null;

  return (
    <figure>
      <div className="border-border relative aspect-[16/10] overflow-hidden rounded-2xl border shadow-2xl shadow-black/40">
        <PhoneStage>
          {/* Stagger offsets keep each screen tall enough to reach the stage's bottom fade. */}
          <PhoneLink
            project={earlyBird}
            className="focus-visible:ring-ring absolute top-[26%] left-[5%] w-[46%] rounded-t-[1.5rem] focus-visible:ring-2 focus-visible:outline-none"
          />
          <PhoneLink
            project={pulse}
            priority
            className="focus-visible:ring-ring absolute top-[16%] right-[5%] w-[46%] rounded-t-[1.5rem] focus-visible:ring-2 focus-visible:outline-none"
          />
        </PhoneStage>
      </div>
      <figcaption className="text-muted-foreground mt-4 text-xs leading-snug">
        Pulse Notifications, live on the App Store, and Early Bird, in a live
        trial with a golf group.
      </figcaption>
    </figure>
  );
}
