import HeroSection from "@/components/home/hero-section"
import CategoriesSection from "@/components/home/categories-section"
import FeaturedCoachesSection from "@/components/home/featured-coaches-section"
import HowItWorksSection from "@/components/home/how-it-works-section"
import TestimonialsSection from "@/components/home/testimonials-section"
import CTASection from "@/components/home/cta-section"
import NavigationSection from "@/components/home/navigation-section"
import FormSection from "@/components/home/form-section"
import DataDisplaySection from "@/components/home/data-display-section"
import InteractiveSection from "@/components/home/interactive-section"
import FeedbackSection from "@/components/home/feedback-section"

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <NavigationSection />
      <FormSection />
      <DataDisplaySection />
      <InteractiveSection />
      <FeedbackSection />
      <CategoriesSection />
      <FeaturedCoachesSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <CTASection />
    </div>
  )
}
