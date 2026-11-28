export interface FAQItem {
  question: string;
  answer: string;
}
export type FaqItem = FAQItem;

export const faqConfig: FAQItem[] = [
  {
    question: "How do I get an estimate for tree removal or landscaping?",
    answer: "You can call or text us directly at 586-709-2312 or submit our online estimate form. We provide prompt, clear, free estimates across Shelby Township and surrounding communities.",
  },
  {
    question: "Do you provide emergency tree removal services?",
    answer: "Yes. Our tree division, Unique Tree Experts, provides 24/7 emergency response for fallen trees, hazardous hanging branches, and storm damage threatening structures or driveways.",
  },
  {
    question: "What communities do you service?",
    answer: "We primarily serve Shelby Township, Washington Township, Rochester, Rochester Hills, and surrounding communities in Macomb and Oakland County.",
  },
  {
    question: "How long has Unique Lawn Care LLC been in business?",
    answer: "Unique Lawn Care LLC has been proudly serving local homeowners and businesses since 2003—celebrating over 22 years of continuous local service.",
  },
  {
    question: "Are you hiring crew members?",
    answer: "Yes, we are hiring seasonal crew members and year-round / on-call equipment operators. Visit our Careers page or call 586-709-2312 to apply.",
  },
];

export const faqs = faqConfig;
