import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: 'Welche Voraussetzungen brauche ich für eine Ausbildung?',
    answer: 'Die Voraussetzungen variieren je nach Ausbildungsberuf. Generell benötigst du mindestens einen mittleren Schulabschluss, gesundheitliche Eignung und Motivation für den Gesundheitsbereich. Für einige Berufe sind auch Praktika oder Vorpraktika erwünscht.',
    category: 'ausbildung',
  },
  {
    question: 'Wie hoch ist die Ausbildungsvergütung?',
    answer: 'Die Vergütung richtet sich nach dem Tarifvertrag des öffentlichen Dienstes (TVöD). Im ersten Jahr erhältst du ca. 1.190€, im zweiten Jahr ca. 1.250€ und im dritten Jahr ca. 1.350€ brutto monatlich.',
    category: 'ausbildung',
  },
  {
    question: 'Sind die Weiterbildungen berufsbegleitend möglich?',
    answer: 'Ja, viele unserer Weiterbildungen können berufsbegleitend absolviert werden. Wir bieten flexible Zeitmodelle mit Präsenz- und Online-Phasen an, sodass du Beruf und Weiterbildung gut vereinbaren kannst.',
    category: 'weiterbildung',
  },
  {
    question: 'Werden die Abschlüsse bundesweit anerkannt?',
    answer: 'Absolut! Alle unsere Ausbildungen sind staatlich anerkannt und unsere Weiterbildungen entsprechen den Richtlinien der DKG (Deutsche Krankenhausgesellschaft) bzw. ICW. Die Abschlüsse werden bundesweit und teilweise international anerkannt.',
    category: 'allgemein',
  },
  {
    question: 'Wie funktioniert das duale Studium?',
    answer: 'Im dualen Studium kombinierst du ein Hochschulstudium mit praktischer Ausbildung. Du studierst an unserer Hochschule und sammelst parallel Praxiserfahrung bei unseren Kooperationspartnern. So erhältst du einen Berufs- und Studienabschluss gleichzeitig.',
    category: 'hochschule',
  },
  {
    question: 'Ich habe meinen Abschluss im Ausland gemacht. Wie läuft die Anerkennung?',
    answer: 'Wir unterstützen dich bei der Anerkennung deines ausländischen Berufsabschlusses. Der Prozess umfasst eine Dokumentenprüfung, ggf. Qualifizierungsmaßnahmen und Sprachkurse. Unsere Berater begleiten dich durch den gesamten Prozess.',
    category: 'anerkennung',
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 lg:py-32 bg-muted/30" id="faq">
      <div className="container">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
              FAQ
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Häufig gestellte Fragen
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Hier findest du Antworten auf die wichtigsten Fragen. 
              Du hast weitere Fragen? Kontaktiere uns gerne!
            </p>
            <div className="flex items-center gap-3 p-4 rounded-xl bg-primary/5 border border-primary/10">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <HelpCircle className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="font-semibold text-foreground">Noch Fragen?</div>
                <a href="#kontakt" className="text-sm text-primary hover:underline">
                  Kontaktiere unsere Beratung →
                </a>
              </div>
            </div>
          </motion.div>

          {/* FAQ List */}
          <div className="lg:col-span-3 space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-card rounded-xl shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-muted/50 transition-colors"
                >
                  <span className="font-semibold text-foreground pr-8">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
