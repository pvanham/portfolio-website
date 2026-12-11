/** Phone bezel for portrait app screenshots, staged so the device rises from the frame's bottom edge. */

import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/utils";

interface PhoneStageProps {
  className?: string;
  children: React.ReactNode;
}

/**
 * Backdrop that fills a positioned parent. Phones run past the bottom edge, so
 * the device layer fades out there instead of ending at a hard crop line.
 */
export function PhoneStage({ className, children }: PhoneStageProps) {
  return (
    <div className={cn("bg-muted absolute inset-0 overflow-hidden", className)}>
      <div
        aria-hidden="true"
        className="from-primary/25 absolute inset-0 bg-radial-[at_50%_0%] to-transparent to-70%"
      />
      <div className="absolute inset-0 mask-b-from-60%">{children}</div>
    </div>
  );
}

interface PhoneFrameProps {
  src: StaticImageData;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}

/** Width comes from `className`; bezel and radius scale with it via container units. */
export function PhoneFrame({
  src,
  alt,
  sizes,
  priority = false,
  className,
}: PhoneFrameProps) {
  return (
    <div className={cn("@container", className)}>
      <div className="border-border bg-background rounded-t-[13cqw] border border-b-0 p-[3cqw] pb-0 shadow-2xl shadow-black/60">
        <div className="overflow-hidden rounded-t-[10cqw]">
          <Image
            src={src}
            alt={alt}
            sizes={sizes}
            placeholder="blur"
            priority={priority}
            className="block h-auto w-full"
          />
        </div>
      </div>
    </div>
  );
}
