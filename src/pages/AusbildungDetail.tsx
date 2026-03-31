import { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CoursePartners } from '@/components/CoursePartners';

import { SimilarCoursesSlider } from '@/components/SimilarCoursesSlider';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle, Building, Award, TrendingUp, Clock, MapPin, 
  GraduationCap, Euro, FileCheck, ChevronRight, Play,
  Beaker, Heart, Stethoscope, ArrowRight, Calendar,
  BookOpen, Target, Briefcase, Shield, HelpCircle,
  ChevronDown, Users, Star, Phone, Mail, Sparkles,
  Image, Video, Camera, Download, FileText, ClipboardList,
  MessageCircle, Brain, Settings, HeartHandshake, Hourglass
} from 'lucide-react';
import { CourseDetailFAQ } from '@/components/CourseDetailFAQ';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';


import ausbildungImg from '@/assets/training-ausbildung.jpg';
import lernorteV2 from '@/assets/3-lernorte-v2.png';
import heroVideo from '@/assets/course-hero-video-new.mp4';
import contactBg from '@/assets/contact-bg.jpg';
import galleryWundversorgung from '@/assets/gallery-wundversorgung.jpg';
import galleryTeamarbeit from '@/assets/gallery-teamarbeit.jpg';
import galleryMobilisation from '@/assets/gallery-mobilisation.jpg';
import galleryRollstuhl from '@/assets/gallery-rollstuhl.jpg';
import galleryInfusion from '@/assets/gallery-infusion.jpg';
import galleryPraxisanleitung from '@/assets/gallery-praxisanleitung.jpg';
import galleryBlutdruck from '@/assets/gallery-blutdruck.jpg';
import gallerySimulation from '@/assets/gallery-simulation.jpg';
import galleryPatientenversorgung from '@/assets/gallery-patientenversorgung.jpg';
import galleryAnleitung from '@/assets/gallery-anleitung.jpg';

