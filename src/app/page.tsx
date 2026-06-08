import { Hero } from "@/components/home/Hero";
import { Stats } from "@/components/home/Stats";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { CareerRoadmap } from "@/components/home/CareerRoadmap";
import { SuccessStories } from "@/components/home/SuccessStories";
import { Testimonials } from "@/components/home/Testimonials";
import { FAQ } from "@/components/home/FAQ";
import { ContactCTA } from "@/components/home/ContactCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <ServicesOverview />
      <CareerRoadmap />
      <SuccessStories />
      <Testimonials />
      <FAQ />
      <ContactCTA />
    </>
  );
}
