import { BusinessConfig } from "@/types/business";

export const businessConfig: BusinessConfig = {
  name: "Oakline Outdoor Co.",
  tagline: "Professional Landscaping for the Triangle",
  description:
    "Full-service residential landscaping in the Raleigh-Durham area. Lawn maintenance, garden beds, planting, and complete landscape transformations.",
  phone: "5551234567",
  phoneDisplay: "(555) 123-4567",
  email: "hello@oaklineoutdoor.example",
  address: null,
  serviceArea: [
    "Raleigh",
    "Durham",
    "Chapel Hill",
    "Cary",
    "Apex",
    "Holly Springs",
    "Morrisville",
    "Wake Forest",
    "Knightdale",
    "Garner",
    "Fuquay-Varina",
    "Clayton",
  ],
  hours: [
    { day: "Monday - Friday", hours: "7:00 AM - 6:00 PM" },
    { day: "Saturday", hours: "8:00 AM - 2:00 PM" },
    { day: "Sunday", hours: "Closed" },
  ],
  socialLinks: [
    { platform: "Facebook", url: "#" },
    { platform: "Instagram", url: "#" },
    { platform: "Nextdoor", url: "#" },
  ],
  seo: {
    defaultTitle: "Oakline Outdoor Co. — Professional Landscaping in Raleigh-Durham",
    titleTemplate: "%s | Oakline Outdoor Co.",
    description:
      "Full-service residential landscaping in the Raleigh-Durham Triangle. Free estimates for lawn care, garden beds, planting, and landscape design.",
    ogImage: "/images/og-image.jpg",
    siteUrl: "https://oaklineoutdoor.example",
  },
};
