// app/(public)/page.tsx
import { HeroSection } from "@/components/landing/HeroSection"
import { FeaturesSection } from "@/components/landing/FeaturesSection"
import { HowItWorksSection } from "@/components/landing/HowItWorksSection"
import { StatsSection } from "@/components/landing/StatsSection"
import { DemoSection } from "@/components/landing/DemoSection"
import { TestimoniSection } from "@/components/landing/TestimoniSection"
import { CTASection } from "@/components/landing/CTASection"

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <StatsSection />
      <DemoSection />
      <TestimoniSection />
      <CTASection />
    </>
  )
}
