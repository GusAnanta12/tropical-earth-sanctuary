import { HeroSection } from "@/components/sections/HeroSection";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { VillaShowcase } from "@/components/sections/VillaShowcase";
import { ExperiencesPreview } from "@/components/sections/ExperiencesPreview";
import { AtmosphereQuote } from "@/components/sections/AtmosphereQuote";
import { SpaPreview } from "@/components/sections/SpaPreview";

export default function Home() {
  return (
    <>
      <HeroSection />
      <PhilosophySection />
      <VillaShowcase />
      <ExperiencesPreview />
      <SpaPreview />
      <AtmosphereQuote />
    </>
  );
}
