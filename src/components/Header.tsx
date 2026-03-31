import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Phone, Mail, Hourglass } from 'lucide-react';
import { Button } from '@/components/ui/button';
import logo from '@/assets/logo.png';

interface UpcomingDate {
  title: string;
  date: string;
  location: string;
  href: string;
}

// Upcoming dates per category
const upcomingDates: Record<string, UpcomingDate[]> = {
  Ausbildung: [
    { title: 'Pflegefachfrau/-mann', date: '01.04.2025', location: 'Berlin-Buch', href: '/ausbildung/pflegefachfrau-pflegefachmann' },
    { title: 'Physiotherapeut:in', date: '01.09.2025', location: 'Eberswalde', href: '/ausbildung/physiotherapeutin' },
    { title: 'Ergotherapeut:in', date: '01.10.2025', location: 'Berlin-Buch', href: '/ausbildung/ergotherapeutin' },
  ],
  Weiterbildung: [
    { title: 'Hygienebeauftragte:r', date: '16.02.2026', location: 'Berlin-Buch', href: '/weiterbildung/hygienebeauftragte' },
    { title: 'Wundexperte ICW – Basiskurs', date: '23.02.2026', location: 'Eberswalde', href: '/weiterbildung/wundexperte-basiskurs' },
    { title: 'Wundexperte ICW – Rezertifizierung', date: '17.03.2026', location: 'Berlin-Buch', href: '/weiterbildung/wundexperte-rezertifizierung' },
  ],
  'Internationale Berufsanerkennung': [
    { title: 'Pflege', date: '15.03.2025', location: 'Berlin-Buch', href: '/anerkennung/pflege' },
    { title: 'Physiotherapie', date: '01.04.2025', location: 'Eberswalde', href: '/anerkennung/physiotherapie' },
  ],
};

