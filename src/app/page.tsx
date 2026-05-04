import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import HowItWorks from "@/components/sections/HowItWorks";
import TestiGo from "@/components/sections/TestiGo";
import TeamGrid from "@/components/sections/TeamGrid";
import TestimonialCarousel from "@/components/sections/TestimonialCarousel";
import FaqAccordion from "@/components/sections/FaqAccordion";
import FooterForm from "@/components/sections/FooterForm";
import { FlavorProvider } from "@/context/LandingFlavorContext";

export default function Home() {
  return (
    <FlavorProvider>
      <main className="flex min-h-screen flex-col">
        <Navbar />
        <Hero />
        <TrustBar />
        <HowItWorks />
        <TestiGo />
        <TeamGrid />
        <TestimonialCarousel />
        <FaqAccordion />
        <FooterForm />
      </main>
    </FlavorProvider>
  );
}
