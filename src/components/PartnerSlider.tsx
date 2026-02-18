import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

import sanaLogo from '@/assets/partners/sana.png';
import bkkLogo from '@/assets/partners/bkk.png';
import glgWernerLogo from '@/assets/partners/glg-werner.png';
import glgLogo from '@/assets/partners/glg.png';
import stephanusLogo from '@/assets/partners/stephanus.png';
import umPflegedienstLogo from '@/assets/partners/um-pflegedienst.png';
import aktionSonnenscheinLogo from '@/assets/partners/aktion-sonnenschein.png';
import awoSchwedtLogo from '@/assets/partners/awo-schwedt.png';
import awoBarnimLogo from '@/assets/partners/awo-barnim.png';

const partners = [
  { name: 'Sana Krankenhaus Templin', logo: sanaLogo },
  { name: 'BKK PflegeFinder', logo: bkkLogo },
  { name: 'GLG Werner Forßmann Klinikum', logo: glgWernerLogo },
  { name: 'GLG Gesellschaft für Leben und Gesundheit', logo: glgLogo },
  { name: 'Stephanus Stiftung', logo: stephanusLogo },
  { name: 'BAR/UM Ambulanter Pflegedienst', logo: umPflegedienstLogo },
  { name: 'Aktion Sonnenschein', logo: aktionSonnenscheinLogo },
  { name: 'AWO Ortsverein Schwedt e.V.', logo: awoSchwedtLogo },
  { name: 'AWO Barnim', logo: awoBarnimLogo },
];

const certifications = [
  'DKG zertifiziert',
  'ICW anerkannt',
  'Staatlich anerkannt',
  'AZAV zugelassen',
];

const PartnerSlider = () => {
  const doubled = [...partners, ...partners];

  return (
    <section className="py-16 bg-background border-y border-border overflow-hidden">
      <div className="container mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h3 className="font-display text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-6">
            Zertifizierungen & Qualitätssiegel
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-primary/5 border border-primary/10"
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span className="font-medium text-foreground">{cert}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Partner Slider */}
      <div>
        <h3 className="font-display text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-6 text-center">
          Unsere Kooperationspartner
        </h3>
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

          <motion.div
            className="flex gap-8 items-center w-max"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: 30,
                ease: 'linear',
              },
            }}
          >
            {doubled.map((partner, index) => (
              <div
                key={index}
                className="flex-shrink-0 px-6 py-4 rounded-xl bg-muted/30 border border-border hover:border-primary/30 hover:bg-primary/5 transition-colors cursor-pointer flex items-center justify-center h-20"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="h-12 w-auto max-w-[180px] object-contain grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PartnerSlider;
