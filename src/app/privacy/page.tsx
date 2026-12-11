/** /privacy — what the site collects when someone inquires or uses the assistant. */

import Link from "next/link";
import { Container } from "@/components/marketing/Container";
import { H1 } from "@/components/ui/H1";
import { H2 } from "@/components/ui/H2";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy Policy | Parker Van Ham",
  description:
    "How this site handles contact-form inquiries, assistant messages, and basic server logs.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <Container className="max-w-3xl py-16 md:py-24">
      <div className="space-y-3">
        <H1>Privacy Policy</H1>
        <p className="text-muted-foreground">Last updated: December 6, 2026</p>
      </div>
      <div className="text-muted-foreground mt-10 space-y-8 text-sm leading-relaxed">
        <section className="space-y-3">
          <H2 className="text-foreground text-2xl sm:text-2xl">Introduction</H2>
          <p>
            This site markets my freelance practice and collects only what I
            need to answer a project inquiry or run the assistant. I do not
            sell personal information.
          </p>
        </section>
        <section className="space-y-3">
          <H2 className="text-foreground text-2xl sm:text-2xl">Information I collect</H2>
          <p>
            Server logs may include your IP address, browser type, pages
            visited, and the time of the visit. Hosting providers keep those
            logs so the site can run and so abuse can be limited.
          </p>
          <p>
            If you use the contact form, I receive the name, email address,
            company, project type, budget range, and message you submit. That
            information is used to reply to you. Messages are delivered by
            email through Resend.
          </p>
          <p>
            The site uses Vercel Web Analytics to count page views and a few
            anonymous events, such as a form being submitted or the assistant
            being opened. It does not use cookies and does not identify you
            personally.
          </p>
          <p>
            If you use the assistant, your question is sent to generate a
            reply from this site&apos;s knowledge base. The conversation is
            stored in your browser so it can continue. Rate limiting may store
            an IP address for a short window. The form and the assistant also
            use bot checks to drop automated spam.
          </p>
        </section>
        <section className="space-y-3">
          <H2 className="text-foreground text-2xl sm:text-2xl">How I use it</H2>
          <ul className="list-disc space-y-2 pl-5">
            <li>To reply to project inquiries</li>
            <li>To operate the assistant and keep it from being abused</li>
            <li>To understand which pages are doing their job</li>
          </ul>
        </section>
        <section className="space-y-3">
          <H2 className="text-foreground text-2xl sm:text-2xl">Sharing</H2>
          <p>
            I do not sell, trade, or rent personal information. Email delivery,
            hosting, rate limiting, and the model that answers the assistant
            are processed by the vendors required to run those features. They
            receive only what the feature needs.
          </p>
        </section>
        <section className="space-y-3">
          <H2 className="text-foreground text-2xl sm:text-2xl">Security</H2>
          <p>
            No method of transmission or storage is perfectly secure. I use
            ordinary commercial safeguards and still cannot guarantee absolute
            security.
          </p>
        </section>
        <section className="space-y-3">
          <H2 className="text-foreground text-2xl sm:text-2xl">Changes</H2>
          <p>
            I may update this policy as the site changes. The date above is the
            latest version. Continued use of the site after a change means you
            have the new policy in front of you.
          </p>
        </section>
        <section className="space-y-3">
          <H2 className="text-foreground text-2xl sm:text-2xl">Contact</H2>
          <p>
            Questions about this policy go through the{" "}
            <Link href="/contact" className="text-primary hover:underline">
              contact form
            </Link>
            .
          </p>
        </section>
      </div>
    </Container>
  );
}
