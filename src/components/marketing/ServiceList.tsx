/** Services grouped by the problem they solve, each row linking to its service page. */

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ServiceIcon } from "@/components/marketing/ServiceIcon";
import { serviceGroups, services } from "@/data/services";

export function ServiceList() {
  return (
    <div className="border-border divide-border divide-y border-y">
      {serviceGroups.map((group) => (
        <section
          key={group.id}
          aria-labelledby={`service-group-${group.id}`}
          className="grid gap-6 py-10 md:grid-cols-[minmax(0,17rem)_1fr] md:gap-12"
        >
          <div>
            <h3
              id={`service-group-${group.id}`}
              className="font-display text-foreground text-2xl tracking-tight sm:text-3xl"
            >
              {group.title}
            </h3>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
              {group.summary}
            </p>
          </div>
          <ul className="space-y-2">
            {services
              .filter((service) => service.group === group.id)
              .map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group hover:border-border hover:bg-card/60 focus-visible:ring-ring -mx-3 flex items-start gap-4 rounded-xl border border-transparent p-3 transition-colors focus-visible:ring-2 focus-visible:outline-none"
                  >
                    <ServiceIcon slug={service.slug} />
                    <span className="min-w-0 flex-1">
                      <span className="text-foreground group-hover:text-primary block text-lg font-medium transition-colors">
                        {service.name}
                      </span>
                      <span className="text-muted-foreground mt-1 block text-sm leading-relaxed">
                        {service.summary}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="text-muted-foreground group-hover:text-primary mt-1 h-5 w-5 shrink-0 transition-colors"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
