import Script from "next/script";
import Header from "./components/Header";
import Hero from "./components/Hero";
import RatingStrip from "./components/RatingStrip";
import Services from "./components/Services";
import HonestyBand from "./components/HonestyBand";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import Standards from "./components/Standards";
import Coverage from "./components/Coverage";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HVACBusiness",
  name: "Andrade Heating & Air Conditioning",
  telephone: "+1-916-747-9882",
  address: {
    "@type": "PostalAddress",
    streetAddress: "11050 Wilton Rd Suite A",
    addressLocality: "Wilton",
    addressRegion: "CA",
    postalCode: "95693",
    addressCountry: "US",
  },
  areaServed: ["Wilton", "Elk Grove", "Sacramento"],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "33",
  },
  openingHours: "Mo-Su 00:00-23:59",
  identifier: "CSLB #955437 (C-20 HVAC), Active",
};

export default function Home() {
  return (
    <>
      <Script
        id="ld-json"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <Header />
      <main className="flex-1">
        <Hero />
        <RatingStrip />
        <Services />
        <HonestyBand />
        <Process />
        <Testimonials />
        <Standards />
        <Coverage />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
