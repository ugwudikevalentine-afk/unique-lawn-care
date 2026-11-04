import { Hero } from "@/components/sections/Hero";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { ValuePropositions } from "@/components/sections/ValuePropositions";
import { ServiceArea } from "@/components/sections/ServiceArea";
import { CTABanner } from "@/components/sections/CTABanner";
import { LocalBusinessJsonLd } from "@/components/sections/LocalBusinessJsonLd";

export default function Home() {
  return (
    <>
      <LocalBusinessJsonLd />
      <Hero />
      <ServicesOverview />
      <FeaturedProjects />
      <ValuePropositions />
      <ServiceArea />
      <CTABanner />
    </>
  );
}