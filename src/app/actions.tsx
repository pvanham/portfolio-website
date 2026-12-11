"use server";

/** Server action for the contact form — validates input, applies spam/rate-limit checks, and sends via Resend. */

import { z } from "zod";
import { headers } from "next/headers";
import { checkBotId } from "botid/server";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { Resend } from "resend";
import ContactEmail from "@/components/email/ContactEmail";
import {
  BUDGET_RANGES,
  CONTACT_LIMITS,
  CONTACT_PURPOSES,
} from "@/lib/constants";

let _resend: Resend | null = null;

function getResend(): Resend {
  if (!_resend) {
    _resend = new Resend(process.env.RESEND_API_KEY);
  }
  return _resend;
}

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(CONTACT_LIMITS.nameMin, "Please enter your name.")
    .max(CONTACT_LIMITS.name, "Name is too long."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(CONTACT_LIMITS.email, "Email address is too long."),
  company: z
    .string()
    .trim()
    .max(CONTACT_LIMITS.company, "Company name is too long."),
  purpose: z.enum(CONTACT_PURPOSES, {
    errorMap: () => ({ message: "Please choose the closest fit." }),
  }),
  budget: z.enum(BUDGET_RANGES).or(z.literal("")).optional(),
  message: z
    .string()
    .trim()
    .min(
      CONTACT_LIMITS.messageMin,
      "Please add a few more details about your project.",
    )
    .max(
      CONTACT_LIMITS.message,
      "Please keep project details under 5,000 characters.",
    ),
});

export type FormState = {
  status?: "success";
  message: string;
  fields?: Record<string, string>;
  issues?: string[];
  fieldErrors?: Partial<
    Record<
      "name" | "email" | "company" | "purpose" | "budget" | "message",
      string
    >
  >;
};

// Bot and spam paths return this too, so they get no signal that they were filtered.
const SUCCESS_STATE: FormState = {
  status: "success",
  message: "Thanks — your message was sent. I'll be in touch by email.",
};

// ── Spam-detection helpers ──────────────────────────────────────────

const SPAM_KEYWORDS = [
  "rank your website",
  "rank your site",
  "first page of google",
  "page 1 of google",
  "top of google",
  "google ranking",
  "link building",
  "backlink",
  "buy traffic",
  "web traffic",
  "guaranteed traffic",
  "boost your traffic",
  "marketing agency",
  "social media marketing",
  "smm service",
  "email marketing service",
  "email blast",
  "bulk email",
  "guaranteed leads",
  "crypto invest",
  "bitcoin invest",
  "forex trading",
  "binary option",
  "casino",
  "gambling",
  "cheap web design",
  "affordable web design",
  "website redesign offer",
  "we noticed your website",
  "i visited your website",
  "i came across your site",
  "i found your site",
  "we can help your business",
  "grow your business online",
  "increase your sales",
  "increase your revenue",
  "boost your online presence",
  "virtual assistant service",
  "outsource",
  "offshore team",
  "white label",
  "unsubscribe",
  "opt out",
  "click here to stop",
  "remove from list",
];

function isSpamContent(context: string, message: string): boolean {
  const combined = `${context} ${message}`.toLowerCase();
  return SPAM_KEYWORDS.some((keyword) => combined.includes(keyword));
}

const MIN_SUBMIT_TIME_MS = 3_000;

let _ratelimit: Ratelimit | null = null;

function getRatelimit(): Ratelimit {
  if (!_ratelimit) {
    _ratelimit = new Ratelimit({
      redis: Redis.fromEnv(),
      limiter: Ratelimit.slidingWindow(3, "10 m"),
      prefix: "contact",
    });
  }
  return _ratelimit;
}

// ── Main action ─────────────────────────────────────────────────────

export async function sendContactEmail(
  prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const fields = Object.fromEntries(formData.entries()) as Record<
    string,
    string
  >;

  // 1. Vercel BotID — invisible challenge; silently succeed so bots get no signal
  const verification = await checkBotId();
  if (verification.isBot) {
    return SUCCESS_STATE;
  }

  // 2. Honeypot — bots fill this hidden field, real users never see it
  if (fields.website) {
    return SUCCESS_STATE;
  }

  // 3. Timing check — real humans take more than 3 seconds to fill a form
  const elapsed = Number(fields._timing ?? 0);
  if (elapsed > 0 && elapsed < MIN_SUBMIT_TIME_MS) {
    return SUCCESS_STATE;
  }

  // 4. Schema validation
  const result = contactSchema.safeParse(fields);

  if (!result.success) {
    const fieldErrors: FormState["fieldErrors"] = {};
    for (const issue of result.error.issues) {
      const key = issue.path[0];
      if (
        (key === "name" ||
          key === "email" ||
          key === "company" ||
          key === "purpose" ||
          key === "budget" ||
          key === "message") &&
        !fieldErrors[key]
      ) {
        fieldErrors[key] = issue.message;
      }
    }
    return {
      message: "Please correct the highlighted fields.",
      issues: result.error.issues.map((issue) => issue.message),
      fieldErrors,
      fields,
    };
  }

  const { name, email, company, purpose, budget, message } = result.data;

  // 5. Upstash sliding-window rate limit (per IP, 3 submissions / 10 min).
  // Runs after validation so a visitor fixing a typo doesn't use up attempts.
  const hdrs = await headers();
  const ip =
    hdrs.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    hdrs.get("x-real-ip") ??
    "unknown";
  try {
    const { success } = await getRatelimit().limit(ip);
    if (!success) {
      return {
        message:
          "You've sent too many messages recently. Please try again later.",
      };
    }
  } catch (e) {
    console.error("Contact rate limit error:", e);
  }

  // 6. Keyword-based spam filter
  if (isSpamContent(company, message)) {
    console.warn(`Spam blocked from ${email} (${purpose})`);
    return SUCCESS_STATE;
  }

  try {
    const { error } = await getResend().emails.send({
      from: "Studio Inquiry <onboarding@resend.dev>",
      to: ["parkervanham@gmail.com"],
      subject: `[${purpose}] ${company || name}`,
      replyTo: email,
      react: (
        <ContactEmail
          name={name}
          email={email}
          company={company}
          purpose={purpose}
          budget={budget ?? ""}
          message={message}
        />
      ),
    });

    if (error) {
      console.error("Resend error:", error);
      return { message: "Something went wrong sending your message. Please try again in a few minutes." };
    }

    return SUCCESS_STATE;
  } catch (e) {
    console.error("Catch error:", e);
    return { message: "An unexpected error occurred. Please try again." };
  }
}
