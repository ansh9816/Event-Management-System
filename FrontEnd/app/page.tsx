import HeroSection from "@/components/home/HeroSection"
import FeaturedEventsPreview from "@/components/home/FeaturedEventsPreview"
import FeaturedEvents from "@/components/home/FeaturedEvents"
import CategorySection from "@/components/home/CategorySection"
import StatsSection from "@/components/home/StatsSection"
import TestimonialSection from "@/components/home/TestimonialSection"
import CTASection from "@/components/home/CTASection"
 import HeroSectionPage from "@/components/ClientOnly/Home"

export default function Home() {
  return (
    <div className="flex flex-col gap-0 pb-16">
      <HeroSectionPage/>
      <FeaturedEventsPreview />
      <CategorySection />
      <StatsSection />
      <FeaturedEvents />
      <TestimonialSection />
      <CTASection />
    </div>
  )
}
