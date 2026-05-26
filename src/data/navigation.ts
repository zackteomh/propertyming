export interface NavChild {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

export interface CtaLink {
  label: string;
  href: string;
  description: string;
}

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Asset Progression", href: "/services/asset-progression" },
      { label: "Property Investment", href: "/services/investment" },
      { label: "First-Time Buyers", href: "/services/first-time-buyers" },
      { label: "Seller Representation", href: "/services/seller" },
      { label: "Portfolio Review", href: "/services/portfolio-review" },
      { label: "Market Analysis", href: "/services/market-analysis" },
    ],
  },
  { label: "Success Stories", href: "/success-stories" },
  { label: "Content", href: "/content" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export const ctaLinks: CtaLink[] = [
  {
    label: "Free Property Review",
    href: "/cta/free-property-review",
    description:
      "Get a complimentary review of your property’s market position",
  },
  {
    label: "Investment Strategy Call",
    href: "/cta/investment-strategy-call",
    description:
      "Book a session to discuss your property investment approach",
  },
];
