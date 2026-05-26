export interface InsightGuide {
  id: number;
  title: string;
  description: string;
  topics: string[];
  icon: string;
  slug: string;
  readTime: string;
}

export const insightGuides: InsightGuide[] = [
  {
    id: 1,
    title: "CPF for Property: What You Can and Cannot Use",
    description:
      "A practical breakdown of how CPF Ordinary Account funds can be used for property purchases in Singapore — including withdrawal limits, accrued interest obligations, the Valuation Limit, and differences between HDB and private property rules.",
    topics: [
      "CPF OA withdrawal limits for property",
      "Accrued interest and what it means when you sell",
      "Valuation Limit vs purchase price",
      "CPF usage for HDB vs private property",
      "Topping up CPF after a property sale",
      "Impact on retirement adequacy (Basic Retirement Sum)",
    ],
    icon: "🏦",
    slug: "cpf-for-property",
    readTime: "12 min read",
  },
  {
    id: 2,
    title: "Stamp Duty in Singapore: BSD, ABSD, and SSD Explained",
    description:
      "A clear guide to the three types of stamp duty that apply to property transactions in Singapore — Buyer's Stamp Duty, Additional Buyer's Stamp Duty, and Seller's Stamp Duty — including current rates, who pays what, and how to calculate your liability.",
    topics: [
      "Buyer's Stamp Duty (BSD) rate tiers",
      "ABSD rates for citizens, PRs, and foreigners",
      "ABSD remission for married couples",
      "Seller's Stamp Duty (SSD) holding periods",
      "How stamp duty is calculated on purchase price vs market value",
      "Stamp duty planning for multiple property owners",
    ],
    icon: "📜",
    slug: "stamp-duty-explained",
    readTime: "10 min read",
  },
  {
    id: 3,
    title: "Home Loan Limits: TDSR and MSR Demystified",
    description:
      "Understanding the Total Debt Servicing Ratio (TDSR) and Mortgage Servicing Ratio (MSR) frameworks that determine how much you can borrow for a property in Singapore. Includes worked examples and tips for improving your borrowing capacity.",
    topics: [
      "TDSR: the 55% total debt threshold",
      "MSR: the 30% limit for HDB and EC loans",
      "How banks calculate your eligible loan amount",
      "Impact of existing debts (car loans, credit cards)",
      "Variable vs fixed rate stress-testing by banks",
      "Strategies to improve your loan eligibility",
    ],
    icon: "💰",
    slug: "tdsr-msr-loan-limits",
    readTime: "9 min read",
  },
  {
    id: 4,
    title: "HDB Eligibility: Schemes, Income Ceilings, and Conditions",
    description:
      "A comprehensive overview of HDB eligibility criteria for BTO flats, resale flats, and Executive Condominiums — covering family nucleus requirements, income ceilings, citizenship rules, and the various housing schemes available.",
    topics: [
      "Public Scheme vs Fiancé/Fiancée Scheme",
      "Singles and Joint Singles Scheme eligibility",
      "Income ceiling for BTO, resale grants, and ECs",
      "Ethnic Integration Policy (EIP) and SPR quota",
      "Minimum Occupation Period (MOP) rules",
      "Second-timer applicant conditions",
    ],
    icon: "📋",
    slug: "hdb-eligibility-guide",
    readTime: "11 min read",
  },
  {
    id: 5,
    title: "The En Bloc Process: A Step-by-Step Walkthrough",
    description:
      "A detailed guide to the collective sale (en bloc) process in Singapore — from the formation of a sale committee to achieving the 80% consent threshold, appointing a marketing agent, and navigating the Strata Titles Board approval.",
    topics: [
      "Forming the Collective Sale Committee (CSC)",
      "Appointing lawyers and a marketing agent",
      "Setting the reserve price and method of apportionment",
      "Achieving the 80% (by share value and strata area) threshold",
      "The role of the Strata Titles Board (STB)",
      "Timeline expectations and common pitfalls",
    ],
    icon: "🏢",
    slug: "en-bloc-process-guide",
    readTime: "14 min read",
  },
  {
    id: 6,
    title: "Rental Yield Analysis: How to Evaluate an Investment Property",
    description:
      "A practical guide to calculating and evaluating rental yield for Singapore investment properties — covering gross vs net yield, district-level benchmarks, factors that affect rental demand, and common mistakes investors make.",
    topics: [
      "Gross yield vs net yield calculation",
      "District-level yield benchmarks (CCR, RCR, OCR)",
      "Factors driving rental demand (MRT proximity, business parks, schools)",
      "Furnished vs unfurnished rental premiums",
      "Vacancy risk and seasonal rental patterns",
      "Common mistakes in rental yield projections",
    ],
    icon: "📈",
    slug: "rental-yield-analysis",
    readTime: "10 min read",
  },
];
