/** Custom robot mark for the assistant. Not the stock icon set. */

import { cn } from "@/lib/utils";

export function AssistantMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none", className)}
    >
      <circle cx="12" cy="2.2" r="1.05" fill="currentColor" />
      <path
        d="M12 3.2v2.15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <rect
        x="5.25"
        y="6.75"
        width="13.5"
        height="11"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <rect x="8" y="10.15" width="8" height="2.7" rx="1.15" fill="currentColor" />
      <path
        d="M3.4 11.4v3.2M20.6 11.4v3.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
