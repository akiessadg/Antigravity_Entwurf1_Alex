import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PartnersSection } from '@/components/PartnersSection';

const Mitgliedsunternehmen = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-32 md:pt-36">
        <PartnersSection />
      </main>
      <Footer />
    </div>
  );
};

export default Mitgliedsunternehmen;
