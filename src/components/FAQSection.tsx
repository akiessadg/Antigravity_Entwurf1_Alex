import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, ArrowRight } from 'lucide-react';

const faqCategories = [
  { id: 'allgemein', label: 'Allgemein', color: 'primary' },
  { id: 'ausbildung', label: 'Ausbildung', color: 'ausbildung' },
  { id: 'weiterbildung', label: 'Fort- und Weiterbildung', color: 'weiterbildung' },
  { id: 'studium', label: 'Studium', color: 'hochschule' },
  { id: 'anerkennung', label: 'Internationale Berufsanerkennung', color: 'anerkennung' },
];

const faqData: Record<string, { question: string; answer: string }[]> = {
  allgemein: [
    { question: 'Werden die Abschlüsse bundesweit anerkannt?', answer: 'Ja! Alle unsere Ausbildungen sind staatlich anerkannt und unsere Weiterbildungen entsprechen den Richtlinien der DKG bzw. ICW. Die Abschlüsse werden bundesweit und teilweise international anerkannt.' },
    { question: 'An welchen Standorten bietet die Akademie Bildungsangebote an?', answer: 'Wir sind an 8 Standorten in Berlin und Brandenburg vertreten, darunter Berlin-Buch, Bad Saarow, Eberswalde und Bernau. Jeder Campus bietet spezifische Bildungsangebote.' },
    { question: 'Wie kann ich mich bewerben?', answer: 'Du kannst dich direkt über unsere Website bewerben. Wähle dein gewünschtes Bildungsangebot aus und klicke auf "Jetzt bewerben". Alternativ kannst du uns telefonisch oder per E-Mail kontaktieren.' },
    { question: 'Gibt es Fördermöglichkeiten?', answer: 'Ja, je nach Bildungsangebot gibt es verschiedene Fördermöglichkeiten wie BAföG, Bildungsgutscheine der Agentur für Arbeit oder Stipendien. Unser Beratungsteam hilft dir bei der Suche nach passenden Fördermitteln.' },
    { question: 'Wie ist die Betreuung während der Ausbildung?', answer: 'Wir legen großen Wert auf individuelle Betreuung. Kleine Lerngruppen, engagierte Dozenten und persönliche Ansprechpartner begleiten dich während deiner gesamten Bildungszeit.' },
  ],
  ausbildung: [
    { question: 'Welche Voraussetzungen brauche ich für eine Ausbildung?', answer: 'Generell benötigst du mindestens einen mittleren Schulabschluss, gesundheitliche Eignung und Motivation für den Gesundheitsbereich. Für einige Berufe sind auch Praktika oder Vorpraktika erwünscht.' },
    { question: 'Wie hoch ist die Ausbildungsvergütung?', answer: 'Die Vergütung richtet sich nach dem Tarifvertrag des öffentlichen Dienstes (TVöD). Im ersten Jahr erhältst du ca. 1.190€, im zweiten Jahr ca. 1.250€ und im dritten Jahr ca. 1.350€ brutto monatlich.' },
    { question: 'Wie lange dauert die Ausbildung?', answer: 'Die Dauer variiert je nach Beruf: Die generalistische Pflegeausbildung dauert 3 Jahre, Physiotherapie 3 Jahre und OTA/ATA 3 Jahre. Verkürzte Ausbildungen sind unter bestimmten Voraussetzungen möglich.' },
    { question: 'Welche Berufsfelder kann ich nach der Ausbildung einschlagen?', answer: 'Je nach Ausbildungsberuf stehen dir vielfältige Karrierewege offen – von der Arbeit in Kliniken, Pflegeeinrichtungen und Reha-Zentren bis hin zu Spezialisierungen und Leitungspositionen.' },
    { question: 'Wann beginnt die nächste Ausbildung?', answer: 'Die meisten Ausbildungen starten im April und Oktober. Bewerbungen nehmen wir ganzjährig entgegen. Informiere dich auf unserer Website über die aktuellen Starttermine.' },
  ],
  weiterbildung: [
    { question: 'Sind die Weiterbildungen berufsbegleitend möglich?', answer: 'Ja, viele unserer Weiterbildungen können berufsbegleitend absolviert werden. Wir bieten flexible Zeitmodelle mit Präsenz- und Online-Phasen an.' },
    { question: 'Welche Zertifizierungen haben die Weiterbildungen?', answer: 'Unsere Weiterbildungen sind nach DKG (Deutsche Krankenhausgesellschaft), ICW oder anderen relevanten Fachgesellschaften zertifiziert. Alle Abschlüsse sind bundesweit anerkannt.' },
    { question: 'Was kostet eine Weiterbildung?', answer: 'Die Kosten variieren je nach Weiterbildung. Viele Arbeitgeber übernehmen die Kosten ganz oder teilweise. Zudem gibt es Fördermöglichkeiten über Bildungsgutscheine.' },
    { question: 'Welche Weiterbildungen bietet die Akademie an?', answer: 'Wir bieten u.a. Fachweiterbildungen in Intensivpflege, Anästhesie, OP-Pflege, Wundexperte ICW, Praxisanleitung und verschiedene Managementweiterbildungen an.' },
    { question: 'Wie melde ich mich für eine Weiterbildung an?', answer: 'Du kannst dich online über unser Anmeldeformular, per E-Mail oder telefonisch anmelden. Unser Beratungsteam hilft dir gerne bei der Auswahl der passenden Weiterbildung.' },
  ],
  studium: [
    { question: 'Wie funktioniert das duale Studium?', answer: 'Im dualen Studium kombinierst du ein Hochschulstudium mit praktischer Ausbildung. Du studierst an unserer Hochschule und sammelst parallel Praxiserfahrung bei unseren Kooperationspartnern.' },
    { question: 'Welche Studiengänge werden angeboten?', answer: 'Wir bieten verschiedene gesundheitswissenschaftliche Studiengänge an, darunter Pflege (B.Sc.), Physiotherapie (B.Sc.) und Gesundheitsmanagement. Aktuelle Informationen findest du auf unserer Website.' },
    { question: 'Erhalte ich während des Studiums eine Vergütung?', answer: 'Ja, beim dualen Studium erhältst du eine Ausbildungsvergütung. Das ist ein großer Vorteil gegenüber einem klassischen Vollzeitstudium.' },
    { question: 'Welche Zulassungsvoraussetzungen gibt es?', answer: 'Für ein Studium benötigst du in der Regel das Abitur oder die Fachhochschulreife. Für einige Studiengänge ist auch eine abgeschlossene Berufsausbildung als Zugangsvoraussetzung möglich.' },
    { question: 'Kann ich auch ohne Abitur studieren?', answer: 'Ja, unter bestimmten Voraussetzungen ist ein Studium auch ohne Abitur möglich, z.B. mit einer abgeschlossenen Berufsausbildung und mehrjähriger Berufserfahrung oder einer Aufstiegsfortbildung.' },
  ],
  anerkennung: [
    { question: 'Wie läuft die Anerkennung meines ausländischen Abschlusses?', answer: 'Der Prozess umfasst eine Dokumentenprüfung, ggf. Qualifizierungsmaßnahmen und Sprachkurse. Unsere Berater begleiten dich durch den gesamten Anerkennungsprozess.' },
    { question: 'Welche Sprachkenntnisse werden benötigt?', answer: 'Für die Berufsanerkennung im Gesundheitswesen ist in der Regel ein B2-Sprachzertifikat erforderlich. Zusätzlich wird häufig eine Fachsprachprüfung (C1 Medizin) verlangt.' },
    { question: 'Bietet die Akademie Sprachkurse an?', answer: 'Ja, wir bieten begleitende Deutschkurse und fachsprachliche Vorbereitungskurse an, die speziell auf die Anforderungen im Gesundheitswesen zugeschnitten sind.' },
    { question: 'Wie lange dauert der Anerkennungsprozess?', answer: 'Die Dauer variiert je nach Herkunftsland und individueller Qualifikation. In der Regel dauert der gesamte Prozess 6–18 Monate. Wir helfen dir, den Prozess so effizient wie möglich zu gestalten.' },
    { question: 'Welche Unterlagen brauche ich für die Anerkennung?', answer: 'Du benötigst in der Regel beglaubigte Übersetzungen deiner Zeugnisse, einen Nachweis deiner Berufserfahrung, ein Sprachzertifikat und weitere länderspezifische Dokumente. Wir beraten dich individuell.' },
  ],
};

