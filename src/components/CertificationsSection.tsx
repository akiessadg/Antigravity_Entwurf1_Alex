import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

import certDkg from '@/assets/cert-dkg.png';
import certIcw from '@/assets/cert-icw.png';
import certZfu from '@/assets/cert-zfu.png';
import certAzav from '@/assets/cert-azav.png';

const certifications = [
  { name: 'DKG', description: 'Deutsche Krankenhausgesellschaft', logo: certDkg },
  { name: 'ICW', description: 'Initiative Chronische Wunden', logo: certIcw },
  { name: 'ZFU', description: 'Staatliche Zentralstelle für Fernunterricht', logo: certZfu },
  { name: 'AZAV', description: 'Akkreditierung nach AZAV', logo: certAzav },
];

export const CertificationsSection = () => {
  return (
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Geometric Background - filled squares for white bg */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 right-[8%] w-24 h-24 bg-primary/5 rotate-12" />
        <div className="absolute bottom-10 left-[5%] w-16 h-16 bg-weiterbildung/5 -rotate-6" />
      </div>
      <div className="container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            Zertifizierte Exzellenz
          </h2>
        </motion.div>

        {/* Certifications Grid */}
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-16">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group flex flex-col items-center text-center"
            >
              <div className="h-16 mb-3 flex items-center justify-center">
                <img 
                  src={cert.logo} 
                  alt={`${cert.name} Logo`} 
                  className="max-h-14 max-w-[140px] object-contain opacity-70 group-hover:opacity-100 transition-opacity"
                />
              </div>
              <p className="text-sm text-muted-foreground font-medium">{cert.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
