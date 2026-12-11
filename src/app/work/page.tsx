/** /work — case studies grouped by client work, products, this site, and earlier projects. */

import { Container } from "@/components/marketing/Container";
import { PageIntro } from "@/components/marketing/PageIntro";
import { ProjectGrid } from "@/components/ProjectGrid";
import { H2 } from "@/components/ui/H2";
import { projects } from "@/data/projects";
import { getWorkProfile, workGroups, workOrder } from "@/data/work";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Selected Client Work | Parker Van Ham",
  description:
    "Client websites, automations, and private tools, plus Pulse Notifications on the App Store.",
  path: "/work",
});

const ordered = workOrder
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project) => project !== undefined);

export default function WorkPage() {
  return (
    <Container className="py-16 md:py-24">
      <PageIntro eyebrow="Work" title="Selected work.">
        Client websites, automations, and private tools, followed by products
        and earlier academic work. Each case study explains the problem and
        what I built to solve it.
      </PageIntro>

      <div className="mt-16 space-y-16">
        {workGroups.map((group) => {
          const items = ordered.filter(
            (project) => getWorkProfile(project.slug)?.kind === group.kind,
          );
          if (items.length === 0) return null;
          return (
            <section key={group.kind} aria-labelledby={`${group.kind}-heading`}>
              <H2 id={`${group.kind}-heading`} className="text-3xl">
                {group.title}
              </H2>
              <p className="text-muted-foreground mt-3 max-w-2xl text-sm leading-relaxed">
                {group.lede}
              </p>
              <div className="mt-8">
                <ProjectGrid projects={items} />
              </div>
            </section>
          );
        })}
      </div>
    </Container>
  );
}
