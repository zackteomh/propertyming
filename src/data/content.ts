export interface ContentItem {
  id: number;
  title: string;
  excerpt: string;
  category: "Videos" | "Articles" | "Market Updates" | "Property Guides" | "Shorts";
  date: string;
  readTime: string;
  image: string;
  slug: string;
}

export const contentItems: ContentItem[] = [
  {
    id: 1,
    title: "BTO vs Resale HDB: Which Is Right for You in 2025?",
    excerpt:
      "A side-by-side comparison of BTO and resale HDB flats covering waiting time, pricing, location flexibility, grant eligibility, and long-term asset value. We break down what first-time buyers should consider before choosing.",
    category: "Videos",
    date: "2025-05-10",
    readTime: "12 min watch",
    image:
      "https://images.unsplash.com/photo-1565967511849-76a60a516170?w=800&q=80",
    slug: "bto-vs-resale-hdb-2025",
  },
  {
    id: 2,
    title: "Understanding Singapore's Cooling Measures: A Complete Timeline",
    excerpt:
      "From the original ABSD in 2011 to the latest round of property cooling measures, this article traces every major policy intervention and its impact on transaction volumes and prices across market segments.",
    category: "Articles",
    date: "2025-04-22",
    readTime: "8 min read",
    image:
      "https://images.unsplash.com/photo-1525921429624-479f8e351d28?w=800&q=80",
    slug: "singapore-cooling-measures-timeline",
  },
  {
    id: 3,
    title: "Q1 2025 Private Residential Market Recap",
    excerpt:
      "A data-driven look at Q1 2025 transaction volumes, price movements across CCR, RCR, and OCR segments, and what the numbers suggest about market direction for the rest of the year.",
    category: "Market Updates",
    date: "2025-04-15",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1569288063643-5d29ad64df09?w=800&q=80",
    slug: "q1-2025-private-residential-recap",
  },
  {
    id: 4,
    title: "The Complete Guide to En Bloc Sales in Singapore",
    excerpt:
      "Everything you need to know about the collective sale process — from the 80% consent threshold and reserve price setting to the role of the Strata Titles Board and typical timelines involved.",
    category: "Property Guides",
    date: "2025-04-05",
    readTime: "10 min read",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    slug: "complete-guide-en-bloc-sales",
  },
  {
    id: 5,
    title: "3 Things to Check Before Signing an OTP",
    excerpt:
      "A quick rundown of the critical checks every buyer should complete before signing an Option to Purchase — from title searches to outstanding property tax and encumbrances.",
    category: "Shorts",
    date: "2025-03-28",
    readTime: "2 min watch",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
    slug: "3-things-before-signing-otp",
  },
  {
    id: 6,
    title: "How ABSD Affects Your Second Property Purchase",
    excerpt:
      "Breaking down the Additional Buyer Stamp Duty rates for Singapore citizens, PRs, and foreigners — and how the latest ABSD framework changes the math on investment property acquisitions.",
    category: "Videos",
    date: "2025-03-20",
    readTime: "15 min watch",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    slug: "how-absd-affects-second-property",
  },
  {
    id: 7,
    title: "HDB Resale Price Trends: Mature vs Non-Mature Estates",
    excerpt:
      "An analysis of HDB resale price trends over the past five years, comparing performance in mature estates like Queenstown and Bishan against non-mature estates like Punggol and Sengkang.",
    category: "Market Updates",
    date: "2025-03-12",
    readTime: "7 min read",
    image:
      "https://images.unsplash.com/photo-1623298317883-6b70254edf31?w=800&q=80",
    slug: "hdb-resale-price-trends-mature-vs-non-mature",
  },
  {
    id: 8,
    title: "Executive Condominium Buyer's Checklist",
    excerpt:
      "A step-by-step guide for eligible buyers considering an Executive Condominium — covering income ceilings, MOP restrictions, CPF grant applications, and the privatisation timeline.",
    category: "Property Guides",
    date: "2025-03-01",
    readTime: "9 min read",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    slug: "executive-condominium-buyers-checklist",
  },
  {
    id: 9,
    title: "Decoupling Strategy: What Couples Should Know",
    excerpt:
      "An explainer on the decoupling strategy some couples use to manage ABSD on a second property purchase — including the legal process, costs involved, and important regulatory considerations.",
    category: "Articles",
    date: "2025-02-18",
    readTime: "7 min read",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    slug: "decoupling-strategy-couples",
  },
  {
    id: 10,
    title: "Is Now a Good Time to Sell Your HDB?",
    excerpt:
      "We look at current HDB resale market conditions, COV trends, and upcoming BTO supply to help sellers evaluate whether the timing is right to list their flat.",
    category: "Shorts",
    date: "2025-02-10",
    readTime: "3 min watch",
    image:
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800&q=80",
    slug: "is-now-good-time-sell-hdb",
  },
  {
    id: 11,
    title: "New Launch vs Resale Condo: A Practical Comparison",
    excerpt:
      "Weighing the pros and cons of buying a new launch versus a resale condominium in Singapore — from progressive payment schemes and developer warranties to immediate move-in and renovation flexibility.",
    category: "Articles",
    date: "2025-01-25",
    readTime: "8 min read",
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
    slug: "new-launch-vs-resale-condo",
  },
  {
    id: 12,
    title: "Singapore Property Market Outlook: What to Watch in 2025",
    excerpt:
      "A look ahead at the key factors shaping Singapore's property market in 2025 — including interest rate movements, government land sales, upcoming MRT lines, and potential policy shifts.",
    category: "Market Updates",
    date: "2025-01-10",
    readTime: "10 min read",
    image:
      "https://images.unsplash.com/photo-1496568816309-51d7c20e3b21?w=800&q=80",
    slug: "singapore-property-market-outlook-2025",
  },
];