const faqLinks: Record<string, string> = {
  allgemein: '#faq-allgemein',
  ausbildung: '#faq-ausbildung',
  weiterbildung: '#faq-weiterbildung',
  studium: '#faq-studium',
  anerkennung: '#faq-anerkennung',
};

const FAQSection = () => {
  const [activeTab, setActiveTab] = useState('allgemein');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setOpenIndex(0);
  };

  return (
    <section className="py-20 lg:py-32 bg-muted/30" id="faq">
      <div className="container">
        <div className="space-y-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
              FAQ
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-6">
              Häufig gestellte <span className="text-gradient">Fragen</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Hier findest du Antworten auf die wichtigsten Fragen. 
              Du hast weitere Fragen? Kontaktiere uns gerne!
            </p>
          </motion.div>

          {/* FAQ Tabs + List */}
          <div>
            {/* Tabs */}
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {faqCategories.map((cat) => (
                <motion.button
                  key={cat.id}
                  onClick={() => handleTabChange(cat.id)}
                  className={`flex items-center justify-center gap-2 px-3 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                    activeTab === cat.id
                      ? 'bg-primary text-primary-foreground shadow-md'
                      : 'bg-card text-muted-foreground hover:bg-accent hover:text-foreground'
                  }`}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <span className={`w-2 h-2 rounded-full flex-shrink-0 ${activeTab === cat.id ? 'bg-primary-foreground' : `bg-${cat.color}`}`} />
                  {cat.label}
                </motion.button>
              ))}
            </div>

            {/* FAQ Items */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-3"
              >
                {faqData[activeTab]?.map((faq, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.04 }}
                    className="bg-card rounded-xl shadow-sm overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenIndex(openIndex === index ? null : index)}
                      className="w-full flex items-center justify-between p-5 text-left hover:bg-muted/50 transition-colors"
                    >
                      <span className="font-semibold text-foreground pr-8">
                        {faq.question}
                      </span>
                      <motion.div
                        animate={{ rotate: openIndex === index ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                      </motion.div>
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
              </motion.div>
            </AnimatePresence>

            {/* Link to more FAQs */}
            <div className="text-center mt-8">
              <motion.a
                href={faqLinks[activeTab]}
                className="inline-flex items-center gap-2 text-primary font-medium hover:underline group"
                whileHover={{ x: 4 }}
              >
                Alle Fragen zu „{faqCategories.find(c => c.id === activeTab)?.label}" ansehen
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.a>
            </div>

            {/* Contact hint */}
            <div className="flex items-center justify-center gap-3 mt-8 p-4 rounded-xl bg-primary/5 border border-primary/10 max-w-md mx-auto">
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
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
