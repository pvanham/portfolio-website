/** Small uppercase label above a heading. Kept neutral so amber stays reserved for actions. */

import { cn } from "@/lib/utils";

export function Eyebrow({
  className,
  children,
  ...props
}: React.HTMLProps<HTMLParagraphElement>) {
  return (
    <p
      className={cn(
        "text-muted-foreground text-xs font-semibold tracking-[0.18em] uppercase",
        className,
      )}
      {...props}
    >
      {children}
    </p>
  );
}
