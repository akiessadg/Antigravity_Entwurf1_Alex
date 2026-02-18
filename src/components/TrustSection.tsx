import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const partners = [
  { name: 'Charité', type: 'Kooperationspartner' },
  { name: 'Vivantes', type: 'Kooperationspartner' },
  { name: 'DRK Kliniken', type: 'Kooperationspartner' },
  { name: 'Helios', type: 'Kooperationspartner' },
  { name: 'Immanuel Kliniken', type: 'Kooperationspartner' },
  { name: 'Johanniter', type: 'Kooperationspartner' },
];

const certifications = [
  'DKG zertifiziert',
  'ICW anerkannt',
  'Staatlich anerkannt',
  'AZAV zugelassen',
];

const TrustSection = () => {
  return (
    <section className="py-16 bg-background border-y border-border">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="font-display text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-6">
              Zertifizierungen & Qualitätssiegel
            </h3>
            <div className="flex flex-wrap gap-3">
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

          {/* Partners */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="font-display text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-6">
              Unsere Kooperationspartner
            </h3>
            <div className="flex flex-wrap gap-4">
              {partners.map((partner, index) => (
                <motion.div
                  key={index}
                  className="px-5 py-3 rounded-full bg-muted/50 border border-border hover:border-primary/30 hover:bg-primary/5 transition-colors cursor-pointer"
                  whileHover={{ scale: 1.05, y: -2 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <span className="font-semibold text-foreground">{partner.name}</span>
                </motion.div>
              ))}
            </div>
            <a
              href="#kooperationspartner"
              className="inline-flex items-center gap-2 mt-4 text-primary font-medium text-sm hover:underline"
            >
              Alle Kooperationspartner →
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
