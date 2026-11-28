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
