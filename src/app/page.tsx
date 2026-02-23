import HeroSection from '@/sections/Hero';
import DisciplinesSection from '@/sections/Disciplines';
import FacilitiesSection from '@/sections/Facilities';
import AboutSection from '@/sections/About';
import PricingSection from '@/sections/Pricing';
import Footer from '@/sections/Footer';

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <DisciplinesSection />
      <FacilitiesSection />
      <AboutSection />
      <PricingSection />
      <Footer />
    </main>
  );
}
