import { site } from "@/config/site";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { Stats } from "@/components/stats";
import { Services } from "@/components/services";
import { HomeService } from "@/components/home-service";
import { Process } from "@/components/process";
import { Packages } from "@/components/packages";
import { Advantages } from "@/components/advantages";
import { Testimonials } from "@/components/testimonials";
import { Faq } from "@/components/faq";
import { CtaBanner } from "@/components/cta-banner";
import { Footer } from "@/components/footer";
import { FloatingActions } from "@/components/floating-actions";

/** Structured data LocalBusiness/AutoRepair untuk SEO */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: site.legalName,
  description: site.meta.description,
  url: site.url,
  telephone: site.contact.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.contact.address,
    addressLocality: site.city,
    addressCountry: "ID",
  },
  openingHours: ["Mo-Fr 07:30-17:30", "Sa 07:30-16:00"],
  priceRange: "Rp 90.000 – Rp 1.150.000",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "640",
  },
};

export default function LandingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Services />
        <HomeService />
        <Process />
        <Packages />
        <Advantages />
        <Testimonials />
        <Faq />
        <CtaBanner />
      </main>
      <Footer />
      <FloatingActions />

      {/* Spasi agar sticky bar mobile tidak menutupi footer */}
      <div className="h-16 bg-bg-soft md:hidden" aria-hidden />
    </>
  );
}
