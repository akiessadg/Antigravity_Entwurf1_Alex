import { motion } from 'framer-motion';
import { Newspaper, Play, Calendar, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const newsItems = [
  {
    type: 'press',
    date: '15. Januar 2026',
    title: 'Akademie der Gesundheit eröffnet neuen Simulationsraum',
    excerpt: 'Modernste Ausstattung für praxisnahe Ausbildung in der Pflege.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400',
  },
  {
    type: 'tv',
    date: '10. Januar 2026',
    title: 'rbb Bericht: Fachkräftemangel in der Pflege',
    excerpt: 'Unsere Akademie im Fokus: Wie wir dem Fachkräftemangel begegnen.',
    image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=400',
  },
  {
    type: 'event',
    date: '25. Januar 2026',
    title: 'Tag der offenen Tür am Campus Berlin-Buch',
    excerpt: 'Lernen Sie unsere Ausbildungsangebote kennen und sprechen Sie mit Dozenten.',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400',
  },
];

export const NewsSection = () => {
  return (
    <section className="py-16 md:py-28 bg-primary/5 relative overflow-hidden">
      {/* Geometric Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 right-[10%] w-24 h-24 border-2 border-primary/10 rotate-12" />
        <div className="absolute bottom-10 left-[5%] w-16 h-16 border-2 border-primary/10 -rotate-6" />
      </div>

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
            <div>
              <span className="inline-block px-4 py-1 bg-primary/10 text-primary font-medium text-sm uppercase tracking-wider rounded-full mb-6">
                Aktuelles
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
                News & Pressemitteilungen
              </h2>
            </div>
            <Button className="mt-4 md:mt-0" asChild>
              <a href="/aktuelles">
                Alle Neuigkeiten
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {newsItems.map((item, index) => (
              <motion.a
                key={item.title}
                href="#"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -6, scale: 1.01 }}
                className="group bg-card overflow-hidden shadow-soft border border-border/50 hover:shadow-lg transition-all duration-300 border-l-4 border-l-primary cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-primary text-primary-foreground">
                      {item.type === 'press' && <Newspaper className="w-3 h-3" />}
                      {item.type === 'tv' && <Play className="w-3 h-3" />}
                      {item.type === 'event' && <Calendar className="w-3 h-3" />}
                      {item.type === 'press' ? 'Presse' : item.type === 'tv' ? 'TV-Beitrag' : 'Event'}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-sm text-muted-foreground mb-2">{item.date}</div>
                  <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">{item.excerpt}</p>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
