import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AnimatedReveal from "@/components/AnimatedReveal";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact | PropertyMing",
  description:
    "Schedule a no-obligation consultation with PropertyMing. Reach out by phone, email, or WhatsApp to discuss your property goals.",
};

/* ------------------------------------------------------------------ */
/*  Contact details — placeholder values, replace before launch       */
/* ------------------------------------------------------------------ */
const contactDetails = [
  {
    label: "Phone",
    value: "+65 9123 4567",
    href: "tel:+6591234567",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
        />
      </svg>
    ),
  },
  {
    label: "Email",
    value: "hello@propertyming.sg",
    href: "mailto:hello@propertyming.sg",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
        />
      </svg>
    ),
  },
  {
    label: "Office",
    value: "1 Raffles Place, #XX-XX, Singapore 048616",
    href: undefined,
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
        />
      </svg>
    ),
  },
  {
    label: "Hours",
    value: "Mon-Fri 9:00 AM - 6:00 PM, Sat 10:00 AM - 2:00 PM",
    href: undefined,
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
];

/* placeholder numbers */
const trustBadges = [
  "CEA Registered",
  "10+ Years Experience",
  "500+ Clients Served",
];

export default function ContactPage() {
  return (
    <>
      <Header />

      {/* ── Main Contact Section ──────────────────────────────────── */}
      <section className="pt-[72px] section-gap bg-ivory-dim">
        <div className="container-luxury grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* LEFT — Contact Information */}
          <AnimatedReveal direction="left">
            <div>
              <SectionHeading
                title="Get in Touch"
                alignment="left"
                label="Contact"
              />

              <p className="text-on-surface-variant text-lg mb-10 max-w-lg">
                Schedule a no-obligation consultation to discuss your property
                goals. We are here to help you make informed decisions with
                clarity and confidence.
              </p>

              {/* Contact Details */}
              <ul className="space-y-6 mb-10">
                {contactDetails.map((item) => {
                  const content = (
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 text-gold shrink-0">
                        {item.icon}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-on-surface">
                          {item.label}
                        </p>
                        <p className="text-on-surface-variant">{item.value}</p>
                      </div>
                    </div>
                  );

                  return (
                    <li key={item.label}>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="hover:text-gold transition-colors"
                        >
                          {content}
                        </a>
                      ) : (
                        content
                      )}
                    </li>
                  );
                })}
              </ul>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/6591234567"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#25D366] text-white font-semibold hover:bg-[#1EBE57] transition-colors duration-200"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Chat on WhatsApp
              </a>

              {/* Trust Badges — placeholder numbers */}
              <div className="mt-12 flex flex-wrap gap-3">
                {trustBadges.map((badge) => (
                  <span
                    key={badge}
                    className="px-4 py-2 rounded-lg bg-ivory-mid text-on-surface text-sm font-semibold border border-outline-light"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </AnimatedReveal>

          {/* RIGHT — Contact Form */}
          <AnimatedReveal direction="right" delay={0.15}>
            <ContactForm />
          </AnimatedReveal>
        </div>
      </section>

      {/* ── Map Placeholder ───────────────────────────────────────── */}
      <section className="px-5 lg:px-20 pb-24 bg-ivory-dim">
        <div className="container-luxury">
          <AnimatedReveal>
            <div className="w-full h-72 rounded-xl bg-ivory-mid flex items-center justify-center text-warm-grey font-heading text-lg">
              Map &mdash; 1 Raffles Place, Singapore
            </div>
          </AnimatedReveal>
        </div>
      </section>

      <Footer />
    </>
  );
}