// Mega Menu with categories
const navItems = [{
  label: 'Ausbildung',
  href: '/ausbildung',
  color: 'ausbildung',
  showAllLink: true,
  categories: [{
    name: 'Pflege',
    items: [{
      label: 'Pflegefachfrau/-mann',
      href: '/ausbildung/pflegefachfrau-pflegefachmann'
    }, {
      label: 'Pflegefachassistent:in',
      href: '/ausbildung/pflegefachassistentin'
    }, {
      label: 'Gesundheits- und Krankenpflegehelfer:in',
      href: '/ausbildung/gesundheits-und-krankenpflegehelferin'
    }, {
      label: 'Altenpflegehilfe',
      href: '/ausbildung/altenpflegehilfe'
    }]
  }, {
    name: 'Therapie',
    items: [{
      label: 'Physiotherapeut:in',
      href: '/ausbildung/physiotherapeutin'
    }, {
      label: 'Ergotherapeut:in',
      href: '/ausbildung/ergotherapeutin'
    }, {
      label: 'Logopäde:in',
      href: '/ausbildung/logopaedin'
    }]
  }, {
    name: 'Medizinisch-Technisch',
    items: [{
      label: 'OTA (Operationstechnische Assistenz)',
      href: '/ausbildung/ota'
    }, {
      label: 'ATA (Anästhesietechnische Assistenz)',
      href: '/ausbildung/ata'
    }, {
      label: 'MTR (Med. Technologie Radiologie)',
      href: '/ausbildung/mtr'
    }]
  }, {
    name: 'Rettungsdienst',
    items: [{
      label: 'Notfallsanitäter:in',
      href: '/ausbildung/notfallsanitaeterin'
    }]
  }]
}, {
  label: 'Weiterbildung',
  href: '/weiterbildung',
  color: 'weiterbildung',
  showAllLink: true,
  categories: [{
    name: 'Pflege',
    items: [{
      label: 'Praxisanleiter:in',
      href: '/weiterbildung/praxisanleiter'
    }, {
      label: 'Berufspädagogische Fortbildung für Praxisanleiter:innen',
      href: '/weiterbildung/berufspaedagogische-fortbildung-praxisanleiter'
    }, {
      label: 'Palliative Care',
      href: '/weiterbildung/palliative-care'
    }, {
      label: 'Pflegebasiskurs',
      href: '/weiterbildung/pflegebasiskurs'
    }, {
      label: 'Betreuungsassistenz',
      href: '/weiterbildung/betreuungsassistenz'
    }, {
      label: 'Pflichtfortbildung Betreuungsassistenz',
      href: '/weiterbildung/betreuungsassistenz-pflichtfortbildung'
    }]
  }, {
    name: 'DKG-Weiterbildungen',
    items: [{
      label: 'Notfallpflege (DKG)',
      href: '/weiterbildung/notfallpflege'
    }, {
      label: 'Intensiv- und Anästhesiepflege (DKG)',
      href: '/weiterbildung/intensiv-und-anaesthesiepflege-dkg'
    }, {
      label: 'Leiten einer Station/eines Bereiches (DKG)',
      href: '/weiterbildung/leiten-einer-station-dkg'
    }, {
      label: 'Pflege in der Onkologie (DKG)',
      href: '/weiterbildung/pflege-in-der-onkologie-dkg'
    }, {
      label: 'Pflege in Psychiatrie, Psychosomatik und Psychotherapie (DKG)',
      href: '/weiterbildung/pflege-psychiatrie-psychosomatik-psychotherapie-dkg'
    }, {
      label: 'Praxisanleitung (DKG)',
      href: '/weiterbildung/praxisanleitung-dkg'
    }]
  }, {
    name: 'Notfallmedizin & Rettungsdienst',
    items: [{
      label: 'Fachlehrgang Rettungssanitäter:in',
      href: '/weiterbildung/fachlehrgang-rettungssanitaeter'
    }, {
      label: 'Rettungssanitäter:in Prüfung',
      href: '/weiterbildung/rettungssanitaeter-pruefung'
    }, {
      label: 'Prehospital Poly Trauma Management',
      href: '/weiterbildung/prehospital-poly-trauma-management'
    }, {
      label: 'PALS – Babycode',
      href: '/weiterbildung/paediatrische-notfaelle-babycode'
    }, {
      label: 'Gynäkologische Notfälle',
      href: '/weiterbildung/notfaelle-in-der-schwangerschaft'
    }, {
      label: 'Gefahrensituationen im Rettungsdienst',
      href: '/weiterbildung/gefahren-im-rettungsdienst'
    }, {
      label: 'Saarower Fortbildungswoche',
      href: '/weiterbildung/saarower-fortbildungswoche'
    }, {
      label: 'Organisatorische:r Einsatzleiter:in',
      href: '/weiterbildung/organisatorischer-einsatzleiter'
    }, {
      label: 'Notfallschulungen für Kliniken und Praxen',
      href: '/weiterbildung/notfallschulungen-fuer-kliniken-und-praxen'
    }, {
      label: 'Simulationstrainings',
      href: '/weiterbildung/simulationstrainings'
    }]
  }, {
    name: 'Wundmanagement & Hygiene',
    items: [{
      label: 'Basisseminar Wundexperte ICW®',
      href: '/weiterbildung/basisseminar-wundexperte-icw'
    }, {
      label: 'DEKRA® Wundexpert:in',
      href: '/weiterbildung/dekra-wundexpertin'
    }, {
      label: 'Weiterbildung Wundmanagement',
      href: '/weiterbildung/zertifizierter-wundexpertein'
    }, {
      label: 'Hygienebeauftragte:r im Gesundheitswesen',
      href: '/weiterbildung/hygienebeauftragte'
    }]
  }, {
    name: 'Weitere Fachbereiche',
    items: [{
      label: 'Therapieberufe (Physiotherapie & Ergotherapie)',
      href: '/weiterbildung/therapieberufe'
    }, {
      label: 'Strahlenschutz Grundkurs (MTR)',
      href: '/weiterbildung/strahlenschutzkurs'
    }, {
      label: 'Strahlenschutz Aktualisierung (MTR)',
      href: '/weiterbildung/strahlenschutz-aktualisierung'
    }, {
      label: 'Praxisanleitende ATA/OTA',
      href: '/weiterbildung/praxisanleitende-funktionsdienst'
    }, {
      label: 'Ambulantes Operieren für MFA',
      href: '/weiterbildung/ambulantes-operieren'
    }, {
      label: 'Inhouse-Seminare',
      href: '/weiterbildung/inhouse-seminare'
    }]
  }]
}, {
  label: 'Studium',
  href: '/hochschule',
  color: 'hochschule',
  showAllLink: false,
  categories: [{
    name: 'Hochschule für Gesundheitsfachberufe Eberswalde (HGE)',
    items: [{
      label: 'Dualer Studiengang Hebamme, B.Sc.',
      href: '/hochschule/hebamme'
    }, {
      label: 'Dualer Studiengang Pflege, B.Sc.',
      href: '/hochschule/pflege'
    }, {
      label: 'Angewandte Pflegewissenschaft, B.Sc.',
      href: '/hochschule/angewandte-pflegewissenschaft'
    }]
  }]
}, {
  label: 'Internationale Berufsanerkennung',
  href: '/anerkennung',
  color: 'anerkennung',
  showAllLink: true,
  categories: [{
    name: 'Fachbereiche',
    items: [{
      label: 'Pflege',
      href: '/anerkennung/pflege'
    }, {
      label: 'Physiotherapie',
      href: '/anerkennung/physiotherapie'
    }, {
      label: 'Ergotherapie',
      href: '/anerkennung/ergotherapie'
    }, {
      label: 'Anästhesie- und Operationstechnische Assistenz',
      href: '/anerkennung/operationstechnische-assistenz'
    }]
  }]
}, {
  label: 'Über uns',
  href: '/ueber-uns',
  color: 'primary',
  showAllLink: false,
  categories: [{
    name: 'Akademie',
    items: [{
      label: 'Über die Akademie',
      href: '/ueber-uns'
    }, {
      label: 'Leitbild & Werte',
      href: '/ueber-uns/leitbild'
    }, {
      label: 'Geschichte',
      href: '/ueber-uns/geschichte'
    }]
  }, {
    name: 'Institute',
    items: [{
      label: 'Institut für digitale Lehre und Medien',
      href: '/institute/digitale-lehre'
    }, {
      label: 'Institut soziales Lehren und Lernen',
      href: '/institute/soziales-lehren'
    }]
  }, {
    name: 'Kontakt & Standorte',
    items: [{
      label: 'Kontaktformular',
      href: '/kontakt'
    }, {
      label: 'Alle Standorte',
      href: '/standorte'
    }, {
      label: 'Infoveranstaltungen',
      href: '/infoveranstaltungen'
    }]
  }, {
    name: 'Netzwerk',
    items: [{
      label: 'Mitgliedsunternehmen',
      href: '/partner/mitgliedsunternehmen'
    }, {
      label: 'Praxiseinrichtungen',
      href: '/partner/praxiseinrichtungen'
    }, {
      label: 'Pressemitteilungen',
      href: '/presse'
    }]
  }]
}];
const dropdownLightBgClasses: Record<string, string> = {
  ausbildung: 'bg-ausbildung-light',
  weiterbildung: 'bg-weiterbildung-light',
  hochschule: 'bg-hochschule-light',
  anerkennung: 'bg-anerkennung-light',
  primary: 'bg-primary-subtle'
};
const dropdownHoverClasses: Record<string, string> = {
  ausbildung: 'hover:bg-ausbildung hover:text-white',
  weiterbildung: 'hover:bg-weiterbildung hover:text-white',
  hochschule: 'hover:bg-hochschule hover:text-white',
  anerkennung: 'hover:bg-anerkennung hover:text-white',
  primary: 'hover:bg-primary hover:text-white'
};
const categoryColorClasses: Record<string, string> = {
  ausbildung: 'text-ausbildung',
  weiterbildung: 'text-weiterbildung',
  hochschule: 'text-hochschule',
  anerkennung: 'text-anerkennung',
  primary: 'text-primary'
};
const borderColorClasses: Record<string, string> = {
  ausbildung: 'border-ausbildung/20',
  weiterbildung: 'border-weiterbildung/20',
  hochschule: 'border-hochschule/20',
  anerkennung: 'border-anerkennung/20',
  primary: 'border-primary/20'
};
const dotColorClasses: Record<string, string> = {
  ausbildung: 'bg-ausbildung',
  weiterbildung: 'bg-weiterbildung',
  hochschule: 'bg-hochschule',
  anerkennung: 'bg-anerkennung',
  primary: 'bg-primary'
};
export const Header = ({ forceWhite = false }: { forceWhite?: boolean } = {}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, {
      passive: true
    });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${(scrolled || forceWhite) ? 'bg-background/95 backdrop-blur-md shadow-soft' : forceWhite ? 'bg-background/95 backdrop-blur-md shadow-soft' : 'bg-transparent'}`}>
      {/* Top Bar */}
      <div className="hidden lg:block bg-primary text-primary-foreground">
        <div className="container flex items-center justify-between py-2 text-sm">
          <div className="flex items-center gap-6">
            {/* Social Media Icons */}
            <div className="flex items-center gap-3">
              <a href="https://www.instagram.com/akademie_der_gesundheit/" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity" aria-label="Instagram">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z"/><path d="M12 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4z"/><circle cx="18.406" cy="5.594" r="1.44"/></svg>
              </a>
              <a href="https://www.linkedin.com/company/akademie-der-gesundheit/" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity" aria-label="LinkedIn">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
              <a href="https://www.tiktok.com/@akademie_der_gesundheit" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity" aria-label="TikTok">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/></svg>
              </a>
              <a href="https://www.youtube.com/@akademiedergesundheit" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity" aria-label="YouTube">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
            <span className="w-px h-4 bg-white/30" />
            <a href="tel:+4933183960" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Phone className="w-4 h-4" />
              <span>+49 (0) 30 / 30 30 96 - 0</span>
            </a>
            <a href="mailto:info@gesundheit-akademie.de" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Mail className="w-4 h-4" />
              <span>info@gesundheit-akademie.de</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a href="/login" className="flex items-center gap-1.5 hover:underline">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              Login
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="container flex items-center justify-between py-4">
        {/* Logo */}
        <a href="/" className="flex items-center gap-3 z-50">
          <img src={logo} alt="Akademie der Gesundheit" className="h-12 md:h-14 lg:h-16 w-auto object-contain" />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-0.5">
          {navItems.map(item => <div key={item.label} className="relative group" onMouseEnter={() => setActiveSubmenu(item.label)} onMouseLeave={() => setActiveSubmenu(null)}>
              <a href={item.href} className="flex items-center gap-1 px-2.5 py-2 rounded-lg text-[15px] font-medium transition-all text-foreground whitespace-nowrap">
                {item.label}
                {item.categories && <ChevronDown className="w-4 h-4" />}
              </a>
              
                      {/* Mega Menu */}
              {item.categories && item.color && <AnimatePresence>
                  {activeSubmenu === item.label && <motion.div initial={{
              opacity: 0,
              y: 10
            }} animate={{
              opacity: 1,
              y: 0
            }} exit={{
              opacity: 0,
              y: 10
            }}
            className={`absolute top-full ${
              item.label === 'Ausbildung' || item.label === 'Weiterbildung' || item.label === 'Studium'
                ? 'left-0' 
                : 'right-0'
            }`}
            style={{ minWidth: '100%' }}
          >
                      {/* Invisible bridge to prevent hover gap */}
                      <div className="h-2" />
                      <div className={`rounded-xl shadow-medium border border-border/50 overflow-hidden ${
                        item.categories.length > 4 ? 'w-[960px]' : item.categories.length > 3 ? 'w-[800px]' : item.categories.length > 2 ? 'w-[600px]' : 'w-[420px]'
                      } max-w-[calc(100vw-2rem)] ${dropdownLightBgClasses[item.color]}`}>
                        {/* Geometric accent bar */}
                        <div className={`h-1 bg-${item.color}`} />
                        
                        {/* Categories grid */}
                        <div className={`p-5 grid gap-6 ${item.categories.length > 4 ? 'grid-cols-5' : item.categories.length > 3 ? 'grid-cols-4' : item.categories.length > 2 ? 'grid-cols-3' : 'grid-cols-2'}`}>
                          {item.categories.map(category => <div key={category.name} className="space-y-2">
                              <h4 className={`text-xs font-bold uppercase tracking-wider ${categoryColorClasses[item.color]}`}>
                                {category.name}
                              </h4>
                              <div className="space-y-1">
                                {category.items.map(sub => <a key={sub.label} href={sub.href} className={`block px-3 py-1.5 rounded-md transition-colors text-foreground text-sm ${dropdownHoverClasses[item.color]}`}>
                                    {sub.label}
                                  </a>)}
                              </div>
                            </div>)}
                        </div>

                        {/* Upcoming Dates Footer Bar */}
                        {upcomingDates[item.label] && (
                          <div className={`mx-5 py-3 ${dropdownLightBgClasses[item.color]} border-t ${borderColorClasses[item.color]}`}>
                            <div className="flex items-center gap-5">
                              <Hourglass className={`w-4 h-4 shrink-0 ${categoryColorClasses[item.color]} opacity-60 animate-[spin_3s_ease-in-out_infinite]`} />
                              <div className="flex items-center gap-2 flex-wrap">
                                {upcomingDates[item.label].map((d, i) => (
                                  <a key={i} href={d.href} className={`inline-flex items-center gap-2 pl-3 pr-3 py-1 rounded-full bg-background/80 border ${borderColorClasses[item.color]} text-sm transition-all duration-300 hover:shadow-sm hover:bg-background hover:scale-105 hover:-translate-y-0.5`}>
                                    <span className="font-medium text-foreground">{d.title}</span>
                                    <span className={`text-xs font-semibold ${categoryColorClasses[item.color]}`}>{d.date}</span>
                                  </a>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}
                        
                        {/* Footer link */}
                        {item.showAllLink && (
                          <a href={item.href} className={`block text-center py-2.5 mx-5 text-sm font-medium border-t ${borderColorClasses[item.color]} transition-colors ${dropdownHoverClasses[item.color]}`}>
                            Alle anzeigen →
                          </a>
                        )}
                      </div>
                    </motion.div>}
                </AnimatePresence>}
            </div>)}
        </div>

        {/* CTA Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <a href="/kontakt">
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              Kontakt
            </Button>
          </a>
          <a href="/bewerbung">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              Jetzt bewerben
            </Button>
          </a>
        </div>
        <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden z-50 p-2 rounded-lg hover:bg-muted transition-colors" aria-label={isOpen ? 'Menü schließen' : 'Menü öffnen'}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>


      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && <motion.div initial={{
        opacity: 0,
        x: '100%'
      }} animate={{
        opacity: 1,
        x: 0
      }} exit={{
        opacity: 0,
        x: '100%'
      }} transition={{
        type: 'tween',
        duration: 0.3
      }} className="fixed inset-0 top-0 bg-background z-40 lg:hidden overflow-y-auto">
            <div className="container pt-24 pb-8">
              {navItems.map((item, i) => <motion.div key={item.label} initial={{
            opacity: 0,
            x: 20
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            delay: i * 0.05
          }} className={`border-b border-border/50 ${item.color ? dropdownLightBgClasses[item.color] : ''} rounded-lg mb-2`}>
                  <a href={item.href} className="block py-4 px-4 text-lg font-medium text-foreground">
                    {item.label}
                  </a>
                  {item.categories && <div className="pb-4 pl-4 space-y-4">
                      {item.categories.map(category => <div key={category.name}>
                          <h4 className={`text-xs font-bold uppercase tracking-wider mb-2 ${item.color ? categoryColorClasses[item.color] : ''}`}>
                            {category.name}
                          </h4>
                          <div className="space-y-1 pl-2">
                            {category.items.map(sub => <a key={sub.label} href={sub.href} className="block text-muted-foreground hover:text-foreground text-sm py-1">
                                {sub.label}
                              </a>)}
                          </div>
                        </div>)}
                    </div>}
                </motion.div>)}
              
              <div className="mt-8 space-y-4">
                <Button className="w-full" size="lg">
                  Jetzt bewerben
                </Button>
                <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                  <a href="tel:+4933183960" className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    +49 (0) 30 / 30 30 96 - 0
                  </a>
                  <a href="mailto:info@gesundheit-akademie.de" className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    info@gesundheit-akademie.de
                  </a>
                </div>
              </div>
            </div>
          </motion.div>}
      </AnimatePresence>
    </header>;
};