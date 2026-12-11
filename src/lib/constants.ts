/** Shared enum values used by both the contact form UI and server-side Zod schema. */

export const CONTACT_PURPOSES = [
  "An automation",
  "Custom software",
  "A mobile app",
  "An AI application",
  "A new website",
  "SEO and search visibility",
  "I'm not sure yet",
] as const;

export const BUDGET_RANGES = [
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "$50,000+",
  "Not sure yet",
] as const;

export type ContactPurpose = (typeof CONTACT_PURPOSES)[number];

export const CONTACT_LIMITS = {
  nameMin: 2,
  name: 100,
  email: 254,
  company: 120,
  messageMin: 10,
  message: 5000,
} as const;
