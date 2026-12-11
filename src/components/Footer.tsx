/** Site-wide footer with services, wayfinding, and social links. */

import Link from "next/link";
import { Github, Linkedin } from "lucide-react";
import { services } from "@/data/services";
import { GITHUB_URL, LINKEDIN_URL } from "@/lib/site";

const pages = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-border border-t">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-foreground text-2xl tracking-tight">
              Parker Van Ham
            </p>
            <p className="text-muted-foreground mt-3 max-w-sm text-sm leading-relaxed">
              Websites, software, and AI that solve real business problems.
              Based in New Hampshire, working with clients remotely.
            </p>
            <div className="mt-5 flex gap-4">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>
          <nav aria-label="Services" className="flex flex-col gap-2">
            <p className="text-foreground text-sm font-semibold">Services</p>
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="text-muted-foreground hover:text-primary text-sm transition-colors"
              >
                {service.name}
              </Link>
            ))}
          </nav>
          <nav aria-label="Pages" className="flex flex-col gap-2">
            <p className="text-foreground text-sm font-semibold">Pages</p>
            {pages.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-muted-foreground hover:text-primary text-sm transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="border-border mt-12 flex flex-col gap-2 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted-foreground text-sm">
            © {currentYear} Parker Van Ham
          </p>
          <p className="text-muted-foreground text-sm">
            Have a project in mind?{" "}
            <Link href="/contact" className="text-primary hover:underline">
              Get in touch
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
