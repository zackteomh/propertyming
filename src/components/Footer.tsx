import Link from "next/link";
import { navItems, ctaLinks } from "@/data/navigation";

const servicesItem = navItems.find((item) => item.children);
const serviceLinks = servicesItem?.children ?? [];

const resourceLinks = [
  { label: "Content", href: "/content" },
  { label: "Insights", href: "/insights" },
  { label: "Success Stories", href: "/success-stories" },
  ...ctaLinks.map((cta) => ({ label: cta.label, href: cta.href })),
];

export default function Footer() {
  return (
    <footer className="bg-on-surface text-white">
      <div className="max-w-[1440px] mx-auto px-5 lg:px-20">
        {/* Main footer content */}
        <div className="grid grid-cols-1 gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Column 1: Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block">
              <span className="font-heading text-[1.3rem] font-bold tracking-tight text-gold">
                PropertyMing
              </span>
            </Link>
            <p className="mt-4 text-[0.875rem] leading-relaxed text-white/60 max-w-xs font-body">
              Strategic property guidance for Singapore homeowners and investors.
            </p>
            {/* Social links placeholder */}
            <div className="mt-6 flex items-center gap-3">
              {["LinkedIn", "Instagram", "Facebook"].map((social) => (
                <a
                  key={social}
                  href="#"
                  aria-label={social}
                  className="flex items-center justify-center w-9 h-9 rounded-lg bg-white/10 text-white/60 hover:text-white hover:bg-white/20 transition-colors duration-200"
                >
                  <span className="text-xs font-medium">
                    {social.slice(0, 2)}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.1em] text-gold mb-5 font-body">
              Services
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[0.875rem] font-body text-white/60 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div>
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.1em] text-gold mb-5 font-body">
              Resources
            </h3>
            <ul className="space-y-3">
              {resourceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[0.875rem] font-body text-white/60 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.1em] text-gold mb-5 font-body">
              Contact
            </h3>
            <ul className="space-y-3 text-[0.875rem] font-body text-white/60">
              <li>
                <a
                  href="mailto:hello@propertyming.sg"
                  className="hover:text-white transition-colors duration-200"
                >
                  hello@propertyming.sg
                </a>
              </li>
              <li>
                <a
                  href="tel:+6591234567"
                  className="hover:text-white transition-colors duration-200"
                >
                  +65 9123 4567
                </a>
              </li>
              <li className="leading-relaxed">
                123 Property Street
                <br />
                #08-01, Singapore 123456
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 py-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4 text-[0.8rem] text-white/40 font-body">
              <span>&copy; {new Date().getFullYear()} PropertyMing. All rights reserved.</span>
              <span className="hidden sm:inline">&middot;</span>
              <span>CEA Registration: [Placeholder]</span>
            </div>
          </div>
          <p className="mt-3 text-[0.75rem] leading-relaxed text-white/30 max-w-3xl font-body">
            PropertyMing provides general property guidance. This does not
            constitute financial advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
