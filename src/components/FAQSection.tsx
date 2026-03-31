import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger } from
'@/components/ui/accordion';

const faqCategories = [
{
  id: 'allgemein',
  label: 'Allgemein',
  faqs: [
  {
    question: 'Welche Bildungsangebote bietet die Akademie der Gesundheit?',
    answer: 'Wir bieten Ausbildungen, Weiterbildungen, duale Studiengänge und Anerkennungsprogramme für internationale Fachkräfte im Gesundheitswesen an. Unsere Standorte befinden sich in Berlin und Brandenburg.'
  },
  {
    question: 'Gibt es Fördermöglichkeiten für Bildungsangebote?',
    answer: 'Ja, es gibt verschiedene Fördermöglichkeiten wie den Bildungsgutschein der Agentur für Arbeit, das Aufstiegs-BAföG oder die Bildungsprämie. Wir beraten Sie gerne zu Ihren individuellen Fördermöglichkeiten.'
  },
  {
    question: 'Welche Zertifizierungen haben Ihre Bildungsangebote?',
    answer: 'Unsere Weiterbildungen sind DKG-zertifiziert (Deutsche Krankenhausgesellschaft) und ICW-zertifiziert (Initiative Chronische Wunden). Alle Ausbildungen sind staatlich anerkannt und unsere Studiengänge akkreditiert.'
  }]

},
{
  id: 'ausbildung',
  label: 'Ausbildung',
  color: 'ausbildung',
  faqs: [
  {
    question: 'Welche Voraussetzungen benötige ich für eine Ausbildung?',
    answer: 'Für die meisten unserer Ausbildungen benötigen Sie mindestens einen mittleren Schulabschluss (MSA). Für einige Berufsbilder, wie z.B. die Physiotherapie, ist ein Abitur oder Fachabitur erforderlich. Gerne beraten wir Sie individuell zu Ihren Möglichkeiten.'
  },
  {
    question: 'Bekomme ich während der Ausbildung ein Gehalt?',
    answer: 'Ja! Unsere Ausbildungen sind vergütet. Die Höhe richtet sich nach dem jeweiligen Tarifvertrag der Praxiseinrichtung und liegt in der Regel zwischen 1.200€ und 1.500€ brutto im ersten Ausbildungsjahr, mit jährlicher Steigerung.'
  },
  {
    question: 'Wie lange dauert eine Ausbildung?',
    answer: 'Die Ausbildungsdauer variiert je nach Berufsbild. Pflegefachfrau/-mann dauert 3 Jahre, Physiotherapie 3 Jahre, und unsere Assistenzberufe wie OTA oder ATA ebenfalls 3 Jahre.'
  }]

},
{
  id: 'weiterbildung',
  label: 'Weiterbildung',
  color: 'weiterbildung',
  faqs: [
  {
    question: 'Sind die Weiterbildungen berufsbegleitend möglich?',
    answer: 'Die meisten unserer Weiterbildungen können berufsbegleitend absolviert werden. Wir bieten flexible Unterrichtszeiten und Blockveranstaltungen an, die sich mit Ihrer Berufstätigkeit vereinbaren lassen.'
  },
  {
    question: 'Welche Weiterbildungen bieten Sie im Bereich Wundmanagement an?',
    answer: 'Wir bieten den Wundexperte ICW Basiskurs sowie die weiterführende Weiterbildung zum Wundmanagement (ICW) an. Beide sind von der Initiative Chronische Wunden zertifiziert.'
  },
  {
    question: 'Wie lange dauern die Weiterbildungen?',
    answer: 'Die Dauer variiert je nach Weiterbildung. Kürzere Kurse wie der Wundexperte Basiskurs dauern ca. 2-3 Monate, während umfassendere Weiterbildungen wie Intensiv- und Anästhesiepflege bis zu 2 Jahre dauern können.'
  }]

},
{
  id: 'studium',
  label: 'Studium',
  color: 'hochschule',
  faqs: [
  {
    question: 'Welche dualen Studiengänge bieten Sie an?',
    answer: 'Wir bieten das duale Studium Pflege (B.Sc.) und Health Care Management an. Beide verbinden akademisches Studium mit praktischer Erfahrung in unseren Kooperationseinrichtungen.'
  },
  {
    question: 'Bekomme ich während des dualen Studiums ein Gehalt?',
    answer: 'Ja, als dual Studierende:r erhalten Sie von Ihrem Praxispartner eine Vergütung während des gesamten Studiums. Die Höhe richtet sich nach dem jeweiligen Tarifvertrag.'
  }]

},
{
  id: 'anerkennung',
  label: 'Internationale Anerkennung',
  color: 'anerkennung',
  faqs: [
  {
    question: 'Wie lange dauert der Anerkennungsprozess für internationale Fachkräfte?',
    answer: 'Der Anpassungslehrgang dauert in der Regel 6-12 Monate, abhängig von Ihren Vorkenntnissen und der Berufsgruppe. Wir begleiten Sie durch den gesamten Prozess und bereiten Sie optimal auf die Kenntnisprüfung vor.'
  },
  {
    question: 'Welche Unterstützung bieten Sie für internationale Fachkräfte?',
    answer: 'Wir bieten umfassende Unterstützung: Sprachkurse, fachliche Vorbereitung auf die Kenntnisprüfung, Anpassungslehrgänge und individuelle Beratung. Viele unserer Dozent:innen haben selbst einen internationalen Hintergrund.'
  },
  {
    question: 'Muss ich Deutsch sprechen können?',
    answer: 'Für die Anerkennung und Berufsausübung ist in der Regel ein B2-Sprachniveau erforderlich. Wir bieten begleitende Sprachförderung an, um Sie auf diesem Weg zu unterstützen.'
  }]

}];


