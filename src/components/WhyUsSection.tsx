import { motion } from 'framer-motion';
import { Heart, Shield, TrendingUp, Users, MapPin, Award, Sparkles, GraduationCap } from 'lucide-react';

const reasons = [
  {
    icon: Shield,
    title: 'Staatlich anerkannt & DKG-zertifiziert',
    description: 'Höchste Qualitätsstandards, bestätigt durch unabhängige Zertifizierungen.',
    color: 'primary',
  },
  {
    icon: TrendingUp,
    title: '100% Jobgarantie',
    description: 'Unsere Absolvent:innen sind auf dem Arbeitsmarkt hoch begehrt – Übernahmequote nahezu 100%.',
    color: 'ausbildung',
  },
  {
    icon: Heart,
    title: 'Persönliche Betreuung',
    description: 'Kleine Lerngruppen, engagierte Dozent:innen und individuelle Förderung.',
    color: 'anerkennung',
  },
  {
    icon: GraduationCap,
    title: '30+ Jahre Erfahrung',
    description: 'Seit über drei Jahrzehnten bilden wir erfolgreich Fachkräfte im Gesundheitswesen aus.',
    color: 'weiterbildung',
  },
  {
    icon: MapPin,
    title: '8 Standorte in der Region',
    description: 'Flexibel und erreichbar – immer ein Campus in deiner Nähe in Berlin & Brandenburg.',
    color: 'hochschule',
  },
  {
    icon: Users,
    title: 'Starkes Netzwerk',
    description: 'Kooperationen mit Charité, Vivantes, Helios und weiteren renommierten Partnern.',
    color: 'primary',
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

const WhyUsSection = () => {
  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-ausbildung/5 via-background to-hochschule/5" id="warum-wir">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            <Sparkles className="w-4 h-4" />
            Warum die Akademie der Gesundheit?
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            6 Gründe, die für uns sprechen
          </h2>
          <p className="text-lg text-muted-foreground">
            Wir vereinen Tradition mit Innovation und bieten dir die besten Voraussetzungen 
            für eine erfolgreiche Karriere im Gesundheitswesen.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              variants={item}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group relative bg-card rounded-2xl p-7 shadow-card hover:shadow-card-hover transition-shadow overflow-hidden"
            >
              {/* Top accent bar */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-${reason.color} opacity-60 group-hover:opacity-100 transition-opacity`} />

              <motion.div
                className={`w-14 h-14 rounded-xl bg-${reason.color}/10 flex items-center justify-center mb-5`}
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <reason.icon className={`w-7 h-7 text-${reason.color}`} />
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

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground">
            Überzeuge dich selbst – <a href="#kontakt" className="text-primary font-semibold hover:underline underline-offset-4 transition-colors">kontaktiere uns</a> für eine persönliche Beratung.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyUsSection;
