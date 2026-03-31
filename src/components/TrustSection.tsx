import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, Lightbulb, Users, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';

import certDkg from '@/assets/cert-dkg.png';
import certIcw from '@/assets/cert-icw.png';
import certZfu from '@/assets/cert-zfu.png';
import certAzav from '@/assets/cert-azav-new.png';
import certFobizz from '@/assets/cert-fobizz.png';
import certWfot from '@/assets/cert-wfot.png';
import certGptw from '@/assets/cert-gptw.png';
import partnerGlgKlinikum from '@/assets/partner-glg-klinikum.png';
import partnerGlg from '@/assets/partner-glg.png';
import partnerStephanus from '@/assets/partner-stephanus.png';
import partnerImmanuel from '@/assets/partner-immanuel.png';
import partnerGlgAmbulant from '@/assets/partner-glg-ambulant.png';
import partnerSana from '@/assets/partner-sana.png';
import partnerBkk from '@/assets/partner-bkk.png';
import partnerVolkssolidaritaet from '@/assets/partner-volkssolidaritaet.png';
import partnerLafim from '@/assets/partner-lafim.png';
import partnerJohanniter from '@/assets/partner-johanniter.png';
import partnerSeelow from '@/assets/partner-seelow.png';
import partnerMszUckermark from '@/assets/partner-msz-uckermark.png';

const values = [
  { icon: Heart, title: 'Menschlichkeit', description: 'Der Mensch steht im Mittelpunkt unserer Bildungsarbeit' },
  { icon: Target, title: 'Qualität', description: 'Höchste Standards in Lehre und Organisation' },
  { icon: Lightbulb, title: 'Innovation', description: 'Moderne Lernmethoden und zukunftsorientierte Inhalte' },
  { icon: Users, title: 'Partnerschaft', description: 'Enge Zusammenarbeit mit Praxis und Wissenschaft' },
];

const partners = [
  { name: 'Werner Forßmann Klinikum', logo: partnerGlgKlinikum },
  { name: 'GLG Gesellschaft', logo: partnerGlg },
  { name: 'Stephanus Stiftung', logo: partnerStephanus },
  { name: 'Immanuel Kliniken', logo: partnerImmanuel },
  { name: 'GLG Ambulant', logo: partnerGlgAmbulant },
  { name: 'Volkssolidarität', logo: partnerVolkssolidaritaet },
  { name: 'Johanniter', logo: partnerJohanniter },
  { name: 'Sana Kliniken', logo: partnerSana },
  { name: 'BKK PflegeFinder', logo: partnerBkk },
  { name: 'Lafim-Diakonie', logo: partnerLafim },
  { name: 'Seelow', logo: partnerSeelow },
  { name: 'MSZ Uckermark', logo: partnerMszUckermark },
];

const certifications = [
  { name: 'AZAV', description: 'Akkreditierung nach AZAV', logo: certAzav, sizeClass: 'h-10 md:h-10 lg:h-11' },
  { name: 'Great Place to Work', description: 'Beste Arbeitgeber Berlin-Brandenburg 2025', logo: certGptw, sizeClass: 'h-12 md:h-12 lg:h-14' },
  { name: 'DKG', description: 'Deutsche Krankenhausgesellschaft', logo: certDkg, sizeClass: 'h-12 md:h-12 lg:h-14' },
  { name: 'fobizz', description: 'Ausgezeichnete Schule 2025-2026', logo: certFobizz, sizeClass: 'h-14 md:h-14 lg:h-16' },
  { name: 'WFOT', description: 'World Federation of Occupational Therapists', logo: certWfot, sizeClass: 'h-14 md:h-14 lg:h-16' },
  { name: 'ZFU', description: 'Staatliche Zentralstelle für Fernunterricht', logo: certZfu, sizeClass: 'h-10 md:h-10 lg:h-11' },
  { name: 'ICW', description: 'Initiative Chronische Wunden', logo: certIcw, sizeClass: 'h-12 md:h-12 lg:h-14' },
];