// ── Course Data ──
const courseData = {
  id: 'pflegefachfrau-pflegefachmann',
  title: 'Ausbildung zur/zum Pflegefachfrau/-mann',
  description: 'Die generalistische Pflegeausbildung vereint Alten-, Kranken- und Kinderkrankenpflege in einem Beruf. Als Pflegefachfrau oder Pflegefachmann arbeiten Sie in allen Pflegebereichen und haben einen EU-weit anerkannten Abschluss.',
  fullDescription: `Die generalistische Pflegeausbildung ist die modernste Form der Pflegeausbildung in Deutschland. Sie wurde 2020 eingeführt und ersetzt die bisherigen getrennten Ausbildungen in der Altenpflege, Gesundheits- und Krankenpflege sowie Gesundheits- und Kinderkrankenpflege.

Als Pflegefachfrau oder Pflegefachmann erwerben Sie umfassende Kompetenzen, die Sie befähigen, Menschen aller Altersstufen in allen Versorgungsbereichen zu pflegen. Die Ausbildung kombiniert theoretischen Unterricht an unserer staatlich anerkannten Pflegeschule mit praktischen Einsätzen bei verschiedenen Praxiseinrichtungen.

Der Abschluss ist EU-weit anerkannt, was Ihnen auch internationale Karrieremöglichkeiten eröffnet. Die Ausbildung wird vergütet und ist schulgeldfrei – Sie erhalten von Anfang an eine faire Ausbildungsvergütung.`,
  image: ausbildungImg,
  duration: '3 Jahre',
  degree: 'Staatlich anerkannte/r Pflegefachfrau/-mann',
  locations: ['Berlin-Buch', 'Eberswalde', 'Wildau', 'Brieskow-Finkenheerd', 'Greifswald'],
  startDates: ['01.04.2026', '01.10.2026'],
  applicationDeadline: '4 Wochen vor Ausbildungsbeginn',
  tuitionFree: true,
  salary: '1. Jahr: 1.340 € | 2. Jahr: 1.402 € | 3. Jahr: 1.503 €',
  requirements: [
    'Mittlerer Schulabschluss oder ein gleichwertig anerkannter Abschluss',
    'Berufsbildungsreife + abgeschlossene Berufsausbildung, z. B. Gesundheits- und Kranken- oder Altenpflegehilfe (in Brandenburg nur Gesundheits- und Krankenpflegehilfe anerkannt)',
    'Erfolgreicher Abschluss einer sonstigen zehnjährigen allgemeinen Schulbildung',
    'Nachweis der gesundheitlichen Eignung',
    'Praktikumsempfehlung',
  ],
  skills: [
    { title: 'Pflegeprozesssteuerung', description: 'Pflegemaßnahmen planen, durchführen und evaluieren' },
    { title: 'Kommunikation & Beratung', description: 'Patient:innen und Angehörige professionell beraten' },
    { title: 'Medizinische Versorgung', description: 'Medikamente verabreichen, Wunden versorgen, Vitalzeichen überwachen' },
    { title: 'Digitale Kompetenz', description: 'Elektronische Dokumentation und Telemedizin' },
    { title: 'Interdisziplinäre Arbeit', description: 'Zusammenarbeit mit Ärzten, Therapeuten und Sozialarbeitern' },
    { title: 'Ethisches Handeln', description: 'Menschenwürde, Autonomie und Fürsorge in der Pflege' },
  ],
  einsatzfelder: [
    { name: 'Krankenhäuser & Kliniken', icon: Stethoscope },
    { name: 'Pflegeheime & Seniorenresidenzen', icon: Heart },
    { name: 'Ambulante Pflegedienste', icon: Users },
    { name: 'Rehabilitationszentren', icon: TrendingUp },
    { name: 'Hospize & Palliativstationen', icon: Shield },
    { name: 'Arztpraxen', icon: Briefcase },
  ],
  modules: [
    { 
      semester: '1. Ausbildungsjahr', 
      title: 'Grundlagen & Orientierung',
      topics: ['Pflegeprozess & Pflegediagnostik', 'Anatomie & Physiologie', 'Hygiene & Infektionsschutz', 'Kommunikation & Beziehungsgestaltung'],
      practiceHours: '400 Stunden Praxis',
    },
    { 
      semester: '2. Ausbildungsjahr', 
      title: 'Vertiefung & Spezialisierung',
      topics: ['Komplexe Pflegesituationen', 'Pharmakologie & Medikamentenmanagement', 'Palliative Care', 'Psychiatrische Pflege'],
      practiceHours: '500 Stunden Praxis',
    },
    { 
      semester: '3. Ausbildungsjahr', 
      title: 'Professionalisierung & Prüfung',
      topics: ['Pflegeforschung & Evidence-Based Nursing', 'Qualitätsmanagement', 'Berufsrecht & Ethik', 'Prüfungsvorbereitung'],
      practiceHours: '600 Stunden Praxis',
    },
  ],
  besonderheiten: [
    { title: 'Simulationsräume', description: 'Praxisnahes Training in realistischen Pflege-Simulationen, um Sicherheit und Routine in herausfordernden Situationen zu gewinnen.', icon: Target },
    { title: 'Digitales Lernen', description: 'Moderne Lernplattformen mit interaktiven Übungen, Videos und Wissensmodulen für dein flexibles Lernen.', icon: BookOpen },
    { title: 'Mentoring-Programm', description: 'Persönliche Betreuung durch erfahrene Pflegekräfte & pädagogisches Coaching während der gesamten Ausbildung.', icon: Users },
    { title: 'Internationale Anerkennung', description: 'Der Abschluss „Pflegefachfrau/-mann" ist EU-weit anerkannt – perfekte Grundlage für internationale Karrierewege.', icon: Award },
  ],
  foerderung: [
    'Ausbildungsvergütung ab dem ersten Tag',
    'BAföG-berechtigt',
    'Bildungsgutschein möglich',
    'Stipendienprogramme verfügbar',
    'Kostenfreie Lehrmaterialien',
  ],
  nextSteps: [
    { step: 1, title: 'Informieren', description: 'Besuchen Sie einen Infoabend oder laden Sie unsere Broschüre herunter.' },
    { step: 2, title: 'Bewerben', description: 'Senden Sie Ihre Bewerbungsunterlagen online oder per Post.' },
    { step: 3, title: 'Kennenlernen', description: 'Wir laden Sie zu einem persönlichen Gespräch und Hospitationstag ein.' },
    { step: 4, title: 'Starten', description: 'Sie erhalten Ihren Ausbildungsvertrag und starten durch!' },
  ],
  partners: [
    { name: 'GLG Gesellschaft', type: 'praxis' as const, logo: '/partners/partner-glg.png' },
    { name: 'GLG Klinikum', type: 'praxis' as const, logo: '/partners/partner-glg-klinikum.png' },
    { name: 'Johanniter', type: 'praxis' as const, logo: '/partners/partner-johanniter.png' },
    { name: 'Immanuel', type: 'praxis' as const, logo: '/partners/partner-immanuel.png' },
    { name: 'Sana Kliniken', type: 'kooperation' as const, logo: '/partners/partner-sana.png' },
    { name: 'Stephanus', type: 'kooperation' as const, logo: '/partners/partner-stephanus.png' },
    { name: 'Volkssolidarität', type: 'kooperation' as const, logo: '/partners/partner-volkssolidaritaet.png' },
    { name: 'LAFIM', type: 'kooperation' as const, logo: '/partners/partner-lafim.png' },
  ],
  locationContacts: [
    { name: 'Berlin-Buch', address: 'Schwanebecker Chaussee 4E, 13125 Berlin', phone: '+49 (0) 30 / 30 30 96 - 0', email: 'berlin@gesundheit-akademie.de', openingHours: 'Mo-Fr 8:00-17:00 Uhr' },
    { name: 'Eberswalde', address: 'Rudolf-Breitscheid-Straße 32, 16225 Eberswalde', phone: '+49 (0) 3334 / 23 50 - 0', email: 'eberswalde@gesundheit-akademie.de', openingHours: 'Mo-Fr 8:00-16:00 Uhr' },
    { name: 'Wildau', address: 'Freiheitstraße 124, 15745 Wildau', phone: '+49 (0) 3375 / 52 70 - 0', email: 'wildau@gesundheit-akademie.de', openingHours: 'Mo-Fr 8:00-16:00 Uhr' },
  ],
  mediaGallery: [
    { type: 'image' as const, src: galleryWundversorgung, caption: 'Wundversorgung im Skill Lab' },
    { type: 'image' as const, src: galleryTeamarbeit, caption: 'Teamarbeit auf der Station' },
    { type: 'image' as const, src: galleryMobilisation, caption: 'Mobilisation von Patient:innen' },
    { type: 'image' as const, src: galleryRollstuhl, caption: 'Rollstuhltraining & Kommunikation' },
    { type: 'image' as const, src: galleryInfusion, caption: 'Infusionsmanagement in der Praxis' },
    { type: 'image' as const, src: galleryPraxisanleitung, caption: 'Praxisanleitung am Krankenbett' },
    { type: 'image' as const, src: galleryBlutdruck, caption: 'Vitalzeichenkontrolle' },
    { type: 'image' as const, src: gallerySimulation, caption: 'Simulation & Debriefing im Skill Lab' },
    { type: 'image' as const, src: galleryPatientenversorgung, caption: 'Patientenversorgung in der Langzeitpflege' },
    { type: 'image' as const, src: galleryAnleitung, caption: 'Begleitung durch Praxisanleiter:innen' },
  ],
};

