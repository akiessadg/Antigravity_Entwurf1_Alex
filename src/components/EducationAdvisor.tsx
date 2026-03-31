import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, ChevronRight, ChevronLeft, Sparkles, X, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ausbildungen } from "@/data/ausbildungen";
import { Link } from "react-router-dom";

interface Question {
  id: string;
  question: string;
  options: {
    label: string;
    value: string;
    description?: string;
  }[];
}

const questions: Question[] = [
  {
    id: "interest",
    question: "Was interessiert Sie am meisten im Gesundheitswesen?",
    options: [
      { label: "Direkte Patientenpflege", value: "pflege", description: "Menschen betreuen, waschen, Medikamente geben" },
      { label: "Medizintechnik & OP", value: "technik", description: "Hightech-Geräte, OP-Assistenz, Bildgebung" },
      { label: "Therapie & Rehabilitation", value: "therapie", description: "Bewegung, Sprache, Alltagsfähigkeiten fördern" },
      { label: "Notfallmedizin", value: "notfall", description: "Rettungsdienst, schnelle Entscheidungen" },
    ],
  },
  {
    id: "patient_contact",
    question: "Wie viel direkten Patientenkontakt wünschen Sie sich?",
    options: [
      { label: "Sehr viel", value: "viel", description: "Ständiger enger Kontakt mit Patienten" },
      { label: "Moderat", value: "moderat", description: "Regelmäßiger Kontakt, aber auch andere Aufgaben" },
      { label: "Weniger", value: "wenig", description: "Fokus auf technische Tätigkeiten" },
    ],
  },
  {
    id: "education",
    question: "Welchen Schulabschluss haben Sie (oder werden Sie bald haben)?",
    options: [
      { label: "Berufsbildungsreife / Hauptschulabschluss", value: "hauptschule" },
      { label: "Mittlerer Schulabschluss / Realschule", value: "realschule" },
      { label: "Abitur / Fachhochschulreife", value: "abitur" },
    ],
  },
  {
    id: "duration",
    question: "Wie lange möchten Sie Ihre Ausbildung machen?",
    options: [
      { label: "Schneller Einstieg (1-1,5 Jahre)", value: "kurz", description: "Helfer- und Assistenzberufe" },
      { label: "Vollausbildung (3 Jahre)", value: "lang", description: "Fachkräfte mit vollem Verantwortungsbereich" },
    ],
  },
  {
    id: "work_environment",
    question: "Welches Arbeitsumfeld spricht Sie an?",
    options: [
      { label: "Krankenhaus / Klinik", value: "klinik", description: "Stationsarbeit, OP, Notaufnahme" },
      { label: "Ambulante Praxis", value: "praxis", description: "Therapeutische Praxen, Hausbesuche" },
      { label: "Rettungsdienst", value: "rettung", description: "Einsatzfahrzeuge, Notfallorte" },
      { label: "Pflegeeinrichtung", value: "pflege-heim", description: "Altenpflege, Wohngruppen" },
    ],
  },
];

