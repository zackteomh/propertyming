import type { Metadata } from "next";
import { Hanken_Grotesk, Manrope } from "next/font/google";
import "./globals.css";
import FloatingWhatsAppButton from "@/components/FloatingWhatsAppButton";

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["500", "600"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "PropertyMing — Premium Singapore Property Advisory",
  description:
    "Luxury Singapore property advisory services. Expert guidance on asset progression, investment strategy, and premium real estate opportunities.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${hankenGrotesk.variable} ${manrope.variable} antialiased`}
    >
      <body>
        {children}
        <FloatingWhatsAppButton />
      </body>
    </html>
  );
}
