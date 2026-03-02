import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import DecoShapes from '@/components/DecoShapes';

const accentColors: Record<string, string> = {
  ausbildung: 'hsl(185, 100%, 45%)',
  weiterbildung: 'hsl(80, 100%, 40%)',
  hochschule: 'hsl(28, 100%, 55%)',
  anerkennung: 'hsl(335, 85%, 45%)',
};

const testimonials = [
  {
    name: 'Sarah M.',
    role: 'Pflegeauszubildende',
    rating: 5,
    text: 'Die Ausbildung an der Akademie hat mir nicht nur fachliches Wissen vermittelt, sondern auch meine Leidenschaft für den Pflegeberuf gestärkt. Die Dozenten sind super engagiert!',
    color: 'ausbildung',
  },
  {
    name: 'Michael K.',
    role: 'Wundexperte ICW',
    rating: 5,
    text: 'Die Weiterbildung zum Wundexperten war sehr praxisnah und hat mich beruflich weitergebracht. Die Zertifizierung öffnet viele Türen.',
    color: 'weiterbildung',
  },
  {
    name: 'Dr. Lisa Weber',
    role: 'Studienabsolventin',
    rating: 5,
    text: 'Das duale Studium war die beste Entscheidung. Ich konnte Theorie und Praxis perfekt verbinden und hatte gleichzeitig finanzielle Sicherheit.',
    color: 'hochschule',
  },
  {
    name: 'Ana Rodriguez',
    role: 'Internationale Pflegekraft',
    rating: 5,
    text: 'Dank der Unterstützung bei der Anerkennung meines Abschlusses arbeite ich jetzt als anerkannte Pflegefachkraft in Berlin. Vielen Dank!',
    color: 'anerkennung',
  },
];

const TestimonialsSection = () => {
  return (
    <section className="relative py-20 lg:py-32 bg-primary/5 overflow-hidden" id="bewertungen">
      <DecoShapes shapes={[
        { type: 'outline', color: '185, 100%, 45%', width: 200, height: 160, rotate: 10, top: '6%', left: '-3%', opacity: 0.18 },
        { type: 'filled', color: '28, 100%, 55%', width: 140, height: 110, rotate: -15, bottom: '8%', right: '-2%', opacity: 0.06 },
      ]} />
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Was unsere <span className="text-primary">Teilnehmenden sagen</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Echte Stimmen von Menschen, die ihre Karriere mit uns gestartet oder weiterentwickelt haben.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="relative bg-card rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-shadow"
            >
               <div
                 className="absolute top-6 right-6 w-10 h-10 rounded-xl flex items-center justify-center"
                 style={{ backgroundColor: `${accentColors[testimonial.color]}15` }}
               >
                <Quote className="w-5 h-5" style={{ color: accentColors[testimonial.color] }} />
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.08 }}
                  >
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  </motion.div>
                ))}
              </div>

              <p className="text-foreground text-lg leading-relaxed mb-6">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="font-display font-bold text-lg text-primary">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>

              
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
