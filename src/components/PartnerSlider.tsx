import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

import partnerGlgKlinikum from '@/assets/partner-glg-klinikum.png';
import partnerGlg from '@/assets/partner-glg.png';
import partnerStephanus from '@/assets/partner-stephanus.png';
import partnerImmanuel from '@/assets/partner-immanuel.png';
import partnerGlgAmbulant from '@/assets/partner-glg-ambulant.png';
import partnerSana from '@/assets/partner-sana.png';
import partnerBkk from '@/assets/partner-bkk.png';
import partnerVolkssolidaritaet from '@/assets/partner-volkssolidaritaet.png';
import partnerLafim from '@/assets/partner-lafim.png';
import partnerJohanniter from '@/assets/partner-johanniter.png';
import partnerSeelow from '@/assets/partner-seelow.png';
import partnerMszUckermark from '@/assets/partner-msz-uckermark.png';

const partners = [
{ name: 'Werner Forßmann Klinikum', logo: partnerGlgKlinikum },
{ name: 'GLG Gesellschaft', logo: partnerGlg },
{ name: 'Stephanus Stiftung', logo: partnerStephanus },
{ name: 'Immanuel Kliniken', logo: partnerImmanuel },
{ name: 'GLG Ambulant', logo: partnerGlgAmbulant },
{ name: 'Volkssolidarität', logo: partnerVolkssolidaritaet },
{ name: 'Johanniter', logo: partnerJohanniter },
{ name: 'Sana Kliniken', logo: partnerSana },
{ name: 'BKK PflegeFinder', logo: partnerBkk },
{ name: 'Lafim-Diakonie', logo: partnerLafim },
{ name: 'Seelow', logo: partnerSeelow },
{ name: 'MSZ Uckermark', logo: partnerMszUckermark }];


export const PartnerSlider = () => {
  const duplicated = [...partners, ...partners];

  return (
    <section className="py-28 bg-background overflow-hidden">
      <div className="container mb-10">
        <div className="relative flex flex-col items-center min-h-[40px]">
          <h2 className="text-3xl md:text-4xl font-semibold lg:text-5xl text-center">
            Unsere Praxispartner
          </h2>
          <div className="sm:absolute sm:right-0 sm:top-1/2 sm:-translate-y-1/2 flex items-center shrink-0 mt-4 sm:mt-0">
            <a href="/praxiseinrichtungen" className="group flex items-center gap-2 font-medium text-primary hover:underline transition-colors">
              <span>Alle ansehen</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
            </a>
          </div>
        </div>
      </div>

      <div className="relative mt-16">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div className="flex overflow-hidden py-[20px]">
          <motion.div
            className="flex items-center gap-14 shrink-0"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: 35,
                ease: 'linear'
              }
            }}>
            
            {duplicated.map((partner, index) =>
            <div
              key={`${partner.name}-${index}`}
              className="flex items-center justify-center shrink-0"
              style={{ width: '160px', height: '64px' }}>
              
                  <img
                src={partner.logo}
                alt={partner.name}
                className="max-h-[56px] max-w-[150px] w-auto object-contain hover:scale-110 transition-transform duration-300"
                style={{ mixBlendMode: 'multiply' }} />
              
                </div>
            )}
          </motion.div>
        </div>
      </div>

    </section>);

};