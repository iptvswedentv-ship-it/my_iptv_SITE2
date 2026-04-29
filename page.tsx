import { Navbar, HeroSection, EntertainmentGallery, FeaturesSection, PricingSection, FAQSection, Footer } from "./components";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection h1="Premium IPTV Deutschland – Beste Angebote & Sofort-Zugang" />
        <EntertainmentGallery />
        <FeaturesSection />
        <PricingSection />
        <FAQSection />
      </main>
      <Footer />
    </>
  );
}
