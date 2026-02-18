import { motion } from 'framer-motion';
import { Award, ShieldCheck, Heart, MapPin, Handshake, GraduationCap } from 'lucide-react';

const reasons = [
  {
    icon: Award,
    title: 'DKG-zertifiziert & staatlich anerkannt',
    description: 'Höchste Qualitätsstandards, anerkannt von der Deutschen Krankenhausgesellschaft und dem Land Berlin/Brandenburg.',
  },
  {
    icon: GraduationCap,
    title: '98 % Jobgarantie',
    description: 'Nahezu alle unserer Absolvent:innen starten direkt nach dem Abschluss ins Berufsleben – oft bei unseren Kooperationspartnern.',
  },
  {
    icon: Heart,
    title: 'Persönliche Betreuung',
    description: 'Kleine Lerngruppen, engagierte Dozent:innen und individuelle Beratung vom ersten Tag bis zum Abschluss.',
  },
  {
    icon: ShieldCheck,
    title: '30+ Jahre Erfahrung',
    description: 'Seit über drei Jahrzehnten bilden wir erfolgreich Fachkräfte im Gesundheitswesen aus und weiter.',
  },
  {
    icon: MapPin,
    title: '8 Standorte in der Region',
    description: 'Campus-Standorte in Berlin und Brandenburg – praxisnah, gut erreichbar und regional verwurzelt.',
  },
  {
    icon: Handshake,
    title: 'Starkes Partner-Netzwerk',
    description: 'Enge Kooperationen mit Charité, Vivantes, Immanuel Albertinen und weiteren führenden Einrichtungen.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

const WhyUsSection = () => {
  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="flex items-center gap-3 justify-center mb-5">
            <span className="h-px w-8 bg-muted-foreground/30" />
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Unsere Stärken</span>
            <span className="h-px w-8 bg-muted-foreground/30" />
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Warum die <span className="text-primary">Akademie der Gesundheit?</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Exzellente Bildung, starke Partnerschaften und echte Perspektiven – entdecke, was uns auszeichnet.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {reasons.map((reason) => (
            <motion.div
              key={reason.title}
              variants={itemVariants}
              className="group relative bg-card rounded-2xl p-8 border border-border card-interactive"
            >
              {/* Icon */}
              <motion.div
                whileHover={{ scale: 1.1, rotate: -6 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5"
              >
                <reason.icon className="w-7 h-7 text-primary" />
              </motion.div>

              <h3 className="font-display text-lg font-bold text-foreground mb-2">
                {reason.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {reason.description}
              </p>

            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyUsSection;
