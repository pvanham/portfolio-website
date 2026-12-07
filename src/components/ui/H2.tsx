/** Styled h2 heading primitive with class merging. */

import { cn } from "@/lib/utils";

export function H2(props: React.HTMLProps<HTMLHeadingElement>) {
  return (
    <h2
      {...props}
      className={cn(
        "font-display text-3xl leading-tight font-normal tracking-tight text-balance sm:text-4xl",
        props.className,
      )}
    />
  );
}
