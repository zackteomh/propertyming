import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import SectionHeading from "@/components/SectionHeading";
import AnimatedReveal from "@/components/AnimatedReveal";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Asset Progression | PropertyMing",
  description:
    "Strategic guidance for upgrading from HDB to private property in Singapore. Plan your asset progression journey with expert advice on equity, CPF, market timing, and loan structuring.",
};

/* ------------------------------------------------------------------ */
/*  Timeline stages                                                    */
/* ------------------------------------------------------------------ */
const timelineStages = [
  {
    period: "Year 1 - 2",
    title: "Plan & Save",
    description:
      "Assess your current financial position, including CPF balances, existing loan obligations, and projected HDB equity. Set a clear savings target and begin building your cash buffer for stamp duties, legal fees, and renovation.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
  },
  {
    period: "Year 3 - 4",
    title: "MOP & Preparation",
    description:
      "As you approach or pass your Minimum Occupation Period (MOP), begin researching the private property market. Evaluate districts, property types, and price trends. Get pre-approved for financing to understand your budget ceiling.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    period: "Year 5+",
    title: "Execute Transition",
    description:
      "With your MOP fulfilled and finances in order, execute your upgrade. This involves timing the sale of your HDB, securing your private property purchase, and coordinating the transition to minimise double-carrying costs and interim housing needs.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1h-2z" />
      </svg>
    ),
  },
];

/* ------------------------------------------------------------------ */
/*  Key considerations grid items                                      */
/* ------------------------------------------------------------------ */
const considerations = [
  {
    title: "Affordability",
    description:
      "Understand your Total Debt Servicing Ratio (TDSR) and Mortgage Servicing Ratio (MSR) limits. Factor in stamp duties, legal fees, agent commissions, and renovation costs beyond the purchase price.",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Market Timing",
    description:
      "While no one can perfectly time the market, understanding price cycles, government cooling measures, and supply-demand dynamics can help you make a more informed decision on when to sell and buy.",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
  },
  {
    title: "Exit Strategy (Selling HDB)",
    description:
      "Maximise the sale price of your HDB through proper valuation, staging, and targeted marketing. Timing your HDB sale relative to your condo purchase is critical to managing cash flow.",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
      </svg>
    ),
  },
  {
    title: "Entry Strategy (Buying Condo)",
    description:
      "Evaluate new launches versus resale condos, freehold versus leasehold tenure, and district-level price trends. Consider factors like proximity to MRT, school catchment areas, and future development plans.",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    ),
  },
  {
    title: "CPF Considerations",
    description:
      "Understand how CPF Ordinary Account funds can be used for your private property purchase, including accrued interest implications when selling your HDB and the CPF withdrawal limits tied to property valuation.",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
      </svg>
    ),
  },
  {
    title: "Loan Restructuring",
    description:
      "When transitioning from an HDB loan to a bank loan for private property, evaluate interest rate environments, fixed versus floating rate options, and optimal loan tenure to manage monthly repayments effectively.",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.678 48.678 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3l-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 003.7 3.7 48.656 48.656 0 007.324 0 4.006 4.006 0 003.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3l-3 3" />
      </svg>
    ),
  },
];

/* ------------------------------------------------------------------ */
/*  How We Help items                                                  */
/* ------------------------------------------------------------------ */
const howWeHelp = [
  {
    step: "01",
    title: "Financial Assessment",
    description:
      "We conduct a thorough review of your current equity, CPF balances, outstanding loan, and income to determine your upgrading budget and identify any financial gaps early.",
  },
  {
    step: "02",
    title: "Market Research & Shortlisting",
    description:
      "We analyse district-level price trends, upcoming supply, and comparable transactions to shortlist private properties that align with your budget, lifestyle, and long-term goals.",
  },
  {
    step: "03",
    title: "Coordinated Sale & Purchase",
    description:
      "We manage the timing of your HDB sale and condo purchase to minimise double-carrying costs, arrange contra transactions where possible, and handle negotiations on both ends.",
  },
  {
    step: "04",
    title: "End-to-End Support",
    description:
      "From Option-to-Purchase through to key collection, we guide you through every step including legal, financing, and handover — ensuring a smooth and stress-free transition.",
  },
];