const scoringMatrix: Record<string, Record<string, number>> = {
  "pflegefachfrau-pflegefachmann": {
    pflege: 10, technik: 2, therapie: 3, notfall: 4,
    viel: 10, moderat: 5, wenig: 0,
    hauptschule: 0, realschule: 10, abitur: 10,
    kurz: 0, lang: 10,
    klinik: 10, praxis: 5, rettung: 2, "pflege-heim": 10,
  },
  "pflegefachassistenz": {
    pflege: 10, technik: 1, therapie: 2, notfall: 2,
    viel: 10, moderat: 5, wenig: 0,
    hauptschule: 10, realschule: 10, abitur: 5,
    kurz: 10, lang: 0,
    klinik: 8, praxis: 3, rettung: 0, "pflege-heim": 10,
  },
  "operationstechnische-assistenz": {
    pflege: 3, technik: 10, therapie: 0, notfall: 5,
    viel: 5, moderat: 10, wenig: 8,
    hauptschule: 0, realschule: 10, abitur: 10,
    kurz: 0, lang: 10,
    klinik: 10, praxis: 0, rettung: 0, "pflege-heim": 0,
  },
  "anaesthesietechnische-assistenz": {
    pflege: 4, technik: 10, therapie: 0, notfall: 6,
    viel: 6, moderat: 10, wenig: 5,
    hauptschule: 0, realschule: 10, abitur: 10,
    kurz: 0, lang: 10,
    klinik: 10, praxis: 0, rettung: 0, "pflege-heim": 0,
  },
  "mtr-radiologie": {
    pflege: 1, technik: 10, therapie: 2, notfall: 2,
    viel: 3, moderat: 8, wenig: 10,
    hauptschule: 0, realschule: 10, abitur: 10,
    kurz: 0, lang: 10,
    klinik: 10, praxis: 5, rettung: 0, "pflege-heim": 0,
  },
  "physiotherapie": {
    pflege: 2, technik: 2, therapie: 10, notfall: 1,
    viel: 10, moderat: 8, wenig: 0,
    hauptschule: 0, realschule: 10, abitur: 10,
    kurz: 0, lang: 10,
    klinik: 8, praxis: 10, rettung: 0, "pflege-heim": 5,
  },
  "ergotherapie": {
    pflege: 3, technik: 2, therapie: 10, notfall: 0,
    viel: 10, moderat: 8, wenig: 0,
    hauptschule: 0, realschule: 10, abitur: 10,
    kurz: 0, lang: 10,
    klinik: 6, praxis: 10, rettung: 0, "pflege-heim": 8,
  },
  "logopaedie": {
    pflege: 1, technik: 1, therapie: 10, notfall: 0,
    viel: 10, moderat: 8, wenig: 2,
    hauptschule: 0, realschule: 10, abitur: 10,
    kurz: 0, lang: 10,
    klinik: 7, praxis: 10, rettung: 0, "pflege-heim": 5,
  },
  "notfallsanitaeter": {
    pflege: 3, technik: 5, therapie: 0, notfall: 10,
    viel: 8, moderat: 10, wenig: 0,
    hauptschule: 0, realschule: 10, abitur: 10,
    kurz: 0, lang: 10,
    klinik: 3, praxis: 0, rettung: 10, "pflege-heim": 0,
  },
  "altenpflegehilfe": {
    pflege: 10, technik: 0, therapie: 2, notfall: 0,
    viel: 10, moderat: 5, wenig: 0,
    hauptschule: 10, realschule: 10, abitur: 5,
    kurz: 10, lang: 0,
    klinik: 3, praxis: 2, rettung: 0, "pflege-heim": 10,
  },
};

