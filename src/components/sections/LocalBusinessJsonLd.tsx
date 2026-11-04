import { businessConfig } from "@/config/business";

export function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LandscapingBusiness",
    name: businessConfig.name,
    description: businessConfig.description,
    telephone: `+1${businessConfig.phone}`,
    email: businessConfig.email,
    areaServed: businessConfig.serviceArea.map((city) => ({
      "@type": "City",
      name: city,
    })),
    address: {
      "@type": "PostalAddress",
      addressRegion: "NC",
      addressCountry: "US",
      addressLocality: "Raleigh",
    },
    openingHoursSpecification: businessConfig.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.day.includes("Monday")
        ? ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]
        : h.day.includes("Saturday")
          ? ["Saturday"]
          : ["Sunday"],
      opens: h.hours === "Closed" ? "" : h.hours.split(" - ")[0],
      closes: h.hours === "Closed" ? "" : h.hours.split(" - ")[1],
    })),
    priceRange: "$$",
    url: businessConfig.seo.siteUrl,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}