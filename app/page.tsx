import Navbar from "./_components/Navbar";
import Hero from "./_components/Hero";
import QuickTrust from "./_components/QuickTrust";
import Services from "./_components/Services";
import About from "./_components/About";
import OnePlaceGrid from "./_components/OnePlaceGrid";
import HowItWorks from "./_components/HowItWorks";
import Pricing from "./_components/Pricing";
import IslandwideService from "./_components/IslandwideService";
import WhyTidyUp from "./_components/WhyTidyUp";
import FAQ from "./_components/FAQ";
import ContactCTA from "./_components/ContactCTA";
import Footer from "./_components/Footer";
import MobileBottomCTA from "./_components/MobileBottomCTA";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="flex-1 pb-mobile-cta" id="main-content">
        {/* 1. Hero — What is Tidy Up? */}
        <Hero />

        {/* 2. Quick Trust — Why should I care? */}
        <QuickTrust />

        {/* 3. Services — What can Tidy Up clean & progressive disclosure details */}
        <Services />

        {/* 4. About — Who is behind the service? */}
        <About />

        {/* 5. One Place Hub — Complete cleaning coverage */}
        <OnePlaceGrid />

        {/* 6. How It Works — What happens after I contact you? */}
        <HowItWorks />

        {/* 7. Pricing Explanation — Why don't you show one fixed price? */}
        <Pricing />

        {/* 8. Islandwide Service — Do you serve my location? */}
        <IslandwideService />

        {/* 9. Why Tidy Up — Why choose you? */}
        <WhyTidyUp />

        {/* 10. FAQ — Answer objections */}
        <FAQ />

        {/* 11. Final CTA — Tell the user exactly what to do next */}
        {/* <ContactCTA /> */}
      </main>

      <Footer />
      <MobileBottomCTA />
    </>
  );
}
