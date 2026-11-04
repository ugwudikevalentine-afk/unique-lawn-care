export interface BusinessConfig {
  name: string;
  tagline: string;
  description: string;
  phone: string;
  phoneDisplay: string;
  email: string;
  address: string | null;
  serviceArea: string[];
  hours: { day: string; hours: string }[];
  socialLinks: { platform: string; url: string }[];
  seo: {
    defaultTitle: string;
    titleTemplate: string;
    description: string;
    ogImage: string;
    siteUrl: string;
  };
}
