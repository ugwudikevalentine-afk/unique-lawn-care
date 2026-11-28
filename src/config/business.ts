export interface BusinessConfig {
  name: string;
  legalName: string;
  foundedYear: number;
  yearsInBusiness: string;
  dbaDivisions: {
    tree: {
      name: string;
      tagline: string;
      active: boolean;
      description: string;
    };
    /*
    Future Divisions (Kept in config per specification, not displayed):
    pools: {
      name: "Unique Pools & Spas",
      active: false,
    },
    decks: {
      name: "Unique Deck Specialists",
      active: false,
    },
    */
  };
  contact: {
    phone: string;
    phoneRaw: string;
    smsLink: string;
    telLink: string;
    email: string;
    address: {
      street: string;
      suite: string;
      city: string;
      state: string;
      zip: string;
      formatted: string;
      googleMapsUrl: string;
    };
    hours: string;
    emergency: string;
  };
  social: {
    googleReviewsUrl: string;
    facebookUrl: string;
  };
  serviceAreas: {
    primary: string[];
    excludedDisplay: string[];
  };
  flags: {
    SHOW_PREVIEW_BANNER: boolean;
    PREVIEW_BANNER_TEXT: string;
    SHOW_INSURED: boolean;
    INSURANCE_STATEMENT: string;
    DEFAULT_SEASON: "fall-winter" | "spring-summer";
  };
}

export const businessConfig: BusinessConfig = {
  name: "Unique Lawn Care LLC",
  legalName: "Unique Lawn Care LLC",
  foundedYear: 2003,
  yearsInBusiness: "22+",
  dbaDivisions: {
    tree: {
      name: "Unique Tree Experts",
      tagline: "High-Risk Tree Removal & Precision Tree Care",
      active: true,
      description: "Dedicated tree division of Unique Lawn Care LLC handling high-risk tree removal, pruning, and emergency storm response.",
    },
  },
  contact: {
    phone: "586-709-2312",
    phoneRaw: "5867092312",
    smsLink: "sms:5867092312",
    telLink: "tel:5867092312",
    email: "Uniquelawncare@yahoo.com",
    address: {
      street: "52188 Van Dyke Ave",
      suite: "Suite 111",
      city: "Shelby Twp",
      state: "MI",
      zip: "48316",
      formatted: "52188 Van Dyke Ave, Suite 111, Shelby Twp, MI 48316",
      googleMapsUrl: "https://maps.google.com/?q=52188+Van+Dyke+Ave+Suite+111+Shelby+Twp+MI+48316",
    },
    hours: "Call or text for a free estimate",
    emergency: "24/7 emergency tree and storm response",
  },
  social: {
    googleReviewsUrl: "https://www.google.com/search?q=Unique+Lawn+Care+LLC+Shelby+Twp+MI", // [GOOGLE_REVIEWS_URL] placeholder
    facebookUrl: "https://www.facebook.com/search/top?q=Unique%20Lawn%20Care%20LLC",       // [FACEBOOK_URL] placeholder
  },
  serviceAreas: {
    primary: [
      "Shelby Township",
      "Washington Township",
      "Rochester",
      "Rochester Hills",
      "Surrounding Macomb & Oakland County Communities",
    ],
    excludedDisplay: ["Troy", "Birmingham", "Bloomfield Hills"],
  },
  flags: {
    SHOW_PREVIEW_BANNER: true,
    PREVIEW_BANNER_TEXT: "Website preview. Not final.",
    SHOW_INSURED: false, // Strict requirement: Leave false until certificate of insurance is verified
    INSURANCE_STATEMENT: "",
    DEFAULT_SEASON: "fall-winter",
  },
};
