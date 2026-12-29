import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import AboutParallax from '@/components/AboutParallax';
import GroupBenefitsAccordion from '@/components/GroupBenefitsAccordion';
import LogosAndPillars from '@/components/LogosAndPillars';
import VisualShowcaseSlider from '@/components/VisualShowcaseSlider';
import SolutionsDonutAndStats from '@/components/SolutionsDonutAndStats';
import TestimonialParallaxBanner from '@/components/TestimonialParallaxBanner';
import EngagementModelsAndFooter from '@/components/EngagementModelsAndFooter';
import AdvisoryPlans from '@/components/AdvisoryPlans';
import ReflectionCaseSection from '@/components/ReflectionCaseSection';
import AboutCheckerboardSection from '@/components/AboutCheckerboardSection';
import AdvisoryBannerSection from '@/components/AdvisoryBannerSection';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      {/* <ReflectionCaseSection
        imageSrc="/images/hero/hero-banner.jpeg"
        mode="white"
        opacity={0.4}
        speed={5}
      />
      <AboutCheckerboardSection />
      <AdvisoryBannerSection /> */}
      <Hero />
      <AboutParallax />
      <GroupBenefitsAccordion />
      {/* <LogosAndPillars /> */}
      {/* <AdvisoryPlans/> */}
      <VisualShowcaseSlider />
      <SolutionsDonutAndStats />
      <TestimonialParallaxBanner />
      <EngagementModelsAndFooter />
    </main>
  );
}