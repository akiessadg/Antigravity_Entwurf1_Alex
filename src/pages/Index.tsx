import Header from '@/components/Header';
import Hero from '@/components/Hero';
import GeometricBackground from '@/components/GeometricBackground';
import WhyUsSection from '@/components/WhyUsSection';
import PartnerSlider from '@/components/PartnerSlider';
import BildungsbereicheSection from '@/components/BildungsbereicheSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import SocialFeedSection from '@/components/SocialFeedSection';
import FAQSection from '@/components/FAQSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import ScrollLine from '@/components/ScrollLine';

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative">
      {/* Geometric background decorations */}
      <GeometricBackground />
      {/* Signature scrolling line */}
      <ScrollLine />
      
      {/* Header with navigation */}
      <Header />
      
      {/* Hero section */}
      <Hero />
      
      {/* Bildungsbereiche - main navigation cards */}
      <BildungsbereicheSection />
      
      {/* Warum Wir - USPs */}
      <WhyUsSection />

      {/* Kooperationspartner Slider */}
      <PartnerSlider />
      
      {/* Testimonials */}
      <TestimonialsSection />
      
      {/* Social media feed */}
      <SocialFeedSection />
      
      {/* FAQ section */}
      <FAQSection />
      
      {/* Contact section */}
      <ContactSection />
      
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
