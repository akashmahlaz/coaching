import HeroSection from "@/components/home/hero-section"
import CategoriesSection from "@/components/home/categories-section"
import FeaturedCoachesSection from "@/components/home/featured-coaches-section"
import HowItWorksSection from "@/components/home/how-it-works-section"
import TestimonialsSection from "@/components/home/testimonials-section"
import CTASection from "@/components/home/cta-section"
import FeedbackSection from "@/components/home/feedback-section"
import FacultyPanel from "@/components/home/FacultyPanel"

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      {/* Uncomment if needed */}
      {/* <NavigationSection /> */}
      {/* <FormSection /> */}
      {/* <DataDisplaySection /> */}
      {/* <InteractiveSection /> */}
      <FacultyPanel/>
      <TestimonialsSection />
    </div>
  )
}