const similarCourses = [
  { id: 'pflegefachassistentin', title: 'Pflegefachassistent:in', description: 'In nur 1,5 Jahren zur Pflegefachassistenz – der ideale Einstieg in die Pflegebranche.', image: ausbildungImg, duration: '1,5 Jahre', locations: ['Berlin-Buch', 'Greifswald'], href: '/ausbildung/pflegefachassistentin' },
  { id: 'physiotherapeutin', title: 'Physiotherapeut:in', description: 'Erlernen Sie die Kunst der Bewegungstherapie und helfen Sie Menschen.', image: ausbildungImg, duration: '3 Jahre', locations: ['Berlin-Buch', 'Eberswalde'], href: '/ausbildung/physiotherapeutin' },
  { id: 'ergotherapeutin', title: 'Ergotherapeut:in', description: 'Unterstützen Sie Menschen dabei, ihre Handlungsfähigkeit wiederzuerlangen.', image: ausbildungImg, duration: '3 Jahre', locations: ['Berlin-Buch'], href: '/ausbildung/ergotherapeutin' },
  { id: 'logopaedin', title: 'Logopäde:in', description: 'Spezialisieren Sie sich auf die Behandlung von Sprach- und Sprechstörungen.', image: ausbildungImg, duration: '3 Jahre', locations: ['Berlin-Buch'], href: '/ausbildung/logopaedin' },
  { id: 'ota', title: 'OTA (Operationstechnische Assistenz)', description: 'Arbeiten Sie im Herzstück des Krankenhauses – dem OP-Saal.', image: ausbildungImg, duration: '3 Jahre', locations: ['Berlin-Buch', 'Greifswald'], href: '/ausbildung/ota' },
];

// ── Reusable Components ──
const SectionBadge = ({ children, color = 'ausbildung' }: { children: React.ReactNode; color?: string }) => (
  <span className={`inline-block px-4 py-1 bg-${color}/10 text-${color} font-medium text-sm uppercase tracking-wider mb-4 rounded-full`}>
    {children}
  </span>
);

