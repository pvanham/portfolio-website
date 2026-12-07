/** /contact — project inquiry. The service query param preselects the form. */

import { Container } from "@/components/marketing/Container";
import { PageIntro } from "@/components/marketing/PageIntro";
import { PersonBadge } from "@/components/marketing/PersonBadge";
import ContactForm from "@/components/ContactForm";
import { getServiceBySlug } from "@/data/services";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Start a Project | Parker Van Ham",
  description:
    "Tell me about your project. I reply personally with a recommendation and next steps.",
  path: "/contact",
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service: serviceSlug } = await searchParams;
  const service = serviceSlug ? getServiceBySlug(serviceSlug) : undefined;

  return (
    <Container className="py-16 md:py-24">
      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div>
        <PageIntro eyebrow="Contact" title="Let's talk about your project.">
          {service
            ? `Your inquiry will be tagged as ${service.name.toLowerCase()}. Share a bit about your business, the outcome you want, and anything already in place.`
            : "Share what your business does, what you need, and what a successful result looks like. I read every inquiry personally and reply by email."}{" "}
          Every project is scoped individually, so you don&apos;t need a
          budget figured out before reaching out.
        </PageIntro>
        <PersonBadge className="mt-10" />
        </div>
        <ContactForm defaultPurpose={service?.inquiry} />
      </div>
    </Container>
  );
}
