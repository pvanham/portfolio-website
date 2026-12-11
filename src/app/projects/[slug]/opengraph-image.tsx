/** Legacy project Open Graph image, kept so old URLs still render a card. */

import { ImageResponse } from "next/og";
import { getProjectBySlug } from "@/data/projects";
import { getWorkProfile } from "@/data/work";
import { OgFrame, ogContentType, ogSize } from "@/lib/og-card";

export const alt = "Case study preview";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const profile = getWorkProfile(slug);
  const title = profile?.cardTitle ?? project?.title ?? "Work";
  const subtitle = profile?.outcome ?? project?.role ?? "Parker Van Ham";

  return new ImageResponse(
    (
      <OgFrame
        eyebrow="parkervanham.com"
        kicker="Work"
        title={title}
        subtitle={subtitle}
        tags={(project?.technologies ?? []).slice(0, 3)}
        titleSize={title.length > 28 ? 52 : 68}
      />
    ),
    { ...ogSize },
  );
}
