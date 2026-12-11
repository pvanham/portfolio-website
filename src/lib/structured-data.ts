/** Schema.org graphs shared by the layout and individual pages. */

import type { Faq } from "@/data/faqs";
import {
  GITHUB_URL,
  LINKEDIN_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

const BUSINESS_ID = `${SITE_URL}/#business`;
const PERSON_ID = `${SITE_URL}/#parker`;

export const businessJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": BUSINESS_ID,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      image: `${SITE_URL}/opengraph-image`,
      areaServed: {
        "@type": "Country",
        name: "United States",
      },
      address: {
        "@type": "PostalAddress",
        addressRegion: "NH",
        addressCountry: "US",
      },
      founder: { "@id": PERSON_ID },
      knowsAbout: [
        "Website design",
        "Website development",
        "Search engine optimization",
        "Answer engine optimization",
        "Business process automation",
        "Artificial intelligence applications",
        "Custom software development",
        "Mobile application development",
      ],
      sameAs: [LINKEDIN_URL, GITHUB_URL],
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: SITE_NAME,
      url: SITE_URL,
      jobTitle: "Independent developer",
      worksFor: { "@id": BUSINESS_ID },
      homeLocation: {
        "@type": "Place",
        name: "New Hampshire",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Worcester Polytechnic Institute",
      },
      sameAs: [LINKEDIN_URL, GITHUB_URL],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      publisher: { "@id": BUSINESS_ID },
    },
  ],
};

export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function serviceJsonLd({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${SITE_URL}${path}`,
    provider: { "@id": BUSINESS_ID },
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
  };
}

export function workJsonLd({
  name,
  description,
  path,
  sameAs,
}: {
  name: string;
  description: string;
  path: string;
  sameAs?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name,
    description,
    url: `${SITE_URL}${path}`,
    ...(sameAs ? { sameAs } : {}),
    author: { "@id": PERSON_ID },
    creator: { "@id": PERSON_ID },
  };
}
