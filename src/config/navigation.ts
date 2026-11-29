export interface NavItem {
  label: string;
  href: string;
}

export const navigationConfig: {
  mainNav: NavItem[];
  footerNav: NavItem[];
  actions: {
    call: { label: string; href: string };
    quote: { label: string; href: string };
  };
} = {
  mainNav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Tree Experts", href: "/services#tree-removal" },
    { label: "Projects", href: "/projects" },
    { label: "Careers", href: "/careers" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  footerNav: [
    { label: "Services", href: "/services" },
    { label: "Tree Removal Division", href: "/services#tree-removal" },
    { label: "Landscaping & Hardscaping", href: "/services#landscaping-hardscaping" },
    { label: "Snow & Ice Management", href: "/services#snow-ice-management" },
    { label: "Projects Gallery", href: "/projects" },
    { label: "Join Our Crew", href: "/careers" },
    { label: "About Us", href: "/about" },
    { label: "Request an Estimate", href: "/contact" },
  ],
  actions: {
    call: {
      label: "586-709-2312",
      href: "tel:5867092312",
    },
    quote: {
      label: "Get an Estimate",
      href: "/contact",
    },
  },
};
