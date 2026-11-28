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
    excludedDisplay: string[];
  };
  flags: {
    SHOW_INSURED: boolean;
    INSURANCE_STATEMENT: string;
    DEFAULT_SEASON: "fall-winter" | "spring-summer";
  };
}
