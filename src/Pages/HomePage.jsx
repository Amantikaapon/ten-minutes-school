import FaqSection from "../components/LandinPageComponents/FreqAskedQuestion";
import HeroSection from "../components/LandinPageComponents/Hero";
import OfflineCentersSection from "../components/LandinPageComponents/OfflineCentersSection";
import PlatformStat from "../components/LandinPageComponents/PlatformStat";
import StudentTestimonial from "../components/LandinPageComponents/StudentTestimonial";
import WhyChooseUs from "../components/LandinPageComponents/WhyChooseUs";

export default function HomePage() {
  return (
    <>
    <main>

    <HeroSection />
    <StudentTestimonial/>
    <WhyChooseUs/>
    <OfflineCentersSection />
    <PlatformStat />
    <FaqSection />
    </main>
    
    </>
  )
}
