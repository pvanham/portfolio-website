/** /projects — permanent redirect to the work index. */

import { permanentRedirect } from "next/navigation";

export default function ProjectsPage() {
  permanentRedirect("/work");
}
