export interface NavItem {
  label: string;
  href: string;
  cta?: boolean;
}

export const mainNavigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Free Estimate", href: "/contact", cta: true },
];