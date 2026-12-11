"use client";

/** Project inquiry form. BotID, honeypot, and timing checks run in the server action. */

import { useActionState, useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { track } from "@vercel/analytics";
import { CheckCircle2, Loader2 } from "lucide-react";
import { sendContactEmail, type FormState } from "@/app/actions";
import {
  BUDGET_RANGES,
  CONTACT_LIMITS,
  CONTACT_PURPOSES,
  type ContactPurpose,
} from "@/lib/constants";

const initialState: FormState = {
  message: "",
};

const fieldClass =
  "border-input bg-background text-foreground focus:border-primary focus:ring-primary mt-1.5 block w-full rounded-lg border px-3 py-2.5 text-sm shadow-sm";

const labelClass = "text-foreground block text-sm font-medium";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring inline-flex w-full items-center justify-center rounded-full px-6 py-3 text-sm font-semibold focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
    >
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Sending
        </>
      ) : (
        "Send inquiry"
      )}
    </button>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="text-destructive mt-1 text-sm">
      {message}
    </p>
  );
}

export default function ContactForm({
  defaultPurpose,
}: {
  defaultPurpose?: ContactPurpose;
}) {
  const [state, formAction] = useActionState(sendContactEmail, initialState);
  const [dismissed, setDismissed] = useState<FormState | null>(null);
  const loadedAtRef = useRef<number>(0);
  const showSuccess = state.status === "success" && dismissed !== state;

  useEffect(() => {
    loadedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (state.status === "success") track("contact_submitted");
  }, [state]);

  const handleSubmit = (formData: FormData) => {
    const elapsed = Date.now() - loadedAtRef.current;
    formData.set("_timing", String(elapsed));
    formAction(formData);
  };

  if (showSuccess) {
    return (
      <div
        role="status"
        className="border-border bg-card rounded-2xl border p-8 text-center shadow-sm"
      >
        <CheckCircle2
          className="text-primary mx-auto h-10 w-10"
          strokeWidth={1.5}
          aria-hidden="true"
        />
        <h3 className="font-display mt-4 text-3xl tracking-tight">
          Thanks, your inquiry is in.
        </h3>
        <p className="text-muted-foreground mx-auto mt-3 max-w-sm text-sm leading-relaxed">
          I&apos;ll read it personally and reply by email with my thoughts on
          the project and a suggested next step. Keep an eye on your inbox,
          and check spam just in case.
        </p>
        <button
          type="button"
          onClick={() => {
            loadedAtRef.current = Date.now();
            setDismissed(state);
          }}
          className="text-primary mt-6 text-sm font-semibold hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  const errors = state.fieldErrors;

  return (
    <form
      action={handleSubmit}
      className="border-border bg-card space-y-5 rounded-2xl border p-6 shadow-sm"
    >
      <div
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
        aria-hidden="true"
      >
        <label htmlFor="website">Website</label>
        <input
          type="text"
          name="website"
          id="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Name
          </label>
          <input
            type="text"
            name="name"
            id="name"
            required
            minLength={CONTACT_LIMITS.nameMin}
            maxLength={CONTACT_LIMITS.name}
            autoComplete="name"
            placeholder="Your name"
            defaultValue={state.fields?.name}
            aria-invalid={Boolean(errors?.name)}
            aria-describedby={errors?.name ? "name-error" : undefined}
            className={fieldClass}
          />
          <FieldError id="name-error" message={errors?.name} />
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input
            type="email"
            name="email"
            id="email"
            required
            maxLength={CONTACT_LIMITS.email}
            autoComplete="email"
            placeholder="you@company.com"
            defaultValue={state.fields?.email}
            aria-invalid={Boolean(errors?.email)}
            aria-describedby={errors?.email ? "email-error" : undefined}
            className={fieldClass}
          />
          <FieldError id="email-error" message={errors?.email} />
        </div>
      </div>

      <div>
        <label htmlFor="company" className={labelClass}>
          Company <span className="text-muted-foreground font-normal">(optional)</span>
        </label>
        <input
          type="text"
          name="company"
          id="company"
          maxLength={CONTACT_LIMITS.company}
          autoComplete="organization"
          placeholder="The business this is for"
          defaultValue={state.fields?.company}
          aria-invalid={Boolean(errors?.company)}
          aria-describedby={errors?.company ? "company-error" : undefined}
          className={fieldClass}
        />
        <FieldError id="company-error" message={errors?.company} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="purpose" className={labelClass}>
            What do you need?
          </label>
          <select
            name="purpose"
            id="purpose"
            required
            defaultValue={state.fields?.purpose ?? defaultPurpose ?? ""}
            aria-invalid={Boolean(errors?.purpose)}
            aria-describedby={errors?.purpose ? "purpose-error" : undefined}
            className={fieldClass}
          >
            <option value="" disabled>
              Choose the closest fit
            </option>
            {CONTACT_PURPOSES.map((purpose) => (
              <option key={purpose} value={purpose}>
                {purpose}
              </option>
            ))}
          </select>
          <FieldError id="purpose-error" message={errors?.purpose} />
        </div>

        <div>
          <label htmlFor="budget" className={labelClass}>
            Budget <span className="text-muted-foreground font-normal">(optional)</span>
          </label>
          <select
            name="budget"
            id="budget"
            defaultValue={state.fields?.budget ?? ""}
            aria-invalid={Boolean(errors?.budget)}
            aria-describedby={errors?.budget ? "budget-error" : undefined}
            className={fieldClass}
          >
            <option value="">Prefer not to say</option>
            {BUDGET_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
          <FieldError id="budget-error" message={errors?.budget} />
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Project details
        </label>
        <textarea
          name="message"
          id="message"
          rows={5}
          required
          minLength={CONTACT_LIMITS.messageMin}
          maxLength={CONTACT_LIMITS.message}
          placeholder="What your business does, the problem you want solved, and what a good result looks like."
          defaultValue={state.fields?.message}
          aria-invalid={Boolean(errors?.message)}
          aria-describedby={errors?.message ? "message-error" : undefined}
          className={fieldClass}
        />
        <FieldError id="message-error" message={errors?.message} />
      </div>

      <SubmitButton />
      <p className="text-muted-foreground text-center text-xs leading-relaxed">
        I read and reply to every inquiry personally.
      </p>

      <div role="alert" aria-live="polite">
        {state.message && state.status !== "success" && (
          <p className="text-destructive text-center text-sm">
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}
