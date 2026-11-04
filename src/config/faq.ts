export interface FaqItem {
  question: string;
  answer: string;
  page: "services" | "contact" | "both";
}

export const faqItems: FaqItem[] = [
  {
    question: "Do you offer free estimates?",
    answer:
      "Yes. We provide free, no-obligation estimates for all services. Fill out our estimate request form or call us, and we'll schedule a time to visit your property and discuss your project.",
    page: "both",
  },
  {
    question: "How does pricing work?",
    answer:
      "Pricing depends on the scope of work, property size, and service frequency. Lawn maintenance is typically quoted on a per-visit basis, while larger projects are estimated after an on-site consultation. We provide clear, upfront quotes with no hidden fees.",
    page: "services",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We serve the Raleigh-Durham Triangle area, including Raleigh, Durham, Chapel Hill, Cary, Apex, Holly Springs, Morrisville, Wake Forest, Knightdale, Garner, Fuquay-Varina, and Clayton. If you're nearby and unsure, just reach out — we're happy to confirm.",
    page: "both",
  },
  {
    question: "How quickly can you start?",
    answer:
      "For lawn maintenance, we can typically begin within one to two weeks. Larger landscape projects may require additional scheduling time depending on scope and season. We'll give you a clear timeline during the estimate process.",
    page: "services",
  },
  {
    question: "Do I need to be home during the work?",
    answer:
      "No. Most of our services can be completed while you're away. We just need access to the areas being serviced. For initial consultations and larger projects, we prefer to meet you on-site to discuss your vision.",
    page: "services",
  },
  {
    question: "What happens after I submit a request?",
    answer:
      "We'll review your information and reach out within one business day to discuss your project. If an on-site visit is needed, we'll schedule a convenient time. There's no pressure and no obligation at any stage.",
    page: "contact",
  },
  {
    question: "Is the estimate really free?",
    answer:
      "Absolutely. There's no cost and no obligation for any estimate we provide. We believe in earning your business through transparent pricing and quality work, not high-pressure sales.",
    page: "contact",
  },
  {
    question: "How soon can you come out for a consultation?",
    answer:
      "We typically schedule on-site consultations within 3 to 5 business days of your initial request. During peak spring and summer seasons, it may take slightly longer, but we'll keep you informed.",
    page: "contact",
  },
  {
    question: "What should I have ready for the consultation?",
    answer:
      "Just a general idea of what you'd like done and any specific concerns about your property. We'll handle the assessment and recommendations. If you have inspiration photos or a budget range in mind, those are helpful but not required.",
    page: "contact",
  },
];
