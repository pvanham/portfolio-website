/** Native disclosure list. Content stays in the HTML for search and assistive tech. */

import type { Faq } from "@/data/faqs";

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="border-border divide-border divide-y border-y">
      {faqs.map((faq) => (
        <details key={faq.question} className="group py-5">
          <summary className="text-foreground flex cursor-pointer list-none items-start justify-between gap-6 text-base font-medium [&::-webkit-details-marker]:hidden">
            {faq.question}
            <span
              aria-hidden="true"
              className="text-primary mt-0.5 font-mono text-lg leading-none transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="text-muted-foreground mt-3 max-w-2xl text-sm leading-relaxed">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
