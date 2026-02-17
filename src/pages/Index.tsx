import Header from '@/components/Header';
import Hero from '@/components/Hero';
import TrustSection from '@/components/TrustSection';
import WhyUsSection from '@/components/WhyUsSection';
import BildungsbereicheSection from '@/components/BildungsbereicheSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import SocialFeedSection from '@/components/SocialFeedSection';
import FAQSection from '@/components/FAQSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import ScrollLine from '@/components/ScrollLine';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Signature scrolling line */}
      <ScrollLine />
      
      {/* Header with navigation */}
      <Header />
      
      {/* Hero section */}
      <Hero />
      
      {/* Trust signals - certifications & partners */}
      <TrustSection />
      
      {/* Warum Wir - USPs */}
      <WhyUsSection />
      
      {/* Bildungsbereiche - main navigation cards */}
      <BildungsbereicheSection />
      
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
