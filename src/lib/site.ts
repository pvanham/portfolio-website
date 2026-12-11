/** Canonical site URL, brand copy, and metadata helpers. */

import type { Metadata } from "next";

export const SITE_URL = "https://parkervanham.com";
export const SITE_NAME = "Parker Van Ham";
export const SITE_TITLE =
  "Parker Van Ham — Custom Software, Automation, and AI";
export const SITE_DESCRIPTION =
  "Parker Van Ham builds custom software, automations, and AI tools that take repetitive work off your team, plus websites and SEO that bring customers in. Based in New Hampshire, working with clients remotely.";
export const SITE_JOB_TITLE = "Custom software, automation, and AI";
export const SITE_STACK = ["Automation", "Software", "AI", "Websites"];
export const SITE_LOCATION = "New Hampshire";
export const LINKEDIN_URL =
  "https://www.linkedin.com/in/parker-van-ham-8545ab220";
export const GITHUB_URL = "https://github.com/pvanham";

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
