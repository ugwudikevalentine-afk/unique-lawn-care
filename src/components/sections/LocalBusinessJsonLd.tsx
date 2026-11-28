import React from "react";
import { businessConfig } from "@/config/business";

export function LocalBusinessJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: businessConfig.name,
    legalName: businessConfig.legalName,
    telephone: businessConfig.contact.phone,
    email: businessConfig.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: businessConfig.contact.address.street + ", " + businessConfig.contact.address.suite,
      addressLocality: businessConfig.contact.address.city,
      addressRegion: businessConfig.contact.address.state,
      postalCode: businessConfig.contact.address.zip,
      addressCountry: "US",
    },
    areaServed: businessConfig.serviceAreas.primary,
    foundingDate: "2003",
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
