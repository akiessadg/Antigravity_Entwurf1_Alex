import { useState } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import logo from '@/assets/logo.png';
import certAzav from '@/assets/cert-azav-new.png';
import certGptw from '@/assets/cert-gptw.png';
import certDkg from '@/assets/cert-dkg.png';
import certFobizz from '@/assets/cert-fobizz.png';
import certWfot from '@/assets/cert-wfot.png';
import certZfu from '@/assets/cert-zfu.png';
import certIcw from '@/assets/cert-icw.png';

const footerLinks = {
  bildung: [
    { label: 'Ausbildung', href: '/ausbildung' },
    { label: 'Weiterbildung', href: '/weiterbildung' },
    { label: 'Hochschule', href: '/hochschule' },
    { label: 'Internationale Anerkennung', href: '/anerkennung' },
  ],
  service: [
    { label: 'Beratung', href: '/beratung' },
    { label: 'Bewerbung', href: '/bewerbung' },
    { label: 'Förderung', href: '/foerderung' },
    { label: 'Karriere', href: '/karriere' },
  ],
  akademie: [
    { label: 'Über uns', href: '/ueber-uns' },
    { label: 'Standorte', href: '/standorte' },
    { label: 'Team', href: '/team' },
    { label: 'Partner', href: '/partner' },
  ],
  rechtliches: [
    { label: 'Impressum', href: '/impressum' },
    { label: 'Datenschutz', href: '/datenschutz' },
    { label: 'AGB', href: '/agb' },
    { label: 'Barrierefreiheit', href: '/barrierefreiheit' },
  ],
};

const certifications = [
  { name: 'AZAV', description: 'Akkreditierung nach AZAV', src: certAzav, sizeClass: 'h-10 md:h-10 lg:h-11' },
  { name: 'Great Place to Work', description: 'Beste Arbeitgeber Berlin-Brandenburg 2025', src: certGptw, sizeClass: 'h-12 md:h-12 lg:h-14' },
  { name: 'DKG', description: 'Deutsche Krankenhausgesellschaft', src: certDkg, sizeClass: 'h-12 md:h-12 lg:h-14' },
  { name: 'fobizz', description: 'Ausgezeichnete Schule 2025-2026', src: certFobizz, sizeClass: 'h-14 md:h-14 lg:h-16' },
  { name: 'WFOT', description: 'World Federation of Occupational Therapists', src: certWfot, sizeClass: 'h-14 md:h-14 lg:h-16' },
  { name: 'ZFU', description: 'Staatliche Zentralstelle für Fernunterricht', src: certZfu, sizeClass: 'h-10 md:h-10 lg:h-11' },
  { name: 'ICW', description: 'Initiative Chronische Wunden', src: certIcw, sizeClass: 'h-12 md:h-12 lg:h-14' },
];

export const Footer = () => {
  const [selectedCert, setSelectedCert] = useState<typeof certifications[0] | null>(null);

  return (
    <footer className="bg-gradient-to-r from-[hsl(207_80%_28%)] to-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="container py-10 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-12">
          {/* Logo & Contact */}
          <div className="col-span-2">
            <div className="mb-8">
              <img src={logo} alt="Akademie der Gesundheit Berlin/Brandenburg" className="h-20 mb-4 brightness-0 invert" />
            </div>

            <div className="space-y-4 text-sm">
              <a href="tel:+4930303096-0" className="flex items-center gap-3 hover:text-white/80 transition-colors">
                <Phone className="w-4 h-4" />
                <span>+49 (0) 30 / 30 30 96 - 0</span>
              </a>
              <a href="mailto:info@gesundheit-akademie.de" className="flex items-center gap-3 hover:text-white/80 transition-colors">
                <Mail className="w-4 h-4" />
                <span>info@gesundheit-akademie.de</span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>Schwanebecker Chaussee 4E<br />13125 Berlin</span>
              </div>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-5">Bildung</h4>
            <ul className="space-y-3 text-sm">
              {footerLinks.bildung.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-primary-foreground/70 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-5">Service</h4>
            <ul className="space-y-3 text-sm">
              {footerLinks.service.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-primary-foreground/70 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-5">Akademie</h4>
            <ul className="space-y-3 text-sm">
              {footerLinks.akademie.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-primary-foreground/70 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-5">Rechtliches</h4>
            <ul className="space-y-3 text-sm">
              {footerLinks.rechtliches.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-primary-foreground/70 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Certifications Bar - full width white */}
      <div className="bg-white w-full">
        <div className="container py-8">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 lg:gap-12">
            <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider shrink-0">Zertifiziert durch</span>
            {certifications.map((cert) => (
              <button
                key={cert.name}
                onClick={() => setSelectedCert(cert)}
                className="group flex items-center gap-3 cursor-pointer bg-transparent border-none p-0"
                title={`${cert.name} – Klicken zum Vergrößern`}
              >
                <img
                  src={cert.src}
                  alt={`${cert.name} Logo`}
                  className={`${cert.sizeClass} max-w-[150px] object-contain group-hover:scale-110 transition-transform duration-300`}
                  style={{ mixBlendMode: 'multiply' }}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Certification Detail Dialog */}
      <Dialog open={!!selectedCert} onOpenChange={() => setSelectedCert(null)}>
        <DialogContent className="sm:max-w-md flex flex-col items-center text-center gap-6">
          <DialogTitle className="sr-only">{selectedCert?.name}</DialogTitle>
          {selectedCert && (
            <>
              <img
                src={selectedCert.src}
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

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <p className="text-primary-foreground/70">
            © 2026 Akademie der Gesundheit e.V. Alle Rechte vorbehalten.
          </p>
          <div className="flex items-center gap-4">
            <a href="https://www.instagram.com/akademie_der_gesundheit/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center bg-white/10 hover:bg-white/20 transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z"/>
                <path d="M12 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4z"/>
                <circle cx="18.406" cy="5.594" r="1.44"/>
              </svg>
            </a>
            <a href="https://www.linkedin.com/company/akademie-der-gesundheit/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center bg-white/10 hover:bg-white/20 transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
            <a href="https://www.tiktok.com/@akademie_der_gesundheit" target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center bg-white/10 hover:bg-white/20 transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
              </svg>
            </a>
            <a href="https://www.youtube.com/@akademiedergesundheit" target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center bg-white/10 hover:bg-white/20 transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
