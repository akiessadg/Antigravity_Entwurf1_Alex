import Header from '@/components/Header';
import Hero from '@/components/Hero';
import WhyUsSection from '@/components/WhyUsSection';
import PartnerSlider from '@/components/PartnerSlider';
import BildungsbereicheSection from '@/components/BildungsbereicheSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import SocialFeedSection from '@/components/SocialFeedSection';
import FAQSection from '@/components/FAQSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import ScrollLine from '@/components/ScrollLine';
import GradientDivider from '@/components/GradientDivider';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Signature scrolling line */}
      <ScrollLine />
      
      {/* Header with navigation */}
      <Header />
      
      {/* Hero section */}
      <Hero />
      <GradientDivider />
      
      {/* Bildungsbereiche - main navigation cards */}
      <BildungsbereicheSection />
      <GradientDivider />
      
      {/* Warum Wir - USPs */}
      <WhyUsSection />

      {/* Kooperationspartner Slider */}
      <PartnerSlider />
      <GradientDivider />
      
      {/* Testimonials */}
      <TestimonialsSection />
      <GradientDivider />
      
      {/* Social media feed */}
      <SocialFeedSection />
      <GradientDivider />
      
      {/* FAQ section */}
      <FAQSection />
      <GradientDivider />
      
      {/* Contact section */}
      <ContactSection />
      
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
