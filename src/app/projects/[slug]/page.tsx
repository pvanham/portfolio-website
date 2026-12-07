/** /projects/[slug] — permanent redirect to the canonical case study. */

import { permanentRedirect } from "next/navigation";

export default async function LegacyProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  permanentRedirect(`/work/${slug}`);
}
