import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import FourPillars from "@/components/FourPillars";
import PainPoints from "@/components/PainPoints";
import Solutions from "@/components/Solutions";
import IndustryTemplates from "@/components/IndustryTemplates";
import Pricing from "@/components/Pricing";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-16">
        <HeroSection />
        <FourPillars />
        <PainPoints />
        <Solutions />
        <IndustryTemplates />
        <Pricing />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
