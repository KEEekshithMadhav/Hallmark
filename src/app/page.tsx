import { AppProviders } from "@/components/providers/AppProviders";
import { LeadModal } from "@/components/lead/LeadModal";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { HeroSection } from "@/components/sections/HeroSection";
import { HighlightsSection } from "@/components/sections/HighlightsSection";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { ResidencesSection } from "@/components/sections/ResidencesSection";
import { FloorPlansSection } from "@/components/sections/FloorPlansSection";
import { AmenitiesSection } from "@/components/sections/AmenitiesSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { MasterplanSection } from "@/components/sections/MasterplanSection";
import { InvestmentSection } from "@/components/sections/InvestmentSection";
import { FinalEnquirySection } from "@/components/sections/FinalEnquirySection";

export default function HomePage() {
  return (
    <AppProviders>
      <div className="relative min-h-screen bg-[#0A0A0A] text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#B87D56] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-black"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <HeroSection />
          <HighlightsSection />
          <PhilosophySection />
          <ResidencesSection />
          <FloorPlansSection />
          <AmenitiesSection />
          <LocationSection />
          <MasterplanSection />
          <InvestmentSection />
          <FinalEnquirySection />
        </main>

        <Footer />
        <FloatingActions />
        <LeadModal />
      </div>
    </AppProviders>
  );
}