export const TrustSection = () => {
  const [selectedCert, setSelectedCert] = useState<typeof certifications[0] | null>(null);
  return (
    <section className="py-16 md:py-28 bg-background relative overflow-hidden">
      {/* Geometric Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-[5%] w-20 h-20 border-2 border-primary/8 rotate-6" />
        <div className="absolute bottom-24 right-[10%] w-28 h-28 bg-primary/5 -rotate-12" />
        <div className="absolute top-[50%] right-[3%] w-14 h-14 border-2 border-primary/8 rotate-45" />
      </div>

      <div className="container relative z-10">
        {/* Two Column Layout */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-24">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}>
            
            <span className="inline-block px-4 py-1 bg-primary/10 text-primary font-medium text-sm uppercase tracking-wider mb-6 rounded-full">
              Über uns
            </span>
            <h2 className="text-3xl md:text-4xl mb-6 font-semibold lg:text-5xl">
              Ihr zuverlässiger Partner für Gesundheitsbildung
            </h2>
            <div className="text-lg text-muted-foreground mb-8 space-y-4">
              <p>An 5 Standorten in Berlin und Brandenburg bildet sie Fachkräfte in pflegerischen, therapeutischen und medizinisch-technischen Berufen aus und bietet zudem Fort- und Weiterbildungen sowie Programme zur Anerkennung internationaler Fachkräfte für das deutsche Gesundheitswesen an.</p>
            </div>
            <Button asChild>
              <a href="/ueber-uns">
                Mehr erfahren
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </motion.div>

          {/* Right Column - Values Grid */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-3 sm:gap-4">
            
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="group bg-card p-4 sm:p-5 pb-3 sm:pb-4 shadow-soft hover:shadow-medium transition-all duration-300">
                  
                  <div className="w-12 h-12 mb-4 bg-muted flex items-center justify-center rounded-full group-hover:bg-primary/10 transition-colors">
                    <Icon className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <h4 className="font-bold mb-1 group-hover:text-primary transition-colors">{value.title}</h4>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </motion.div>);

            })}
          </motion.div>
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24">
          

          {/* Praxispartner */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Unsere Praxiseinrichtungen</span>
              <a href="/praxiseinrichtungen" className="group flex items-center gap-1.5 text-sm font-medium text-primary hover:underline shrink-0">
                Alle ansehen
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
              </a>
            </div>
            <div className="border-t border-primary/10 mt-2" />
            <div className="relative overflow-hidden py-10">
              <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
              <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
              <div className="flex overflow-hidden">
                <motion.div
                  className="flex items-center gap-14 shrink-0"
                  animate={{ x: ['0%', '-50%'] }}
                  transition={{ x: { repeat: Infinity, repeatType: 'loop', duration: 30, ease: 'linear' } }}
                >
                  {[...partners, ...partners].map((p, i) => (
                    <div key={`${p.name}-${i}`} className="flex items-center justify-center shrink-0" style={{ width: '150px', height: '60px' }}>
                      <img
                        src={p.logo}
                        alt={p.name}
                        className="max-h-[56px] max-w-[140px] w-auto object-contain hover:scale-110 transition-transform duration-300"
                        style={{ mixBlendMode: 'multiply' }}
                      />
                    </div>
                  ))}
                </motion.div>
              </div>
            </div>
            <div className="border-t border-primary/10" />
          </div>

          {/* Certification Detail Dialog */}
          <Dialog open={!!selectedCert} onOpenChange={() => setSelectedCert(null)}>
            <DialogContent className="sm:max-w-md flex flex-col items-center text-center gap-6">
              <DialogTitle className="sr-only">{selectedCert?.name}</DialogTitle>
              {selectedCert && (
                <>
                  <img
                    src={selectedCert.logo}
                    alt={`${selectedCert.name} Logo`}
                    className="max-h-40 max-w-[280px] object-contain"
                  />
                  <div>
                    <h3 className="text-xl font-bold mb-1">{selectedCert.name}</h3>
                    <p className="text-muted-foreground">{selectedCert.description}</p>
                  </div>
                </>
              )}
            </DialogContent>
          </Dialog>
        </motion.div>
      </div>
    </section>);

};