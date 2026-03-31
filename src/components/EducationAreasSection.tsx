import { motion } from 'framer-motion';
import { ArrowRight, Clock, TrendingUp, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ausbildungImg from '@/assets/training-ausbildung.jpg';
import weiterbildungImg from '@/assets/training-weiterbildung.jpg';
import hochschuleImg from '@/assets/training-hochschule.jpg';
import anerkennungImg from '@/assets/training-anerkennung.jpg';

const educationAreas = [
{
  id: 'ausbildung',
  title: 'Ausbildung',
  description: 'Starte deine Karriere mit einer staatlich anerkannten Ausbildung in zukunftssicheren Gesundheitsberufen.',
  image: ausbildungImg,
  color: 'ausbildung',
  bgClass: 'category-ausbildung',
  href: '/ausbildung',
  icon: GraduationCap
},
{
  id: 'weiterbildung',
  title: 'Fort- und Weiterbildung',
  description: 'Erweitern Sie Ihre Qualifikationen mit DKG- und ICW-zertifizierten Weiterbildungen.',
  image: weiterbildungImg,
  color: 'weiterbildung',
  bgClass: 'category-weiterbildung',
  href: '/weiterbildung',
  icon: TrendingUp
},
{
  id: 'hochschule',
  label: 'Hochschule',
  title: 'Akademische Weiterbildung',
  description: 'Verbinden Sie akademisches Studium mit praktischer Erfahrung im dualen System.',
  image: hochschuleImg,
  color: 'hochschule',
  bgClass: 'category-hochschule',
  href: '/hochschule',
  icon: GraduationCap
},
{
  id: 'anerkennung',
  title: 'Internationale Anerkennung',
  description: 'Wir unterstützen Sie auf dem Weg zur Anerkennung Ihres ausländischen Berufsabschlusses.',
  image: anerkennungImg,
  color: 'anerkennung',
  bgClass: 'category-anerkennung',
  href: '/anerkennung',
  icon: Clock
}];


export const EducationAreasSection = () => {
  return (
    <section className="py-16 md:py-28 bg-muted/30 relative overflow-hidden" id="bildungsangebote">
      {/* Geometric Background - filled squares for white bg */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-16 right-[8%] w-24 h-24 bg-primary/5 rotate-12" />
        <div className="absolute bottom-20 left-[5%] w-16 h-16 border-2 border-primary/8 -rotate-6" />
        <div className="absolute top-[60%] right-[3%] w-12 h-12 border-2 border-primary/8 rotate-45" />
      </div>
      
      <div className="container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16">
          
          <span className="inline-block px-4 py-1 bg-primary/10 text-primary font-medium text-sm uppercase tracking-wider rounded-full mb-4">
            Akademie der Gesundheit
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl mt-3 mb-4 font-semibold">
            Unsere Bildungsangebote
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ob Ausbildung, Weiterbildung, Studium oder Anerkennung – wir begleiten Sie 
            auf Ihrem Karriereweg in den Gesundheitsberufen.
          </p>
        </motion.div>

        {/* Education Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {educationAreas.map((area, index) =>
          <motion.div
            key={area.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -3 }}
            className="group cursor-pointer">
            
              <a
              href={area.href}
              className="flex flex-col bg-card overflow-hidden shadow-soft hover:shadow-lg transition-all duration-300 h-full border-l-4"
              style={{ borderColor: `hsl(var(--${area.color}))` }}>
              
                {/* Image Container */}
                <div className="relative h-48 overflow-hidden flex-shrink-0">
                  <img
                  src={area.image}
                  alt={area.title}
                  className="w-full h-full object-cover transition-transform duration-500" />
                
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {area.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 line-clamp-3">
                    {area.description}
                  </p>
                  <div className="mt-auto">
                    <span className="flex items-center gap-2 font-medium text-primary">
                      <span>Mehr erfahren</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
                    </span>
                  </div>
                </div>
              </a>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

};