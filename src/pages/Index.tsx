import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { UpcomingCoursesSection } from '@/components/UpcomingCoursesSection';
import { EducationAreasSection } from '@/components/EducationAreasSection';
import { TrustSection } from '@/components/TrustSection';
import { CampusSection } from '@/components/CampusSection';



import { TestimonialsSection } from '@/components/TestimonialsSection';
import { LocationsSection } from '@/components/LocationsSection';

import { SocialMediaSection } from '@/components/SocialMediaSection';
import { FAQSection } from '@/components/FAQSection';
import { Footer } from '@/components/Footer';
import { EducationAdvisor } from '@/components/EducationAdvisor';
import AIChatbot from '@/components/AIChatbot';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <UpcomingCoursesSection />
        <EducationAreasSection />
        <TrustSection />
        <CampusSection />
        
        <TestimonialsSection />
        
        <LocationsSection />
        <FAQSection />
        <SocialMediaSection />
      </main>
      <Footer />
      <EducationAdvisor />
      <AIChatbot />
    </div>
  );
};

export default Index;
