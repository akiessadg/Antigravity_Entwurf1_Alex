import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

interface FAQ {
  question: string;
  answer: string;
}

interface CourseDetailFAQProps {
  faqs: FAQ[];
  color?: 'ausbildung' | 'weiterbildung' | 'hochschule' | 'anerkennung';
}

const borderColorClasses: Record<string, string> = {
  ausbildung: 'border-l-ausbildung',
  weiterbildung: 'border-l-weiterbildung',
  hochschule: 'border-l-hochschule',
  anerkennung: 'border-l-anerkennung',
};

export const CourseDetailFAQ = ({ faqs, color = 'ausbildung' }: CourseDetailFAQProps) => {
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
            className="text-center mb-12"
          >
            <span className={`inline-block px-4 py-1 bg-${color}/10 text-${color} font-medium text-sm uppercase tracking-wider rounded-full mb-6`}>
              FAQ
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl mb-6 font-semibold">
              Häufig gestellte Fragen
            </h2>
            <p className="text-lg text-muted-foreground">
              Hier finden Sie Antworten auf die wichtigsten Fragen zu dieser Ausbildung.
            </p>
          </motion.div>

          {/* Separator */}
          <div className="border-t border-primary/10 mb-10" />

          {/* FAQ Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className={`bg-card px-6 shadow-soft hover:shadow-medium transition-all duration-300 border border-border/50 ${borderColorClasses[color]} border-l-4`}
                >
                  <AccordionTrigger className="text-left hover:no-underline py-5">
                    <span className="font-semibold pr-4">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>

          {/* More Questions CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <p className="text-muted-foreground mb-4">
              Ihre Frage ist nicht dabei?
            </p>
            <Button variant="outline" asChild>
              <a href="#kontakt">
                Kontaktieren Sie uns
                <ArrowDown className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
