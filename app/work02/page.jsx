import Navbar from "@/components/Navbar";
import EngagementModelsAndFooter from "@/components/EngagementModelsAndFooter";
import MetalworkPage from "@/components/MetalworkPage";
import ReflectionCaseSection from "@/components/ReflectionCaseSection";
import AboutCheckerboardSection from "@/components/AboutCheckerboardSection";
import AdvisoryBannerSection from "@/components/AdvisoryBannerSection";
import CloudTowerParallaxSection from "@/components/CloudTowerParallaxSection";
import LogoCarouselSection from "@/components/LogoCarouselSection";
import BuildingCloudParallaxSection from "@/components/BuildingCloudParallaxSection";
import CapabilitiesCardsSection from "@/components/CapabilitiesCardsSection";
import SiteFooter from "@/components/SiteFooter";

export default function Work02() {
  return (
    <>
      <Navbar />
      {/* <BuildingCloudParallaxSection/> */}
      <ReflectionCaseSection
        imageSrc="/images/hero/hero-banner.jpeg"
        mode="white"
        opacity={0.4}
        speed={5}
        />
      <LogoCarouselSection/>
      <CloudTowerParallaxSection />
      <AboutCheckerboardSection />
      <CapabilitiesCardsSection/>
      <AdvisoryBannerSection />
      <SiteFooter/>
    </>
  );
}
