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
    pools: {
      name: string;
      active: boolean;
    };
    decks: {
      name: string;
      active: boolean;
    };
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
    // NOTE FOR CLIENT: Per client request, excluded from display: "Troy", "Birmingham", "Bloomfield Hills"
    excludedDisplay: string[];
  };
  flags: {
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
      tagline: "Professional & High-Risk Tree Removal Specialists",
      active: true,
      description: "Dedicated tree division of Unique Lawn Care LLC handling high-risk tree removal, pruning, and emergency storm response.",
    },
    pools: {
      name: "Unique Pools & Spas",
      active: false, // Config ready for future division launch
    },
    decks: {
      name: "Unique Deck Specialists",
      active: false, // Config ready for future division launch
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
    emergency: "24/7 emergency tree and snow/ice service",
  },
  social: {
    googleReviewsUrl: "https://www.google.com/search?q=Unique+Lawn+Care+LLC+Shelby+Twp+MI",
    facebookUrl: "https://www.facebook.com/search/top?q=Unique%20Lawn%20Care%20LLC",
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
    SHOW_INSURED: false, // Set to true when client approves license/insurance display
    INSURANCE_STATEMENT: "Unique Lawn Care LLC is insured for tree removal, including high-risk removal.",
    DEFAULT_SEASON: "fall-winter",
  },
};
