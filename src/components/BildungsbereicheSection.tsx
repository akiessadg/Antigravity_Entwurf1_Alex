import { motion } from 'framer-motion';
import { ArrowRight, GraduationCap, BookOpen, School, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';

const bildungsbereiche = [
  {
    id: 'ausbildung',
    icon: GraduationCap,
    title: 'Ausbildung',
    description: 'Starte deine Karriere mit einer fundierten Berufsausbildung im Gesundheitswesen.',
    highlights: ['Attraktive Vergütung', 'Praxisnahe Ausbildung', 'Beste Jobaussichten'],
    cta: 'Ausbildungen entdecken',
    color: 'ausbildung',
    variant: 'ausbildung' as const,
  },
  {
    id: 'weiterbildung',
    icon: BookOpen,
    title: 'Weiterbildung',
    description: 'Erweitere deine Kompetenzen mit zertifizierten Fachweiterbildungen.',
    highlights: ['DKG & ICW zertifiziert', 'Berufsbegleitend möglich', 'Karriereboost'],
    cta: 'Weiterbildungen ansehen',
    color: 'weiterbildung',
    variant: 'weiterbildung' as const,
  },
  {
    id: 'hochschule',
    icon: School,
    title: 'Hochschule',
    description: 'Verbinde akademische Exzellenz mit den Vorteilen des dualen Studiums.',
    highlights: ['Duales Studium', 'Akademischer Abschluss', 'Finanzielle Vorteile'],
    cta: 'Studiengänge erkunden',
    color: 'hochschule',
    variant: 'hochschule' as const,
  },
  {
    id: 'anerkennung',
    icon: Globe,
    title: 'Anerkennung',
    description: 'Lass deinen internationalen Berufsabschluss in Deutschland anerkennen.',
    highlights: ['Qualifizierungskurse', 'Sprachförderung', 'Individuelle Beratung'],
    cta: 'Mehr erfahren',
    color: 'anerkennung',
    variant: 'anerkennung' as const,
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const BildungsbereicheSection = () => {
  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-weiterbildung/5 via-muted/30 to-anerkennung/5" id="bildungsbereiche">
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Unsere Bildungsbereiche
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Finde den passenden Weg für deine Zukunft
          </h2>
          <p className="text-lg text-muted-foreground">
            Ob Ausbildung, Weiterbildung, Studium oder Berufsanerkennung – 
            wir begleiten dich auf deinem individuellen Karriereweg.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {bildungsbereiche.map((bereich) => (
            <motion.div
              key={bereich.id}
              variants={item}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="group relative bg-card rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-shadow overflow-hidden"
            >
              {/* Accent line */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-${bereich.color}`} />
              
              {/* Icon */}
              <motion.div
                className={`w-14 h-14 rounded-xl bg-${bereich.color}/10 flex items-center justify-center mb-5`}
                whileHover={{ scale: 1.15, rotate: 5 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <bereich.icon className={`w-7 h-7 text-${bereich.color}`} />
              </motion.div>

              {/* Content */}
              <h3 className="font-display text-xl font-bold text-foreground mb-3">
                {bereich.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-5 leading-relaxed">
                {bereich.description}
              </p>

              {/* Highlights */}
              <ul className="space-y-2 mb-6">
                {bereich.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm">
                    <span className={`w-1.5 h-1.5 rounded-full bg-${bereich.color}`} />
                    <span className="text-foreground">{highlight}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button variant={bereich.variant} size="sm" className="w-full group/btn">
                {bereich.cta}
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default BildungsbereicheSection;
