/** Styled h1 heading primitive with class merging. */

import { cn } from "@/lib/utils";

export function H1(props: React.HTMLProps<HTMLHeadingElement>) {
  return (
    <h1
      {...props}
      className={cn(
        "font-display text-4xl leading-[1.08] font-normal tracking-tight text-balance sm:text-5xl",
        props.className,
      )}
    />
  );
}