export default function AssetProgressionPage() {
  return (
    <>
      <Header />

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <HeroSection
        title="Asset Progression: From HDB to Private Property"
        subtitle="A strategic, step-by-step approach to upgrading your home — built around your finances, your timeline, and your goals."
        ctaText="Book a Consultation"
        ctaHref="/contact"
        backgroundImage="https://images.unsplash.com/photo-1565967511849-76a60a516170?w=1920&q=80"
      />

      {/* ── Understanding Asset Progression ──────────────────────── */}
      <section className="section-gap bg-ivory-dim">
        <div className="container-luxury max-w-4xl">
          <AnimatedReveal>
            <SectionHeading
              title="Understanding Asset Progression"
              subtitle="What it means and why it matters for Singapore homeowners."
              alignment="left"
              label="Overview"
            />
          </AnimatedReveal>

          <AnimatedReveal delay={0.15}>
            <div className="prose prose-lg max-w-none">
              <p className="text-on-surface-variant leading-relaxed mb-6">
                Asset progression is the process of strategically upgrading your property holdings
                over time — typically starting with an HDB flat and moving towards private property
                such as a condominium or landed home. It is one of the most common wealth-building
                strategies for Singaporean homeowners.
              </p>
              <p className="text-on-surface-variant leading-relaxed mb-6">
                The concept is straightforward: by building equity in your HDB through mortgage
                repayments and market appreciation, you accumulate a financial base that can be
                used as a springboard to purchase a private property — often with better long-term
                capital appreciation potential and no lease decay concerns (for freehold properties).
              </p>
              <p className="text-on-surface-variant leading-relaxed">
                However, the execution requires careful planning. Factors such as the Minimum
                Occupation Period (MOP), Total Debt Servicing Ratio (TDSR), CPF usage rules,
                and market conditions all play a role. A misstep in timing or financial planning
                can turn what should be a wealth-enhancing move into a stressful and costly experience.
              </p>
            </div>
          </AnimatedReveal>
        </div>
      </section>

      {/* ── Timeline Section ─────────────────────────────────────── */}
      <section className="section-gap bg-ivory">
        <div className="container-luxury max-w-5xl">
          <AnimatedReveal>
            <SectionHeading
              title="Your Upgrading Timeline"
              subtitle="A typical asset progression journey from HDB to private property."
              label="Timeline"
            />
          </AnimatedReveal>

          <div className="relative">
            {/* Vertical line connecting timeline items */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-outline-light -translate-x-1/2 hidden md:block" />
            <div className="absolute left-8 top-0 bottom-0 w-px bg-outline-light md:hidden" />

            <div className="space-y-12 md:space-y-16">
              {timelineStages.map((stage, index) => (
                <AnimatedReveal
                  key={stage.period}
                  delay={index * 0.2}
                  direction={index % 2 === 0 ? "left" : "right"}
                >
                  <div
                    className={`relative flex flex-col md:flex-row items-start gap-6 md:gap-12 ${
                      index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Content card */}
                    <div
                      className={`ml-16 md:ml-0 md:w-5/12 ${
                        index % 2 === 0 ? "md:text-right" : "md:text-left"
                      }`}
                    >
                      <span className="bg-ivory-mid text-on-surface rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] inline-block mb-3">
                        {stage.period}
                      </span>
                      <h3 className="font-heading text-on-surface mb-3">
                        {stage.title}
                      </h3>
                      <p className="text-on-surface-variant leading-relaxed">
                        {stage.description}
                      </p>
                    </div>

                    {/* Center dot */}
                    <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gold border-4 border-ivory premium-shadow flex items-center justify-center text-white z-10">
                      {stage.icon}
                    </div>

                    {/* Spacer for alternating layout */}
                    <div className="hidden md:block md:w-5/12" />
                  </div>
                </AnimatedReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Key Considerations ───────────────────────────────────── */}
      <section className="section-gap bg-ivory-dim">
        <div className="container-luxury">
          <AnimatedReveal>
            <SectionHeading
              title="Key Considerations"
              subtitle="Important factors to evaluate before making your upgrade move."
              label="Planning"
            />
          </AnimatedReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {considerations.map((item, index) => (
              <AnimatedReveal key={item.title} delay={index * 0.1}>
                <div className="h-full bg-white rounded-xl premium-shadow p-8 border-t-4 border-gold">
                  <div className="w-12 h-12 rounded-lg bg-ivory-mid flex items-center justify-center text-on-surface-variant mb-5">
                    {item.icon}
                  </div>
                  <h3 className="font-heading text-on-surface mb-3 text-lg">
                    {item.title}
                  </h3>
                  <p className="text-on-surface-variant leading-relaxed text-sm">
                    {item.description}
                  </p>
                </div>
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── How We Help ──────────────────────────────────────────── */}
      <section className="section-gap bg-on-surface">
        <div className="container-luxury max-w-5xl">
          <AnimatedReveal>
            <div className="text-center mb-16">
              <span className="text-label-sm text-gold mb-4 block">
                Our Process
              </span>
              <h2 className="font-heading text-white mb-4">How We Help</h2>
              <p className="text-body-lg text-white/70 max-w-2xl mx-auto">
                Our structured approach ensures every aspect of your asset progression
                is carefully planned and executed.
              </p>
            </div>
          </AnimatedReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {howWeHelp.map((item, index) => (
              <AnimatedReveal key={item.step} delay={index * 0.15}>
                <div className="p-8 rounded-xl border border-white/10 bg-white/5 h-full">
                  <span className="text-3xl font-heading font-bold text-gold mb-4 block">
                    {item.step}
                  </span>
                  <h3 className="font-heading text-white mb-3 text-xl">
                    {item.title}
                  </h3>
                  <p className="text-white/60 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Disclaimer ───────────────────────────────────────────── */}
      <section className="py-20 bg-ivory">
        <div className="container-luxury max-w-3xl">
          <AnimatedReveal>
            <div className="bg-ivory-dim border border-outline-light rounded-xl p-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-ivory-mid flex items-center justify-center shrink-0 mt-0.5">
                  <svg
                    className="w-5 h-5 text-on-surface-variant"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-heading text-on-surface text-lg mb-2">
                    Important Disclaimer
                  </h4>
                  <p className="text-on-surface-variant text-sm leading-relaxed">
                    This information is for educational purposes only and does not
                    constitute financial advice. Property values may fluctuate. Past
                    performance is not indicative of future results. All figures,
                    projections, and examples mentioned are illustrative and should not
                    be relied upon for making financial decisions. Please consult a
                    qualified financial advisor for advice specific to your situation.
                  </p>
                </div>
              </div>
            </div>
          </AnimatedReveal>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <AnimatedReveal>
        <CTASection
          title="Start Your Asset Progression Journey"
          subtitle="Book a no-obligation consultation and let us map out a personalised upgrading plan based on your finances, timeline, and goals."
          primaryCTA={{ text: "Book a Consultation", href: "/contact" }}
          secondaryCTA={{ text: "View Success Stories", href: "/success-stories" }}
          variant="dark"
        />
      </AnimatedReveal>

      <Footer />
    </>
  );
}
