/** Default Open Graph image. */

import { ImageResponse } from "next/og";
import { OgFrame, ogContentType, ogSize } from "@/lib/og-card";
import { SITE_JOB_TITLE, SITE_NAME, SITE_STACK } from "@/lib/site";

export const alt = `${SITE_NAME} — ${SITE_JOB_TITLE}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return new ImageResponse(
    (
      <OgFrame
        eyebrow="parkervanham.com"
        title={SITE_NAME}
        subtitle={SITE_JOB_TITLE}
        tags={[...SITE_STACK]}
      />
    ),
    { ...ogSize },
  );
}
