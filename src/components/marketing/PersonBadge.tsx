/** Headshot with a one-line note that the client works with Parker directly. */

import Image from "next/image";
import me from "@/assets/me.png";
import { cn } from "@/lib/utils";

export function PersonBadge({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      <Image
        src={me}
        alt="Parker Van Ham"
        sizes="56px"
        placeholder="blur"
        className="border-border size-14 rounded-full border object-cover object-top"
      />
      <p className="text-sm leading-snug">
        <span className="text-foreground block font-medium">Parker Van Ham</span>
        <span className="text-muted-foreground">
          You&apos;ll work directly with me, start to finish.
        </span>
      </p>
    </div>
  );
}