// ── Main Page ──
const AusbildungDetail = () => {
  const [selectedMedia, setSelectedMedia] = useState(0);
  const [activeDetailTab, setActiveDetailTab] = useState('voraussetzungen');

  const colorClasses = {
    gradient: 'from-ausbildung to-[hsl(195_100%_35%)]',
    bg: 'bg-ausbildung',
    text: 'text-ausbildung',
    border: 'border-ausbildung',
  };

  return (
    <div className="min-h-screen bg-background">
      <Header forceWhite />
      
      <main>
        {/* ═══ 1. VIDEO HERO ═══ */}
        <section className="relative min-h-[44vh] md:min-h-[56vh] lg:min-h-[64vh] flex items-end overflow-hidden mt-[104px] lg:mt-[112px]">
          <div className="absolute inset-0 z-0">
            <video autoPlay loop muted playsInline className="w-full h-full object-cover object-[center_20%]">
              <source src={heroVideo} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
          </div>

          <div className="container relative z-10 pb-10 md:pb-14">
            {/* Breadcrumbs */}
            <nav className="mb-4">
              <ol className="flex items-center gap-1.5 text-sm text-muted-foreground flex-wrap">
                <li><a href="/" className="hover:text-foreground transition-colors">Startseite</a></li>
                <ChevronRight className="w-3.5 h-3.5" />
                <li><a href="/ausbildung" className="hover:text-foreground transition-colors">Ausbildung</a></li>
                <ChevronRight className="w-3.5 h-3.5" />
                <li className="text-foreground font-medium">{courseData.title}</li>
              </ol>
            </nav>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-foreground">
                {courseData.title}
              </h1>
            </motion.div>
          </div>
        </section>

        {/* ═══ 2. PRODUCT BENEFITS BAR ═══ */}
        <section className="bg-ausbildung-light py-5">
          <div className="container">
            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
              {[
                { icon: Beaker, label: 'Simulationsräume' },
                { icon: Euro, label: 'Schulgeldfrei & vergütet' },
                { icon: Shield, label: 'Förderbar (BAföG, Bildungsgutschein)' },
                { icon: Award, label: 'EU-weit anerkannter Abschluss' },
                { icon: Users, label: 'Erfahrene Lehrkräfte' },
              ].map((benefit, i) => (
                <div key={i} className="flex items-center gap-2 text-foreground">
                  <div className="w-8 h-8 rounded-full bg-ausbildung/15 flex items-center justify-center shrink-0">
                    <benefit.icon className="w-4 h-4 text-ausbildung" />
                  </div>
                  <span className="text-sm font-medium">{benefit.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ 3. MAIN CONTENT GRID ═══ */}
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-10 lg:gap-14 py-14">
            {/* ── Left Content (2/3) ── */}
            <div className="lg:col-span-2 space-y-16">

              {/* ─── 1. EINLEITUNG ─── */}
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>Seit dem 01.01.2020 werden Pflegefachpersonen in Deutschland auf der Grundlage des Pflegeberufegesetzes generalistisch ausgebildet. Das bedeutet, sie sind nach der Ausbildung zur Pflege von Menschen aller Altersgruppen befähigt und können in allen Versorgungsbereichen der Pflege tätig werden. Die drei Versorgungsbereiche sind die akutstationäre Pflege, die ambulante Pflege und die langzeitstationäre Pflege. Während der Ausbildung müssen die Auszubildenden Praxiseinsätze in allen diesen Bereichen absolvieren. Hinzu kommen Einsätze in der Pädiatrie und im psychiatrischen Versorgungsbereich. Darüber hinaus haben sie die Möglichkeit, in Wahleinsätzen eigene Schwerpunkte zu setzen. Den überwiegenden Teil der praktischen Ausbildung verbringen die Auszubildenden beim Träger der praktischen Ausbildung. Die AdG hat den Vorteil, hier mit Einrichtungen aus allen Versorgungsbereichen zu kooperieren und kann die Auszubildenden so optimal unterstützen. Insgesamt müssen während der dreijährigen Ausbildung 2500 praktische Stunden absolviert werden.</p>
                  <p>Ein großes Plus der Ausbildung zur Pflegefachfrau oder zum Pflegefachmann ist die gesetzlich geforderte Kompetenzorientierung. Das heißt, die Auszubildenden lernen das, was sie auch wirklich brauchen, um in den komplexen Pflegesituationen angemessen zu handeln.</p>
                  <p>Die theoretische Ausbildung umfasst 2100 Stunden. Grundlage für die inhaltliche Ausgestaltung ist ein bundesweit verbindlicher Rahmenlehrplan. Damit wird das Niveau des Abschlusses aufgewertet und die Qualität in der Versorgung von Pflegebedürftigen flächendeckend gewährleistet.</p>
                  <p>Die Ausbildung gliedert sich angelehnt an das in Deutschland etablierte System der dualen Ausbildung in theoretische und praktische Phasen. Der große Vorteil besteht hier in einem kontinuierlichen Theorie-Praxis-Transfer und umgekehrt befasst sich der Lernort Theorie auch immer mit aktuellen Themen aus der Praxis. Selbstverständlich werden die Auszubildenden nicht ohne entsprechende Vorbereitung in die Praxis entsendet. In unseren Skills-Labs am dritten Lernort Training und Transfer, können die Auszubildenden neu erlernte Pflegetechniken im geschützten Raum erproben, Fähigkeiten trainieren und in Simulationen realistische Pflegesituationen erleben und reflektieren.</p>
                </div>
              </motion.div>

              {/* ─── 2. MEDIEN-GALERIE ─── */}
              <div>
                <h2 className="text-2xl font-bold mb-8">
                  Einblicke in Ausbildung & Berufsalltag
                </h2>
                
                {/* Large featured media */}
                <motion.div 
                  className="relative overflow-hidden mb-4 group cursor-pointer"
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.3 }}
                >
                  <img 
                    src={courseData.mediaGallery[selectedMedia].src} 
                    alt={courseData.mediaGallery[selectedMedia].caption}
                    className="w-full h-64 md:h-96 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <p className="text-white font-medium">{courseData.mediaGallery[selectedMedia].caption}</p>
                    <div className="flex items-center gap-2 text-white/70 text-sm">
                      <Camera className="w-4 h-4" />
                      {selectedMedia + 1}/{courseData.mediaGallery.length}
                    </div>
                  </div>
                </motion.div>

                {/* Thumbnail grid */}
                <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                  {courseData.mediaGallery.map((media, i) => (
                    <motion.button
                      key={i}
                      onClick={() => setSelectedMedia(i)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.97 }}
                      className={`relative overflow-hidden aspect-square ${selectedMedia === i ? 'ring-2 ring-ausbildung ring-offset-2' : 'opacity-70 hover:opacity-100'} transition-all`}
                    >
                      <img src={media.src} alt={media.caption} className="w-full h-full object-cover" />
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* ─── 3. DETAILS TABS (FAQ-Stil) ─── */}
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                {/* Tab Buttons */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-8">
                  {[
                    { id: 'voraussetzungen', label: 'Voraussetzungen', icon: FileCheck },
                    { id: 'qualifikationen', label: 'Qualifikationen', icon: Award },
                    { id: 'module', label: 'Modulinhalte', icon: BookOpen },
                    { id: 'karriere', label: 'Karrierechancen', icon: TrendingUp },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveDetailTab(tab.id)}
                      className={`px-3 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                        activeDetailTab === tab.id
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-card border border-border hover:bg-primary hover:text-primary-foreground'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Separator */}
                <div className="border-t border-primary/10 mb-8" />

                {/* Tab Content */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeDetailTab}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                  >
                    {activeDetailTab === 'voraussetzungen' && (
                      <div className="space-y-8">
                        <div>
                          <h3 className="text-lg font-bold mb-4">Schulische Voraussetzung (eine davon)</h3>
                          <div className="space-y-0">
                            {courseData.requirements.slice(0, 3).map((req, i) => (
                              <div key={i}>
                                <div className="flex items-start gap-3 py-2.5">
                                  <CheckCircle className="w-4 h-4 text-ausbildung shrink-0 mt-0.5" />
                                  <span className="text-sm">{req}</span>
                                </div>
                                {i < 2 && (
                                  <div className="flex items-center gap-3 py-1">
                                    <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-widest">oder</span>
                                    <div className="flex-1 h-px bg-border/50" />
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h3 className="text-lg font-bold mb-4">Zusätzlich erforderlich</h3>
                          <div className="space-y-2">
                            {courseData.requirements.slice(3).map((req, i) => (
                              <div key={i} className="flex items-start gap-3 py-2.5 border-b border-border/50 last:border-0">
                                <CheckCircle className="w-4 h-4 text-ausbildung shrink-0 mt-0.5" />
                                <span className="text-sm">{req}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {activeDetailTab === 'qualifikationen' && (
                      <div className="space-y-8">
                        <div>
                          <h3 className="text-lg font-bold mb-4">Prüfung und Abschluss</h3>
                          <div className="border border-border bg-muted/30 p-4 mb-4">
                            <div className="flex items-start gap-3">
                              <Award className="w-5 h-5 text-ausbildung shrink-0 mt-0.5" />
                              <div>
                                <p className="text-sm font-semibold">Staatlich anerkannte/r Pflegefachfrau/-mann</p>
                                <p className="text-sm text-muted-foreground mt-1">Ggf. mit Vertiefungsrichtung</p>
                              </div>
                            </div>
                          </div>
                          <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                            <p>Die staatlich anerkannte berufliche Ausbildung und Prüfung zum/zur Pflegefachmann/-frau erfolgt auf der gesetzlichen Grundlage des Pflegeberufegesetzes und der entsprechenden Ausbildungs- und Prüfungsverordnung.</p>
                            <p>Die Zulassung zur Prüfung wird erteilt, wenn regelmäßig und erfolgreich an der Ausbildung teilgenommen wurde. Die Abschlussprüfung gliedert sich in einen schriftlichen, praktischen und mündlichen Teil. Die bestandene Prüfung ist Voraussetzung für die Erteilung der Berufserlaubnis.</p>
                          </div>
                        </div>
                        <div>
                          <h3 className="text-lg font-bold mb-4">Zusätzliche Qualifikationen</h3>
                          <p className="text-sm text-muted-foreground mb-3">An der Akademie der Gesundheit e.V. können Bildungsteilnehmende der Pflege zusätzliche Teilnahmebescheinigungen erwerben:</p>
                          <div className="space-y-2">
                            {['Basic Life Support', 'Kinaesthetics'].map((item, i) => (
                              <div key={i} className="flex items-start gap-3 py-2.5 border-b border-border/50 last:border-0">
                                <CheckCircle className="w-4 h-4 text-ausbildung shrink-0 mt-0.5" />
                                <span className="text-sm">{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {activeDetailTab === 'module' && (
                      <div>
                        <h3 className="text-lg font-bold mb-4">Aufbau der Ausbildung</h3>
                        <div className="space-y-6">
                          {courseData.modules.map((mod, index) => (
                            <ModuleCard key={index} module={mod} index={index} />
                          ))}
                        </div>
                      </div>
                    )}

                    {activeDetailTab === 'karriere' && (
                      <div>
                        <h3 className="text-lg font-bold mb-4">Einsatzfelder & Perspektiven</h3>
                        <div className="space-y-2">
                          {[
                            'Einsatz in Krankenhäusern & Kliniken',
                            'Arbeit in ambulanten Pflegediensten',
                            'Langzeitpflege & Rehabilitationszentren',
                            'Weiterbildung z. B. in Intensivpflege, Palliativpflege',
                            'Leitungsfunktionen und Pflegemanagement',
                          ].map((item, i) => (
                            <div key={i} className="flex items-start gap-3 py-2.5 border-b border-border/50 last:border-0">
                              <CheckCircle className="w-4 h-4 text-ausbildung shrink-0 mt-0.5" />
                              <span className="text-sm">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </motion.div>

              {/* ─── 4. PRAXISEINRICHTUNGEN ─── */}
              <CoursePartners 
                partners={courseData.partners}
                title="Unsere Praxiseinrichtungen für diese Ausbildung"
                color="ausbildung"
              />

              {/* ─── 5. WAS UNS BESONDERS MACHT (inkl. 3-Lernorte) ─── */}
              <div>
                <h2 className="text-2xl font-bold mb-6">
                  Was uns besonders macht
                </h2>

                <div className="space-y-4">
                  {/* 3-Lernorte als erster Punkt */}
                  <LernorteCollapsible />

                  {courseData.besonderheiten.map((item, i) => (
                    <CollapsibleInfoCard key={i} item={{ title: item.title, subtitle: item.description.split(',')[0] || item.description.substring(0, 60) + '…', icon: item.icon, text: item.description }} index={i} />
                  ))}
                </div>
              </div>

              {/* ─── 6. BEWERBUNG BEI PRAXISEINRICHTUNGEN ─── */}
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                className="bg-[hsl(199_50%_96%)] p-8 md:p-10"
              >
                <h2 className="text-2xl font-bold mb-4">
                  Wie bewerbe ich mich?
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Die Bewerbung für die Ausbildung zur Pflegefachfrau / zum Pflegefachmann erfolgt direkt bei einer unserer Praxiseinrichtungen. Diese schließen mit Ihnen den Ausbildungsvertrag und sind Ihr Arbeitgeber während der gesamten Ausbildungszeit.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Schauen Sie sich unsere Praxiseinrichtungen an und bewerben Sie sich direkt bei dem Unternehmen Ihrer Wahl. Bei Fragen unterstützen wir Sie gerne bei der Vermittlung.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button asChild className="group rounded-full bg-gradient-to-r from-primary to-[hsl(207_80%_45%)] hover:-translate-y-0.5 transition-transform">
                    <a href="/praxiseinrichtungen">
                      Praxiseinrichtungen ansehen
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform duration-300" />
                    </a>
                  </Button>
                  <Button variant="outline" asChild className="group rounded-full">
                    <a href="mailto:ausbildung@gesundheit-akademie.de">
                      Beratung anfragen
                      <Mail className="w-4 h-4 ml-2" />
                    </a>
                  </Button>
                </div>
              </motion.div>
            </div>

            {/* ── Right Sidebar (1/3) ── */}
            <div className="space-y-6">
              {/* Sticky wrapper */}
              <div className="lg:sticky lg:top-24 space-y-6">

                {/* Hard Facts Card */}
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }}>
                  <Card className="shadow-soft border-0 border-l-4 border-ausbildung">
                    <CardContent className="p-5">
                      <h4 className="font-bold mb-3 text-base">
                        Fakten auf einen Blick
                      </h4>
                      <div className="space-y-3">
                        {[
                          { icon: Calendar, label: 'Nächster Start', value: courseData.startDates[0] },
                          { icon: Hourglass, label: 'Bewerbungsfrist', value: courseData.applicationDeadline },
                          { icon: Clock, label: 'Dauer', value: courseData.duration },
                          { icon: GraduationCap, label: 'Abschluss', value: 'Staatl. anerkannt' },
                          { icon: MapPin, label: 'Standorte', value: courseData.locations.join(', ') },
                          { icon: Euro, label: 'Vergütung', value: 'Ab 1.340 €/mtl.' },
                        ].map((fact, i) => (
                          <div key={i} className="flex items-center gap-3 text-sm">
                            <div className="w-8 h-8 rounded-full bg-ausbildung/10 flex items-center justify-center shrink-0">
                              <fact.icon className="w-4 h-4 text-ausbildung" />
                            </div>
                            <div>
                              <p className="text-[11px] text-muted-foreground leading-tight">{fact.label}</p>
                              <p className="font-semibold leading-tight">{fact.value}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <Button className="w-full group mt-4" size="default">
                        Jetzt bewerben
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform duration-300" />
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>


                {/* Fördermöglichkeiten */}
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 }}>
                  <Card className="shadow-soft border-0 border-l-4 border-success">
                    <CardContent className="p-5">
                      <h4 className="font-bold mb-3 text-base">
                        Fördermöglichkeiten
                      </h4>
                      <div className="space-y-2">
                        {courseData.foerderung.map((item, i) => (
                         <div key={i} className="flex items-center gap-2 text-sm">
                            <div className="w-5 h-5 rounded-full bg-success/10 flex items-center justify-center shrink-0">
                              <CheckCircle className="w-3 h-3 text-success" />
                            </div>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Kontakt */}
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 }}>
                  <Card className="shadow-soft border-0 border-l-4 border-primary">
                    <CardContent className="p-5">
                      <h4 className="font-bold mb-3 text-base">
                        Beratung & Kontakt
                      </h4>
                      <p className="text-xs text-muted-foreground mb-3">
                        Haben Sie Fragen? Unser Team hilft Ihnen gerne weiter.
                      </p>
                      <div className="space-y-2 text-sm">
                        <a href="tel:+4930303096-0" className="flex items-center gap-2 text-primary hover:underline">
                          <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                            <Phone className="w-3.5 h-3.5" />
                          </div>
                          +49 (0) 30 / 30 30 96 - 0
                        </a>
                        <a href="mailto:ausbildung@gesundheit-akademie.de" className="flex items-center gap-2 text-primary hover:underline">
                          <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                            <Mail className="w-3.5 h-3.5" />
                          </div>
                          ausbildung@gesundheit-akademie.de
                        </a>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Infoveranstaltungen */}
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
                  <Card className="overflow-hidden shadow-medium border-0">
                    <div className="relative h-36">
                      <img src={contactBg} alt="Infoveranstaltung" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-primary/40" />
                      <div className="absolute bottom-3 left-4 right-4 text-white">
                        <h4 className="font-bold text-lg">Infoveranstaltungen</h4>
                        <p className="text-xs text-white/80">Lernen Sie uns persönlich kennen</p>
                      </div>
                    </div>
                    <CardContent className="p-5 space-y-3">
                      <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                        <div className="w-8 h-8 rounded-full bg-ausbildung/10 flex items-center justify-center shrink-0">
                          <Calendar className="w-4 h-4 text-ausbildung" />
                        </div>
                        <div>
                          <p className="font-semibold text-sm">Nächster Infoabend</p>
                          <p className="text-xs text-muted-foreground">15.03.2026, 17:00 Uhr · Berlin-Buch</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                        <div className="w-8 h-8 rounded-full bg-ausbildung/10 flex items-center justify-center shrink-0">
                          <Calendar className="w-4 h-4 text-ausbildung" />
                        </div>
                        <div>
                          <p className="font-semibold text-sm">Tag der offenen Tür</p>
                          <p className="text-xs text-muted-foreground">22.03.2026, 10:00 Uhr · Alle Standorte</p>
                        </div>
                      </div>
                      <Button variant="outline" className="w-full text-sm" size="sm">
                        Alle Termine anzeigen
                        <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Downloads */}
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.45 }}>
                  <Card className="shadow-soft border-0 border-l-4 border-ausbildung">
                    <CardContent className="p-5">
                      <h4 className="font-bold mb-3 text-base">
                        Downloads
                      </h4>
                      <div className="space-y-2">
                        {[
                          { icon: FileText, label: 'Informationsflyer', size: 'PDF, 2.4 MB' },
                          { icon: ClipboardList, label: 'Organisationsplan', size: 'PDF, 1.1 MB' },
                          { icon: FileCheck, label: 'Anmeldeformular', size: 'PDF, 0.8 MB' },
                          { icon: FileText, label: 'Ausbildungsvertrag (Muster)', size: 'PDF, 1.5 MB' },
                        ].map((doc, i) => (
                          <a
                            key={i}
                            href="#"
                            className="flex items-center gap-3 p-2.5 bg-muted/50 hover:bg-muted transition-colors group text-sm"
                          >
                            <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                              <doc.icon className="w-3.5 h-3.5 text-primary" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-xs truncate">{doc.label}</p>
                              <p className="text-[10px] text-muted-foreground">{doc.size}</p>
                            </div>
                            <Download className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                          </a>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

              </div>
            </div>
          </div>
        </div>

        {/* ═══ FAQ ═══ */}
        <CourseDetailFAQ
          faqs={[
            {
              question: 'Welche Voraussetzungen benötige ich für die Ausbildung zur Pflegefachfrau/-mann?',
              answer: 'Sie benötigen mindestens einen mittleren Schulabschluss (MSA) oder einen gleichwertig anerkannten Abschluss. Alternativ reicht die Berufsbildungsreife zusammen mit einer abgeschlossenen Berufsausbildung, z. B. in der Gesundheits- und Krankenpflegehilfe. Zusätzlich ist ein Nachweis der gesundheitlichen Eignung erforderlich.',
            },
            {
              question: 'Bekomme ich während der Ausbildung ein Gehalt?',
              answer: 'Ja! Die Ausbildung ist schulgeldfrei und vergütet. Im ersten Jahr erhalten Sie ca. 1.340 € brutto, im zweiten Jahr 1.402 € und im dritten Jahr 1.503 €. Die Vergütung richtet sich nach dem Tarifvertrag der jeweiligen Praxiseinrichtung.',
            },
            {
              question: 'An welchen Standorten kann ich die Ausbildung absolvieren?',
              answer: 'Die Ausbildung wird an unseren Standorten Berlin-Buch, Eberswalde, Wildau, Brieskow-Finkenheerd und Greifswald angeboten. Je nach Standort variieren die Starttermine.',
            },
            {
              question: 'Wie ist die Ausbildung aufgebaut?',
              answer: 'Die dreijährige Ausbildung besteht aus 2.100 Stunden Theorie und 2.500 Stunden Praxis. Sie folgt dem 3-Lernorte-Konzept: Theorie an der Pflegeschule, praktisches Training in unseren Simulationsräumen und Praxiseinsätze bei Praxiseinrichtungen in der akutstationären, ambulanten und langzeitstationären Pflege.',
            },
            {
              question: 'Ist der Abschluss auch im Ausland anerkannt?',
              answer: 'Ja, der Abschluss als Pflegefachfrau/-mann ist EU-weit anerkannt. Damit stehen Ihnen auch internationale Karrierewege offen.',
            },
            {
              question: 'Wann kann ich mit der Ausbildung beginnen?',
              answer: 'Die Ausbildung startet in der Regel am 1. April und 1. Oktober. Die Bewerbungsfrist endet jeweils 4 Wochen vor Ausbildungsbeginn. Wir empfehlen eine frühzeitige Bewerbung, da die Plätze begrenzt sind.',
            },
            {
              question: 'Gibt es Fördermöglichkeiten?',
              answer: 'Ja, neben der Ausbildungsvergütung gibt es verschiedene Fördermöglichkeiten: BAföG, Bildungsgutscheine der Agentur für Arbeit, Stipendienprogramme und kostenfreie Lehrmaterialien. Wir beraten Sie gerne zu Ihren individuellen Möglichkeiten.',
            },
          ]}
          color="ausbildung"
        />

        {/* ═══ ÄHNLICHE ANGEBOTE ═══ */}
        <SimilarCoursesSlider 
          courses={similarCourses}
          currentCourseId={courseData.id}
          color="ausbildung"
        />
      </main>
      
      <Footer />
    </div>
  );
};

// ── Expandable Module Card ──
const ModuleCard = ({ module, index }: { module: typeof courseData.modules[0]; index: number }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
  <div 
      className="bg-muted/30 hover:bg-muted/50 transition-all cursor-pointer overflow-hidden rounded-xl border border-border/30"
      onClick={() => setIsOpen(!isOpen)}
    >
      <div className="p-0">
        <div className="flex items-center justify-between p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-ausbildung/10 flex items-center justify-center text-ausbildung font-bold">
              {index + 1}
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">{module.semester}</p>
              <h4 className="font-bold">{module.title}</h4>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline text-xs text-ausbildung font-medium bg-ausbildung/10 px-2.5 py-1 rounded-full">
              {module.practiceHours}
            </span>
            <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
              <ChevronDown className="w-5 h-5 text-muted-foreground" />
            </motion.div>
          </div>
        </div>
        
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="px-4 pb-4 pt-1 border-t border-border/50">
                <div className="grid sm:grid-cols-2 gap-2">
                  {module.topics.map((topic, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-ausbildung shrink-0" />
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

// ── Collapsible Info Card (generic) ──
const CollapsibleInfoCard = ({ item, index }: { item: { title: string; subtitle: string; icon: React.ComponentType<{ className?: string }>; text: string }; index: number }) => {
  const [isOpen, setIsOpen] = useState(false);
  const Icon = item.icon;

  return (
    <div
      className="bg-muted/30 hover:bg-muted/50 transition-all cursor-pointer overflow-hidden rounded-xl border border-border/30"
      onClick={() => setIsOpen(!isOpen)}
    >
      <div className="flex items-center justify-between p-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-ausbildung/10 flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5 text-ausbildung" />
          </div>
          <div>
            <h4 className="font-bold text-sm">{item.title}</h4>
            <p className="text-xs text-ausbildung font-medium">{item.subtitle}</p>
          </div>
        </div>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown className="w-5 h-5 text-muted-foreground" />
        </motion.div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-5 pb-5 pt-1 border-t border-border/50">
              <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ── 3-Lernorte as single collapsible card with nested content ──
const LernorteCollapsible = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openSub, setOpenSub] = useState<number | null>(null);

  const lernorte = [
    { title: 'Lernort Theorie', subtitle: 'Berufliche Fertigkeiten und Kompetenzen bauen auf Wissen auf', icon: BookOpen, text: 'In Vorlesungen und fallbasierten Seminaren werden fachliche Grundlagen und Zusammenhänge des jeweiligen Berufs vermittelt. Interprofessionelle Veranstaltungen erweitern die eigene berufliche Perspektive und das Verständnis für andere Berufsgruppen im Gesundheitswesen. Selbstständiges und individuelles Lernen wird u.a. durch die Nutzung neuer Medien ermöglicht.' },
    { title: 'Lernort Training & Transfer (LTT)', subtitle: 'Üben und Trainieren im geschützten Raum', icon: Target, text: 'Im Lernbereich Training & Transfer sollen die Bildungsteilnehmenden in einem möglichst authentischen Rahmen Fähigkeiten und Fertigkeiten trainieren und festigen. Fehler haben dabei, anders als im realen Berufsleben, keinerlei gravierende Folgen, sondern eine wichtige Funktion im Lernprozess. Die Lehrkräfte übernehmen die Rolle von Coaches.' },
    { title: 'Lernort Praxis', subtitle: 'Lernen unter realen Bedingungen', icon: Stethoscope, text: 'Die berufliche Praxis vervollständigt den Ausbildungsprozess mit spezifischen Situationen und Aufgaben. Dem jeweiligen Ausbildungsstand entsprechend finden gezielte Praxisphasen statt, bei denen die Bildungsteilnehmenden ihr erlerntes Wissen, Fertigkeiten und Haltungen erproben sowie weiterentwickeln können.' },
  ];

  return (
    <div className="bg-muted/30 hover:bg-muted/50 transition-all overflow-hidden rounded-xl border border-border/30">
      <div className="flex items-center justify-between p-5 cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-ausbildung/10 flex items-center justify-center shrink-0">
            <GraduationCap className="w-5 h-5 text-ausbildung" />
          </div>
          <div>
            <h4 className="font-bold text-sm">Das Ausbildungskonzept der 3 Lernorte</h4>
            <p className="text-xs text-ausbildung font-medium">Theorie, Training & Transfer, Praxis</p>
          </div>
        </div>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown className="w-5 h-5 text-muted-foreground" />
        </motion.div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-5 pb-5 pt-1 border-t border-border/50 space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Unsere Überzeugung ist, dass Fachkräfte, die im Gesundheitswesen tätig werden wollen, über ein funktions- und sektorenübergreifendes Denken, gepaart mit professioneller Haltung verfügen müssen.
              </p>

              <div className="rounded-xl overflow-hidden border border-border/50 bg-card">
                <img src={lernorteV2} alt="3-Lernorte-Konzept" className="w-full" />
              </div>

              {/* Nested sub-accordions */}
              <div className="space-y-2">
                {lernorte.map((lernort, i) => {
                  const Icon = lernort.icon;
                  const isSub = openSub === i;
                  return (
                    <div key={i} className="bg-background rounded-lg border border-border/40 overflow-hidden">
                      <div
                        className="flex items-center justify-between p-3.5 cursor-pointer hover:bg-muted/30 transition-colors"
                        onClick={(e) => { e.stopPropagation(); setOpenSub(isSub ? null : i); }}
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon className="w-4 h-4 text-ausbildung shrink-0" />
                          <div>
                            <span className="font-semibold text-sm">{lernort.title}</span>
                            <p className="text-xs text-muted-foreground">{lernort.subtitle}</p>
                          </div>
                        </div>
                        <motion.div animate={{ rotate: isSub ? 180 : 0 }} transition={{ duration: 0.2 }}>
                          <ChevronDown className="w-4 h-4 text-muted-foreground" />
                        </motion.div>
                      </div>
                      <AnimatePresence>
                        {isSub && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                          >
                            <div className="px-3.5 pb-3.5 pt-0.5 border-t border-border/30">
                              <p className="text-sm text-muted-foreground leading-relaxed">{lernort.text}</p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AusbildungDetail;
