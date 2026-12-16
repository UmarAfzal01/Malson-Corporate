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

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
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