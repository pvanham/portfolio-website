/** Eyebrow, title, and lede shared by interior pages. */

import { Eyebrow } from "@/components/ui/Eyebrow";
import { H1 } from "@/components/ui/H1";

export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <header className="max-w-3xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <H1 className="mt-4">{title}</H1>
      <div className="text-muted-foreground mt-5 max-w-2xl text-lg leading-relaxed">
        {children}
      </div>
    </header>
  );
}
