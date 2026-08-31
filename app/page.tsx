import Navbar from "./_components/Navbar";
import Hero from "./_components/Hero";
import Services from "./_components/Services";
import HowItWorks from "./_components/HowItWorks";
import Pricing from "./_components/Pricing";
import IslandwideService from "./_components/IslandwideService";
import About from "./_components/About";
import WhyTidyUp from "./_components/WhyTidyUp";
import FAQ from "./_components/FAQ";
import ContactCTA from "./_components/ContactCTA";
import Footer from "./_components/Footer";
import MobileBottomCTA from "./_components/MobileBottomCTA";
import { SpeedInsights } from "@vercel/speed-insights/next";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="flex-1 pb-mobile-cta" id="main-content">
        {/* 1. What is Tidy Up? */}
        <Hero />

        {/* 2. What can you clean & Service Discovery */}
        <Services />

        {/* 3. How does the process work? */}
        <HowItWorks />

        {/* 4. How is the price determined? */}
        <Pricing />

        {/* 5. Do you serve my location? */}
        <IslandwideService />

        {/* 6. Who are you? */}
        <About />

        {/* 7. Why choose Tidy Up? */}
        <WhyTidyUp />

        {/* 8. FAQ */}
        <FAQ />

        {/* 9. Final CTA */}
        <ContactCTA />
      </main>

      <Footer />
      <MobileBottomCTA />
    </>
  );
}
