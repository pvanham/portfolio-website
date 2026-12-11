/** /skills — permanent redirect. The practice is organized by services now. */

import { permanentRedirect } from "next/navigation";

export default function SkillsPage() {
  permanentRedirect("/services");
}
