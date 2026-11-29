import React from "react";
import { businessConfig } from "@/config/business";

export function LocalBusinessJsonLd() {
  // Strict compliance: No insurance, licensing, bonding, star ratings, or reviews
  const schema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: businessConfig.name,
    legalName: businessConfig.legalName,
    alternateName: businessConfig.dbaDivisions.tree.name,
    description: "Professional high-risk tree removal, custom landscaping, and winter snow management in Shelby Township, Washington Township, Rochester, and Rochester Hills.",
    telephone: businessConfig.contact.phone,
    email: businessConfig.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${businessConfig.contact.address.street}, ${businessConfig.contact.address.suite}`,
      addressLocality: businessConfig.contact.address.city,
      addressRegion: businessConfig.contact.address.state,
      postalCode: businessConfig.contact.address.zip,
      addressCountry: "US",
    },
    areaServed: businessConfig.serviceAreas.primary.map((area) => ({
      "@type": "AdministrativeArea",
      name: area,
    })),
    foundingDate: `${businessConfig.foundedYear}`,
    sameAs: [
      businessConfig.social.googleReviewsUrl,
      businessConfig.social.facebookUrl,
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
