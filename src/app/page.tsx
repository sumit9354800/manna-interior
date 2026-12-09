import type { Metadata } from "next";
import { VillaHero } from "@/components/home/VillaHero";
import { HeroCopy } from "@/components/home/HeroCopy";
import { IntroStatement } from "@/components/home/IntroStatement";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ProjectsShowcase } from "@/components/home/ProjectsShowcase";
import { StatsSection } from "@/components/home/StatsSection";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { InspirationGallery } from "@/components/home/InspirationGallery";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { FaqSection } from "@/components/home/FaqSection";
import { CtaBand } from "@/components/sections/CtaBand";
import { Marquee } from "@/components/sections/Marquee";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  ...pageMetadata({
    title: `Premium Interior Design in ${siteConfig.serviceArea}`,
    description: siteConfig.description,
    path: "/",
  }),
  title: { absolute: `${siteConfig.name} — Premium Interior Design in ${siteConfig.serviceArea}` },
};

export default function HomePage() {
  return (
    <>
      <VillaHero>
        <HeroCopy />
      </VillaHero>
      <IntroStatement />
      <Marquee words={["Modular Interiors", "Full Home Interiors", "Luxury Interiors", "Renovations", "Delhi NCR"]} />
      <ServicesSection />
      <ProjectsShowcase />
      <StatsSection />
      <ProcessTimeline />
      <InspirationGallery />
      <TestimonialsSection />
      <FaqSection />
      <CtaBand />
    </>
  );
}
