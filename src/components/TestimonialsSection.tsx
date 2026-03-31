import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

import badgeProvenExpert from '@/assets/badge-provenexpert.png';
import badgeGoogle from '@/assets/badge-google.png';
import badgeTrustpilot from '@/assets/badge-trustpilot.png';
import badgeKununu from '@/assets/badge-kununu.png';

const reviewBadges = [
  { name: 'ProvenExpert', logo: badgeProvenExpert },
  { name: 'Google Reviews', logo: badgeGoogle },
  { name: 'Trustpilot', logo: badgeTrustpilot },
  { name: 'kununu', logo: badgeKununu },
];

const testimonials = [
{
  name: 'Sarah M.',
  role: 'Absolventin Pflegefachfrau',
  content: 'Die Ausbildung an der Akademie war die beste Entscheidung. Die praktische Orientierung und die herzliche Betreuung haben mir den perfekten Start ins Berufsleben ermöglicht.',
  rating: 5,
  image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
  color: 'ausbildung'
},
{
  name: 'Michael K.',
  role: 'Weiterbildung Intensivpflege',
  content: 'Die DKG-zertifizierte Weiterbildung hat meine Karrierechancen enorm verbessert. Kompetente Dozenten und flexible Zeiten – perfekt für Berufstätige.',
  rating: 5,
  image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
  color: 'weiterbildung'
},
{
  name: 'Elif A.',
  role: 'Internationale Fachkraft',
  content: 'Der Anpassungslehrgang hat mir geholfen, meinen Abschluss in Deutschland anerkennen zu lassen. Die individuelle Betreuung war außergewöhnlich.',
  rating: 5,
  image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elif',
  color: 'anerkennung'
},
{
  name: 'Jonas L.',
  role: 'Dualer Student Health Care',
  content: 'Studieren und gleichzeitig Geld verdienen – das duale Studium bietet das Beste aus beiden Welten. Die Praxisphasen sind unglaublich wertvoll.',
  rating: 5,
  image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jonas',
  color: 'hochschule'
}];


export const TestimonialsSection = () => {
  return (
    <section className="py-16 md:py-28 bg-muted/30 relative overflow-hidden">
      {/* Geometric Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-12 right-[6%] w-20 h-20 border-2 border-primary/8 rotate-12" />
        <div className="absolute bottom-16 left-[4%] w-28 h-28 bg-primary/5 -rotate-6" />
      </div>

      <div className="container relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16">
          
          <span className="inline-block px-4 py-1 bg-primary/10 text-primary font-medium text-sm uppercase tracking-wider rounded-full mb-6">Testimonials</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl mb-6 font-semibold">
            Was unsere Teilnehmer sagen
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Erfahren Sie aus erster Hand, wie unsere Bildungsangebote Karrieren transformieren.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) =>
          <motion.div
            key={testimonial.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-card p-6 lg:p-8 shadow-soft hover:shadow-medium relative transition-all duration-300 cursor-pointer group border-l-4"
            style={{ borderColor: `hsl(var(--${testimonial.color}))` }}>
            

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) =>
              <Star key={i} className="w-4 h-4 fill-hochschule text-hochschule" />
              )}
              </div>

              {/* Content */}
              <p className="text-foreground mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-12 h-12 rounded-full bg-muted" />
              
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Review Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14">
          
          <div className="border-t border-primary/10" />
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 py-10">
            <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider shrink-0">Bekannt auf</span>
            {reviewBadges.map((badge) => (
              <button
                key={badge.name}
                className="group cursor-pointer bg-transparent border-none p-0"
                title={badge.name}
              >
                <img
                  src={badge.logo}
                  alt={`${badge.name} Bewertung`}
                  className="h-16 md:h-20 object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </button>
            ))}
          </div>
          <div className="border-t border-primary/10" />
        </motion.div>
      </div>
    </section>);

};