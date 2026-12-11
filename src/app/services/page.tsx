/** /services — index of freelance service lines. */

import { Container } from "@/components/marketing/Container";
import { PageIntro } from "@/components/marketing/PageIntro";
import { ServiceList } from "@/components/marketing/ServiceList";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Websites, SEO, AI, and Software | Parker Van Ham",
  description:
    "Websites, SEO, automation, local and cloud AI, custom software, and mobile apps for businesses. Every project is scoped to your goals.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <Container className="py-16 md:py-24">
      <PageIntro eyebrow="Services" title="How I can help.">
        I design and build websites, search visibility, automations, AI
        applications, custom software, and mobile apps for businesses. Many
        projects span more than one area, and that&apos;s still a single
        engagement with one point of contact. Tell me the outcome you need, and
        I&apos;ll recommend the right approach.
      </PageIntro>
      <div className="mt-12">
        <ServiceList />
      </div>
      <div className="mt-12">
        <ButtonLink href="/contact">Start a project</ButtonLink>
      </div>
    </Container>
  );
}
