import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Ferror Healthcare LLC | HIPAA-Compliant Medical Coding & Auditing",
  description: "U.S.-registered medical coding and auditing services in Houston, TX. HIPAA-compliant ICD-10, CPT, HCPCS coding, DRG/PCS, HCC risk adjustment, and more.",
  keywords: ["medical coding", "medical auditing", "HIPAA-compliant coding", "HCC risk adjustment", "radiology coding", "Houston medical coding"],
  authors: [{ name: "Ferror Healthcare Team" }],
  creator: "Ferror Healthcare LLC",
  publisher: "Ferror Healthcare LLC",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Ferror Healthcare LLC | HIPAA-Compliant Medical Coding & Auditing",
    description: "Expert medical coding and auditing for U.S. providers. 98%+ accuracy, 24-48 hour turnaround.",
    url: "https://ferrorhealthcarellc.com",
    siteName: "Ferror Healthcare LLC",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ferror Healthcare LLC | HIPAA-Compliant Medical Coding & Auditing",
    description: "Expert medical coding and auditing for U.S. providers.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MedicalBusiness",
              "name": "Ferror Healthcare LLC",
              "url": "https://ferrorhealthcarellc.com",
              "logo": "https://ferrorhealthcarellc.com/logo.png",
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+1-713-701-1113",
                "contactType": "customer service"
              },
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "1337 W 43rd St Ste B #2044",
                "addressLocality": "Houston",
                "addressRegion": "TX",
                "postalCode": "77018",
                "addressCountry": "US"
              },
              "description": "U.S.-registered medical coding and auditing services. Providing audit-ready, payer-compliant coding."
            })
          }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
