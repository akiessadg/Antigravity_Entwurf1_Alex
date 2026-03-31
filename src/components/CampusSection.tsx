import { motion } from 'framer-motion';
import { TreePine, BookOpen, Coffee, Bus, Wifi, MapPin } from 'lucide-react';

import locationBerlin from '@/assets/location-berlin-buch.jpg';
import gallerySimulation from '@/assets/gallery-simulation.jpg';
import galleryTeamarbeit from '@/assets/gallery-teamarbeit.jpg';

const features = [
  {
    icon: TreePine,
    title: 'Lernen im Grünen',
    description: 'Idyllische Lage fernab der Hektik',
  },
  {
    icon: BookOpen,
    title: 'Moderne Ausstattung',
    description: 'Skills Labs & Simulationsräume',
  },
  {
    icon: Coffee,
    title: 'Campusleben',
    description: 'Mensa, Aufenthaltsräume & mehr',
  },
  {
    icon: Bus,
    title: 'Gute Anbindung',
    description: 'ÖPNV direkt vor der Tür',
  },
  {
    icon: Wifi,
    title: 'Digital Learning',
    description: 'E-Learning Plattformen',
  },
  {
    icon: MapPin,
    title: '5 Standorte',
    description: 'Berlin & Brandenburg',
  },
];

export const CampusSection = () => {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-ausbildung/5 via-background to-ausbildung/3 relative overflow-hidden">
      <div className="container relative z-10">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-1 bg-ausbildung/10 text-ausbildung font-medium text-sm uppercase tracking-wider mb-6 rounded-full">
              Unsere Standorte
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold mb-6">
              Lernen in inspirierender{' '}
              <span className="text-ausbildung">Umgebung</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-10">
              An unseren Campusstandorten in Berlin-Buch und Eberswalde erwartet dich eine moderne Lernumgebung eingebettet in viel Grün – perfekt zum konzentrierten Lernen und Entspannen.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.06 }}
                    className="flex items-start gap-3 p-3 rounded-lg hover:bg-card hover:shadow-soft transition-all duration-300"
                  >
                    <div className="w-10 h-10 shrink-0 bg-ausbildung/10 rounded-lg flex items-center justify-center">
                      <Icon className="w-5 h-5 text-ausbildung" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm">{feature.title}</h4>
                      <p className="text-xs text-muted-foreground">{feature.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column - Image Grid */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="hidden md:grid grid-cols-5 grid-rows-3 gap-3 h-[360px] lg:h-[480px]"
          >
            <div className="col-span-3 row-span-1 rounded-xl overflow-hidden shadow-medium">
              <img src={locationBerlin} alt="Campus Berlin-Buch" className="w-full h-full object-cover" />
            </div>
            <div className="col-span-2 row-span-1 rounded-xl overflow-hidden shadow-medium">
              <img src={gallerySimulation} alt="Simulationsräume" className="w-full h-full object-cover" />
            </div>
            <div className="col-span-3 row-span-1 rounded-xl overflow-hidden shadow-medium">
              <img src={galleryTeamarbeit} alt="Teamarbeit" className="w-full h-full object-cover" />
            </div>
            <div className="col-span-2 row-span-2 rounded-xl overflow-hidden shadow-medium">
              <img src={galleryTeamarbeit} alt="Praxis" className="w-full h-full object-cover object-left" />
            </div>
            <div className="col-span-3 row-span-1 rounded-xl overflow-hidden shadow-medium">
              <img src={gallerySimulation} alt="Skills Lab" className="w-full h-full object-cover" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
