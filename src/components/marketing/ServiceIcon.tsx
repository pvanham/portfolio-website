/** Line icon for a service, keyed by slug. */

import {
  Globe,
  LayoutDashboard,
  Search,
  Smartphone,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const icons: Record<string, LucideIcon> = {
  automations: Workflow,
  software: LayoutDashboard,
  mobile: Smartphone,
  ai: Sparkles,
  websites: Globe,
  seo: Search,
};

export function ServiceIcon({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  const Icon = icons[slug] ?? Workflow;
  return (
    <span
      aria-hidden="true"
      className={cn(
        "border-border bg-card text-foreground/80 group-hover:text-primary inline-flex size-11 shrink-0 items-center justify-center rounded-xl border transition-colors",
        className,
      )}
    >
      <Icon className="size-5" strokeWidth={1.5} />
    </span>
  );
}
