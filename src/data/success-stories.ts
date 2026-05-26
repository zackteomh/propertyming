export interface SuccessStoryStat {
  label: string;
  value: string;
}

export interface SuccessStory {
  id: number;
  slug: string;
  title: string;
  clientSituation: string;
  challenge: string;
  strategy: string;
  outcome: string;
  lesson: string;
  category: string;
  stats: SuccessStoryStat[];
  image: string;
}

export const successStories: SuccessStory[] = [
  {
    id: 1,
    slug: "hdb-to-condo-upgrader-bishan",
    title: "From 4-Room HDB to Freehold Condo in Bishan",
    clientSituation:
      "A married couple in their mid-30s had been living in their 4-room HDB flat in Toa Payoh for seven years. With a growing family and strong equity built up through market appreciation, they wanted to explore upgrading to a private condominium in a mature estate.",
    challenge:
      "The couple were unsure whether they had sufficient equity and CPF savings to bridge the price gap between their HDB and a private property. They were also concerned about the Minimum Occupation Period (MOP) timeline and worried about buying at the wrong point in the market cycle.",
    strategy:
      "We conducted a full financial review including their CPF balances, existing loan, and projected HDB sale proceeds. After mapping out several upgrading scenarios, we identified a freehold resale condo in Bishan that matched their budget and lifestyle needs. The couple sold their HDB within four weeks and secured the condo unit before the next round of cooling measures.",
    outcome:
      "The couple completed a smooth contra transaction, moving from their HDB to their new freehold condo without needing interim housing. Their overall monthly mortgage obligation remained manageable within TDSR limits.",
    lesson:
      "Early financial planning and understanding the full cost of upgrading — including stamp duties, legal fees, and renovation — are essential. Timing the sale and purchase to minimise double-carrying costs can make a meaningful difference.",
    category: "HDB Upgrader",
    stats: [
      { label: "HDB Sale Price (placeholder)", value: "$580K" },
      { label: "Condo Purchase Price (placeholder)", value: "$1.35M" },
      { label: "Time to Sell HDB", value: "4 Weeks" },
      { label: "Cash Outlay Savings (placeholder)", value: "$42K" },
    ],
    image:
      "https://images.unsplash.com/photo-1565967511849-76a60a516170?w=800&q=80",
  },
  {
    id: 2,
    slug: "investment-property-ocr-condo",
    title: "Investment Unit in an OCR New Launch with Strong Rental Demand",
    clientSituation:
      "A single professional in his early 40s, already owning an HDB flat, wanted to purchase a second property for investment purposes. He had saved a sizable amount and was prepared to pay the Additional Buyer Stamp Duty (ABSD).",
    challenge:
      "The key challenge was finding a unit with favourable rental yield potential while keeping the total acquisition cost — including ABSD — within budget. The client also needed to ensure TDSR compliance given his existing HDB loan.",
    strategy:
      "We analysed several new launch and resale options across the Outside Central Region (OCR), focusing on upcoming infrastructure developments and proximity to MRT stations. After comparing rental yield projections for shortlisted projects, the client purchased a compact two-bedroom unit in a new launch near the Thomson-East Coast Line.",
    outcome:
      "The unit was completed and tenanted within two months of TOP. The rental income has been consistent and covers a significant portion of the monthly mortgage, delivering a reasonable gross rental yield for an OCR property.",
    lesson:
      "For investment properties, entry price quantum and rental demand are critical factors. ABSD must be factored into overall return calculations, and buyers should maintain a cash buffer for vacancy periods and maintenance costs.",
    category: "Investment",
    stats: [
      { label: "Purchase Price (placeholder)", value: "$1.08M" },
      { label: "Monthly Rental (placeholder)", value: "$3,200" },
      { label: "Gross Rental Yield (placeholder)", value: "~3.6%" },
      { label: "Time to Tenant", value: "2 Months" },
    ],
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
  },
  {
    id: 3,
    slug: "first-time-buyer-ec-purchase",
    title: "Young Couple Secures Executive Condominium Under Budget",
    clientSituation:
      "A newly married couple, both aged 28, were first-time buyers with a combined household income just under the EC ceiling. They had moderate savings and wanted to balance location, size, and affordability.",
    challenge:
      "The couple had limited knowledge of the buying process and were overwhelmed by the choice between BTO, resale HDB, and Executive Condominiums. They were also uncertain about how much CPF they could use and whether they qualified for the various housing grants.",
    strategy:
      "We walked the couple through a detailed comparison of all three options, factoring in waiting time, location preferences, and long-term asset progression potential. After ruling out BTO due to the long wait, we helped them identify an EC project in the north-east region that offered a good balance of price, space, and future upside once it privatises. We also helped them secure the maximum applicable CPF housing grants.",
    outcome:
      "The couple purchased a three-bedroom EC unit at a price point below their initial budget, leaving them with a comfortable cash buffer. Their monthly mortgage repayment was comfortably covered by their combined CPF Ordinary Account contributions.",
    lesson:
      "Executive Condominiums remain an attractive option for eligible first-time buyers seeking private property features at a subsidised price point. Understanding grant eligibility and the privatisation timeline is key to maximising long-term value.",
    category: "First-Time Buyer",
    stats: [
      { label: "EC Purchase Price (placeholder)", value: "$1.15M" },
      { label: "CPF Grants Received (placeholder)", value: "$30K" },
      { label: "Monthly Mortgage (placeholder)", value: "$2,800" },
      { label: "Below Initial Budget By", value: "$75K" },
    ],
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  },
  {
    id: 4,
    slug: "seller-representation-orchard-condo",
    title: "Seller Achieves Above-Valuation Price for CCR Condo",
    clientSituation:
      "A retiree couple in their 60s owned a two-bedroom unit in a freehold condo near Orchard Road. They wanted to right-size to a smaller, more manageable apartment and unlock the equity from their current home to supplement their retirement.",
    challenge:
      "The unit had been on the market with another agent for over three months without a single offer. The listing had gone stale online, and the couple were growing anxious about the lack of interest. They were also concerned about the gap between their expectations and recent comparable transactions.",
    strategy:
      "We repositioned the listing with refreshed professional photography, a targeted digital marketing campaign, and a revised pricing strategy based on a thorough analysis of recent caveats in the development. We also arranged private viewings for pre-qualified buyers, including foreign buyers who were actively looking in the CCR.",
    outcome:
      "The unit received three competitive offers within six weeks of re-listing. The final transacted price exceeded the couple's revised expectations and was above the most recent comparable transaction in the same development.",
    lesson:
      "Presentation and pricing strategy matter significantly. A stale listing can be revived with the right repositioning, and understanding the buyer profile for a specific district allows for more targeted and effective marketing.",
    category: "Seller",
    stats: [
      { label: "Final Sale Price (placeholder)", value: "$2.18M" },
      { label: "Above Last Comparable (placeholder)", value: "+$65K" },
      { label: "Time to Sell (re-listed)", value: "6 Weeks" },
      { label: "Number of Offers", value: "3" },
    ],
    image:
      "https://images.unsplash.com/photo-1569288063643-5d29ad64df09?w=800&q=80",
  },
];
