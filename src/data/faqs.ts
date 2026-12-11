/** Questions shown on the homepage and emitted as FAQ structured data. */

export interface Faq {
  question: string;
  answer: string;
}

export const homeFaqs: Faq[] = [
  {
    question: "How much does a project cost?",
    answer:
      "Every project is scoped individually, because a landing page and a private AI system are very different investments. Share your goals and any budget range you have in mind, and I'll follow up with a recommendation and a clear next step.",
  },
  {
    question: "What kinds of tasks can be automated?",
    answer:
      "Anything repetitive and rule-based is a good candidate: copying data between systems, sending follow-ups, generating quotes or reports, checking a site or inbox on a schedule, or acting the moment a deadline opens. If you can describe the steps, I can usually tell you quickly whether automating them is worth it.",
  },
  {
    question: "Who do you work with?",
    answer:
      "Businesses that need a website, better search visibility, automation, an AI application, custom software, or a mobile app. If you're not sure which of these your project falls under, that's fine. Describe the problem and I'll help you figure out the right approach.",
  },
  {
    question: "Do you work with clients outside New Hampshire?",
    answer:
      "Yes. I'm based in New Hampshire and work with clients anywhere, communicating by email and video call throughout the project.",
  },
  {
    question: "What is the difference between local and cloud AI?",
    answer:
      "Cloud AI runs on hosted infrastructure and suits tools people use online, like an assistant on your website or an agent inside your product. Local or private AI runs on your own machines or environment, which matters when sensitive data, the model, or the workflow must stay under your control. I build both and will recommend the right fit based on your data and requirements.",
  },
  {
    question: "Can you guarantee first-page Google rankings?",
    answer:
      "No one can honestly guarantee rankings. What I deliver is the technical and content foundation that search engines and AI answer engines reward: clean structure, fast pages, accurate metadata and structured data, and content that answers your customers' real questions.",
  },
  {
    question: "How does a project start?",
    answer:
      "Send a short note through the contact form with what your business does, what you need, and what success looks like. I'll reply personally by email. If you're still exploring, the assistant on this site can help you figure out which service fits.",
  },
];