export const EducationAdvisor = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const nextStep = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setShowResults(true);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const resetAdvisor = () => {
    setCurrentStep(0);
    setAnswers({});
    setShowResults(false);
  };

  const calculateResults = () => {
    const scores: { id: string; score: number }[] = [];

    Object.keys(scoringMatrix).forEach((ausbildungId) => {
      let score = 0;
      Object.keys(answers).forEach((questionId) => {
        const answerValue = answers[questionId];
        const matrix = scoringMatrix[ausbildungId];
        if (matrix && matrix[answerValue] !== undefined) {
          score += matrix[answerValue];
        }
      });
      scores.push({ id: ausbildungId, score });
    });

    return scores
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((s) => ({
        ...s,
        ausbildung: ausbildungen.find((a) => a.id === s.id),
      }))
      .filter((s) => s.ausbildung);
  };

  const currentQuestion = questions[currentStep];
  const progress = ((currentStep + 1) / questions.length) * 100;
  const canProceed = currentQuestion && answers[currentQuestion.id];

  return (
    <>
      {/* Floating Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 bg-primary text-primary-foreground p-4 rounded-full shadow-lg hover:bg-primary/90 hover:shadow-xl transition-all duration-300 group"
      >
        <div className="flex items-center gap-2">
          <Sparkles className="w-6 h-6" />
          <span className="hidden md:inline font-semibold pr-2">Bildungsberater</span>
        </div>
      </motion.button>

      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-ausbildung to-primary p-6 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <MessageCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-xl font-display font-bold">Bildungsberater</h2>
                      <p className="text-white/80 text-sm">Finden Sie Ihre passende Ausbildung</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 hover:bg-white/20 rounded-full transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Progress Bar */}
                {!showResults && (
                  <div className="mt-4">
                    <div className="flex justify-between text-sm text-white/80 mb-2">
                      <span>Frage {currentStep + 1} von {questions.length}</span>
                      <span>{Math.round(progress)}%</span>
                    </div>
                    <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        className="h-full bg-white rounded-full"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6 overflow-y-auto flex-1">
                <AnimatePresence mode="wait">
                  {!showResults ? (
                    <motion.div
                      key={currentStep}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <h3 className="text-xl font-display font-bold text-foreground mb-6">
                        {currentQuestion.question}
                      </h3>

                      <div className="space-y-3">
                        {currentQuestion.options.map((option) => (
                          <button
                            key={option.value}
                            onClick={() => handleAnswer(currentQuestion.id, option.value)}
                            className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                              answers[currentQuestion.id] === option.value
                                ? "border-ausbildung bg-ausbildung/10"
                                : "border-border hover:border-ausbildung/50 hover:bg-accent/50"
                            }`}
                          >
                            <div className="font-semibold text-foreground">{option.label}</div>
                            {option.description && (
                              <div className="text-sm text-muted-foreground mt-1">
                                {option.description}
                              </div>
                            )}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <div className="text-center mb-6">
                        <Sparkles className="w-12 h-12 text-ausbildung mx-auto mb-4" />
                        <h3 className="text-2xl font-display font-bold text-foreground">
                          Ihre Empfehlungen
                        </h3>
                        <p className="text-muted-foreground mt-2">
                          Basierend auf Ihren Antworten passen diese Ausbildungen zu Ihnen:
                        </p>
                      </div>

                      <div className="space-y-4">
                        {calculateResults().map((result, index) => (
                          <Card
                            key={result.id}
                            className="p-4 border-2 hover:border-ausbildung transition-colors"
                          >
                            <div className="flex items-start gap-4">
                              <div className="w-10 h-10 bg-ausbildung text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                                {index + 1}
                              </div>
                              <div className="flex-1 min-w-0">
                                <h4 className="font-display font-bold text-foreground">
                                  {result.ausbildung?.title}
                                </h4>
                                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                                  {result.ausbildung?.headline}
                                </p>
                                <div className="flex flex-wrap gap-2 mt-3">
                                  <span className="text-xs bg-accent px-2 py-1 rounded-full">
                                    {result.ausbildung?.dauer}
                                  </span>
                                  <span className="text-xs bg-accent px-2 py-1 rounded-full">
                                    {result.ausbildung?.campus.split(",")[0]}
                                  </span>
                                </div>
                              </div>
                            </div>
                            <Link
                              to={`/ausbildung/${result.ausbildung?.id}`}
                              onClick={() => setIsOpen(false)}
                              className="mt-4 block"
                            >
                              <Button className="w-full bg-ausbildung hover:bg-ausbildung/90 text-white">
                                Mehr erfahren
                                <ChevronRight className="w-4 h-4 ml-2" />
                              </Button>
                            </Link>
                          </Card>
                        ))}
                      </div>

                      <Button
                        variant="outline"
                        onClick={resetAdvisor}
                        className="w-full mt-6"
                      >
                        <RotateCcw className="w-4 h-4 mr-2" />
                        Neu starten
                      </Button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Footer Navigation */}
              {!showResults && (
                <div className="p-6 border-t border-border flex justify-between">
                  <Button
                    variant="outline"
                    onClick={prevStep}
                    disabled={currentStep === 0}
                    className="gap-2"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Zurück
                  </Button>
                  <Button
                    onClick={nextStep}
                    disabled={!canProceed}
                    className="gap-2 bg-ausbildung hover:bg-ausbildung/90 text-white"
                  >
                    {currentStep === questions.length - 1 ? "Ergebnis anzeigen" : "Weiter"}
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
