import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

import partnerSana from '@/assets/partner-sana.png';
import partnerBkk from '@/assets/partner-bkk.png';
import partnerGlgKlinikum from '@/assets/partner-glg-klinikum.png';
import partnerGlg from '@/assets/partner-glg.png';
import partnerStephanus from '@/assets/partner-stephanus.png';
import partnerLafim from '@/assets/partner-lafim.png';
import partnerVolkssolidaritaet from '@/assets/partner-volkssolidaritaet.png';
import partnerImmanuel from '@/assets/partner-immanuel.png';

const members = [
{ name: 'Sana Krankenhaus Templin', category: 'Klinik', logo: partnerSana },
{ name: 'Werner Forßmann Klinikum', category: 'Krankenhaus', logo: partnerGlgKlinikum },
{ name: 'Stephanus Stiftung', category: 'Pflegeeinrichtung', logo: partnerStephanus },
{ name: 'Immanuel Klinikum Bernau', category: 'Rehabilitationsklinik', logo: partnerImmanuel },
{ name: 'BKK PflegeFinder', category: 'Ambulanter Dienst', logo: partnerBkk },
{ name: 'GLG Gesellschaft', category: 'Gesundheitszentrum', logo: partnerGlg },
{ name: 'Lafim-Diakonie', category: 'Therapieeinrichtung', logo: partnerLafim },
{ name: 'Volkssolidarität Barnim', category: 'Sozialeinrichtung', logo: partnerVolkssolidaritaet }];


export const PartnersSection = () => {
  return (
    <section className="py-16 md:py-28 bg-muted/30 relative overflow-hidden">
      {/* Geometric Background - outlined squares for tinted bg */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 right-[10%] w-24 h-24 bg-primary/5 rotate-12" />
        <div className="absolute bottom-16 left-[5%] w-14 h-14 border-2 border-primary/8 -rotate-6" />
        <div className="absolute top-[55%] left-[12%] w-10 h-10 border-2 border-primary/8 rotate-45" />
      </div>

      <div className="container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative flex items-center justify-center min-h-[40px] mb-12">
          
          <h2 className="text-3xl md:text-4xl font-semibold lg:text-4xl text-center">
            Unsere Mitgliedsunternehmen
          </h2>
          <div className="sm:absolute sm:right-0 flex items-center shrink-0">
            <a href="/partner/mitgliedsunternehmen" className="group flex items-center gap-2 font-medium text-primary hover:underline transition-colors">
              <span>Alle ansehen</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
            </a>
          </div>
        </motion.div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-12">
          {members.map((member, index) =>
          <motion.div
            key={member.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="group bg-card p-4 sm:p-6 shadow-soft hover:shadow-medium transition-all duration-300 border-l-4 border-primary">
            
              <div className="w-full h-16 mb-4 flex items-center justify-start">
                <img
                src={member.logo}
                alt={member.name}
                className="max-h-14 max-w-[140px] object-contain group-hover:scale-110 transition-transform duration-300"
                style={{ mixBlendMode: 'multiply' }} />
              
              </div>
              <h3 className="font-bold mb-1 group-hover:text-primary transition-colors text-sm">
                {member.name}
              </h3>
              <p className="text-xs text-muted-foreground">{member.category}</p>
            </motion.div>
          )}
        </div>

      </div>
    </section>);

};