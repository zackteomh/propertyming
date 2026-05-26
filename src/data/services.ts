export interface Service {
  id: number;
  slug: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export const servicesData: Service[] = [
  {
    id: 1,
    slug: "asset-progression",
    title: "Asset Progression",
    description:
      "Strategic guidance for homeowners looking to progress from HDB to private property. We analyse your current equity position, CPF balances, and market timing to map out a realistic upgrading pathway tailored to your financial situation.",
    icon: "🏗️",
    features: [
      "HDB-to-condo upgrading roadmap",
      "Equity and CPF usage analysis",
      "Market timing evaluation",
      "Loan eligibility assessment (TDSR / MSR)",
      "Contra and deferred payment strategies",
      "Step-by-step upgrade timeline planning",
    ],
  },
  {
    id: 2,
    slug: "investment",
    title: "Property Investment",
    description:
      "Data-informed property investment advisory for buyers seeking rental yield or capital appreciation. We evaluate districts, tenure, entry price quantum, and projected rental demand to help you make well-considered decisions.",
    icon: "📊",
    features: [
      "District-level rental yield comparison",
      "Capital appreciation trend analysis",
      "New launch vs resale evaluation",
      "Freehold vs leasehold considerations",
      "Additional Buyer Stamp Duty (ABSD) planning",
      "Portfolio diversification guidance",
    ],
  },
  {
    id: 3,
    slug: "first-time-buyers",
    title: "First-Time Buyers",
    description:
      "Comprehensive support for first-time buyers navigating Singapore's property landscape. From understanding BTO vs resale HDB vs EC to securing financing, we walk you through every step of your first purchase.",
    icon: "🏡",
    features: [
      "BTO vs resale HDB comparison",
      "Executive Condominium (EC) eligibility review",
      "HDB loan vs bank loan analysis",
      "CPF housing grant eligibility check",
      "Budget and affordability planning",
      "Option-to-Purchase (OTP) process walkthrough",
    ],
  },
  {
    id: 4,
    slug: "seller",
    title: "Seller Representation",
    description:
      "Professional marketing and negotiation services to help sellers achieve favourable outcomes. We handle pricing strategy, home staging recommendations, professional photography, and buyer negotiations.",
    icon: "🤝",
    features: [
      "Comparative market analysis for pricing",
      "Professional photography and virtual tours",
      "Home staging consultation",
      "Targeted marketing across property portals",
      "Buyer qualification and viewing management",
      "Negotiation and closing support",
    ],
  },
  {
    id: 5,
    slug: "portfolio-review",
    title: "Portfolio Review",
    description:
      "Periodic review of your existing property holdings to assess performance, identify risks, and uncover opportunities. Ideal for multi-property owners wanting to optimise their real estate portfolio.",
    icon: "📋",
    features: [
      "Current property valuation assessment",
      "Rental yield performance review",
      "Mortgage refinancing opportunities",
      "Lease decay impact analysis",
      "Divestment timing recommendations",
      "Tax and regulatory impact overview",
    ],
  },
  {
    id: 6,
    slug: "market-analysis",
    title: "Market Analysis",
    description:
      "Detailed market research and data analysis for clients who want a deeper understanding of Singapore's property market before making decisions. We compile URA transaction data, supply pipelines, and economic indicators.",
    icon: "🔍",
    features: [
      "URA transaction data analysis",
      "Upcoming supply pipeline tracking",
      "District-level price trend reports",
      "Government policy impact assessment",
      "Macro-economic indicator review",
      "Quarterly market outlook briefings",
    ],
  },
];