const categoryColorClasses: Record<string, string> = {
  ausbildung: 'bg-ausbildung hover:bg-ausbildung/90 text-white',
  weiterbildung: 'bg-weiterbildung hover:bg-weiterbildung/90 text-white',
  hochschule: 'bg-hochschule hover:bg-hochschule/90 text-white',
  anerkennung: 'bg-anerkennung hover:bg-anerkennung/90 text-white'
};

const categoryBorderClasses: Record<string, string> = {
  ausbildung: 'border-l-ausbildung',
  weiterbildung: 'border-l-weiterbildung',
  hochschule: 'border-l-hochschule',
  anerkennung: 'border-l-anerkennung'
};

export const FAQSection = () => {
  const [activeCategory, setActiveCategory] = useState('allgemein');

  const activeFaqs = faqCategories.find((cat) => cat.id === activeCategory)?.faqs || [];
  const activeColor = faqCategories.find((cat) => cat.id === activeCategory)?.color;

  return (
    <section className="py-16 md:py-28 bg-muted/30 relative overflow-hidden" id="faq">
      {/* Geometric Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-[5%] w-20 h-20 bg-primary/5 rotate-6" />
        <div className="absolute bottom-24 left-[10%] w-16 h-16 border-2 border-primary/8 -rotate-12" />
      </div>

      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12">
            
            <span className="inline-block px-4 py-1 bg-primary/10 text-primary font-medium text-sm uppercase tracking-wider rounded-full mb-6">
              FAQ
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl mb-6 font-semibold">
              Häufig gestellte Fragen
            </h2>
            <p className="text-lg text-muted-foreground">
              Hier finden Sie Antworten auf die wichtigsten Fragen zu unseren Bildungsangeboten.
            </p>
          </motion.div>

          {/* Category Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-1.5 sm:gap-2 mb-10">
            
          {faqCategories.map((category) =>
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-3 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
              activeCategory === category.id ?
              category.color ?
              categoryColorClasses[category.color] :
              'bg-primary text-primary-foreground' :
              category.color ?
              `bg-card border border-border hover:bg-${category.color} hover:text-white` :
              'bg-card border border-border hover:bg-primary hover:text-white'}`
              }>
              
                {category.label}
              </button>
            )}
          </motion.div>

          {/* Separator */}
          <div className="border-t border-primary/10 mb-10" />

          {/* FAQ Accordion */}
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}>
            
            <Accordion type="single" collapsible className="space-y-4">
              {activeFaqs.map((faq, index) =>
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className={`bg-card px-6 shadow-soft hover:shadow-medium transition-all duration-300 border border-border/50 ${
                activeColor ? categoryBorderClasses[activeColor] : 'border-l-primary'} border-l-4`
                }>
                
                  <AccordionTrigger className="text-left hover:no-underline py-5">
                    <span className="font-semibold pr-4">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              )}
            </Accordion>
          </motion.div>

          {/* More Questions CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center">
            
            <p className="text-muted-foreground mb-4">
              Ihre Frage ist nicht dabei?
            </p>
            <Button variant="outline" asChild>
              <a href="#kontakt">
                Kontaktieren Sie uns
                <ArrowDown className="w-4 h-4 ml-2 rotate-180" />
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>);

};