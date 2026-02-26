import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Mail, ChevronDown, ChevronRight, GraduationCap, BookOpen, School, Globe, Users, ExternalLink, LogIn, CheckCircle2, Instagram, Facebook, Youtube, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import adgLogo from '@/assets/adg-logo.png';
import menuAusbildung from '@/assets/menu/ausbildung.png';
import menuWeiterbildung from '@/assets/menu/weiterbildung.png';
import menuHochschule from '@/assets/menu/hochschule.png';
import menuAnerkennung from '@/assets/menu/anerkennung.png';
import menuUeberUns from '@/assets/menu/ueber-uns.png';

const megaMenuData = [
  {
    label: 'Ausbildung',
    href: '#ausbildung',
    color: 'ausbildung' as const,
    icon: GraduationCap,
    image: menuAusbildung,
    description: 'Berufliche Ausbildungen im Gesundheitswesen',
    children: [
      { label: 'Pflegefachfrau/-mann', href: '#' },
      { label: 'Pflegefachassistent:in', href: '#' },
      { label: 'Operationstechnische:r Assistent:in', href: '#' },
      { label: 'Anästhesietechnische:r Assistent:in', href: '#' },
      { label: 'Medizinische Technolog:in für Radiologie (MTR)', href: '#' },
      { label: 'Physiotherapeut:in', href: '#' },
      { label: 'Ergotherapeut:in', href: '#' },
      { label: 'Logopäde:in', href: '#' },
      { label: 'Notfallsanitäter:in', href: '#' },
      { label: 'Altenpflegehilfe', href: '#' },
    ],
  },
  {
    label: 'Weiterbildung',
    href: '#weiterbildung',
    color: 'weiterbildung' as const,
    icon: BookOpen,
    image: menuWeiterbildung,
    description: 'Fort- und Weiterbildungen für Fachkräfte',
    groups: [
      {
        groupLabel: 'Pflege',
        children: [
          { label: 'Berufspädagogische Weiterbildung für Praxisanleitende', href: '#' },
          { label: 'Berufspädagogische Fortbildung für Praxisanleitende', href: '#' },
          { label: 'Palliative Care', href: '#' },
          { label: 'Pflegebasiskurs', href: '#' },
          { label: 'Betreuungsassistenz', href: '#' },
          { label: 'Betreuungsassistenz-Pflichtfortbildung', href: '#' },
        ],
      },
      {
        groupLabel: 'DKG-Weiterbildung',
        children: [
          { label: 'Notfallpflege (DKG)', href: '#' },
          { label: 'Intensiv- und Anästhesiepflege (DKG)', href: '#' },
          { label: 'Leitung einer Station / eines Bereiches (DKG)', href: '#' },
          { label: 'Pflege in der Onkologie (DKG)', href: '#' },
          { label: 'Pflege in der Psychiatrie, Psychosomatik und Psychotherapie (DKG)', href: '#' },
          { label: 'Praxisanleitung (DKG)', href: '#' },
        ],
      },
      {
        groupLabel: 'Notfallmedizin',
        children: [
          { label: 'Fachlehrgang Rettungssanitäter:in', href: '#' },
          
          { label: 'Prehospital Poly Trauma Management', href: '#' },
          { label: 'Refresher Poly Trauma Management', href: '#' },
          { label: 'Pediatric Advanced Life Support (PALS)', href: '#' },
          { label: 'Gynäkologische Notfälle', href: '#' },
          { label: 'Gefahrensituationen im Rettungsdienst', href: '#' },
          { label: 'Saarower Fortbildungswoche', href: '#' },
          { label: 'Organisatorische:r Einsatzleiter:in', href: '#' },
          { label: 'Refresher Rettungssanitäter:in', href: '#' },
          { label: 'Refresher Praxisanleiter:in Notfallsanitäter:in', href: '#' },
          { label: 'Notfallschulungen für Kliniken und Praxen', href: '#' },
        ],
      },
      {
        groupLabel: 'Weitere Angebote',
        children: [
          { label: 'Simulationstraining', href: '#' },
          { label: 'Therapieberufe', href: '#' },
          { label: 'MTR-Fortbildung', href: '#' },
          { label: 'Anästhesie- & OP-Assistenz', href: '#' },
          { label: 'Hygienebeauftragte:r im Gesundheitswesen', href: '#' },
          { label: 'DEKRA® Wundexpert:in', href: '#' },
          { label: 'Intensiv- und Anästhesiepflege', href: '#' },
          { label: 'Inhouse Seminare', href: '#' },
          { label: 'Ambulantes Operieren für MFA', href: '#' },
        ],
      },
    ],
    children: [], // kept for type compat
  },
  {
    label: 'Hochschule',
    href: '#hochschule',
    color: 'hochschule' as const,
    icon: School,
    image: menuHochschule,
    description: 'Akademische Ausbildung & duales Studium',
    children: [
      { label: 'Dualer Studiengang Hebamme (B.Sc.)', href: '#' },
      { label: 'Dualer Studiengang Pflege (B.Sc.)', href: '#' },
    ],
  },
  {
    label: 'Internationale Anerkennung',
    href: '#anerkennung',
    color: 'anerkennung' as const,
    icon: Globe,
    image: menuAnerkennung,
    description: 'Qualifizierung internationaler Fachkräfte',
    children: [
      { label: 'Pflege', href: '#' },
      { label: 'Physiotherapie', href: '#' },
      { label: 'Ergotherapie', href: '#' },
      { label: 'Anästhesie- & OP-Assistenz', href: '#' },
    ],
  },
];

const secondaryLinks = [
  {
    label: 'Über uns',
    href: '#ueber-uns',
    icon: Users,
    isMega: true,
    description: 'Erfahre mehr über die Akademie der Gesundheit',
    children: [
      { label: 'Institute der Akademie', href: '#institute', description: 'Unsere spezialisierten Institute' },
      { label: 'Bildungskonzept', href: '#bildungskonzept', description: 'Unser pädagogischer Ansatz' },
      { label: 'Online Plattformen & Dienste', href: '#online-plattformen', description: 'Digitale Lern- und Serviceangebote' },
      { label: 'News & Aktuelles', href: '#news', description: 'Neuigkeiten rund um die Akademie' },
      { label: 'Karriere an der Akademie', href: '#karriere', description: 'Arbeiten bei der AdG' },
    ],
  },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMega, setActiveMega] = useState<string | null>(null);
  const [expandedMobile, setExpandedMobile] = useState<string | null>(null);
  const [activeSecondary, setActiveSecondary] = useState<string | null>(null);
  const megaTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const secondaryTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openMega = (label: string) => {
    if (megaTimeout.current) clearTimeout(megaTimeout.current);
    setActiveMega(label);
    setActiveSecondary(null);
  };

  const closeMega = () => {
    megaTimeout.current = setTimeout(() => setActiveMega(null), 150);
  };

  const openSecondary = (label: string) => {
    if (secondaryTimeout.current) clearTimeout(secondaryTimeout.current);
    setActiveSecondary(label);
    setActiveMega(null);
  };

  const closeSecondary = () => {
    secondaryTimeout.current = setTimeout(() => setActiveSecondary(null), 150);
  };

  return (
    <>
      {/* Top bar */}
      <div className="hidden lg:block bg-primary/80 backdrop-blur-md text-primary-foreground py-2">
        <div className="container flex items-center justify-between text-sm">
          <div className="flex items-center gap-6">
            <a href="tel:+493033470" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Phone className="w-4 h-4" />
              <span>030 334 70</span>
            </a>
            <a href="mailto:info@gesundheit-akademie.de" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Mail className="w-4 h-4" />
              <span>info@gesundheit-akademie.de</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 mr-4">
              <a href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors" aria-label="YouTube">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="#mitgliederbereich" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <LogIn className="w-4 h-4" />
              <span>Mitgliederbereich</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main header */}
      <motion.header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-md shadow-md'
            : 'bg-background'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="container flex items-center justify-between h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3 group">
            <img src={adgLogo} alt="Akademie der Gesundheit e.V." className="h-12 group-hover:scale-105 transition-transform" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {megaMenuData.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => openMega(item.label)}
                onMouseLeave={closeMega}
              >
                <a
                  href={item.href}
                  className={`flex items-center gap-1.5 px-4 py-2.5 rounded-lg font-medium text-foreground transition-colors ${
                    activeMega === item.label
                      ? 'bg-accent'
                      : 'hover:bg-accent'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full bg-${item.color}`} />
                  {item.label}
                  <ChevronDown className={`w-4 h-4 opacity-50 transition-transform ${activeMega === item.label ? 'rotate-180' : ''}`} />
                </a>
              </div>
            ))}

            {secondaryLinks.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => openSecondary(link.label)}
                onMouseLeave={closeSecondary}
              >
                <a
                  href={link.href}
                  className={`flex items-center gap-1.5 px-4 py-2.5 rounded-lg font-medium text-foreground transition-colors ${
                    activeSecondary === link.label ? 'bg-accent' : 'hover:bg-accent'
                  }`}
                >
                  {link.label}
                  {link.children && <ChevronDown className={`w-4 h-4 opacity-50 transition-transform ${activeSecondary === link.label ? 'rotate-180' : ''}`} />}
                </a>

                {/* Mega dropdown for Über uns */}
                <AnimatePresence>
                  {activeSecondary === link.label && link.children && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.15 }}
                      className="fixed left-0 right-0 mt-1 bg-[hsl(200,40%,97%)] border-t border-border shadow-lg z-50"
                      style={{ top: 'auto' }}
                      onMouseEnter={() => openSecondary(link.label)}
                      onMouseLeave={closeSecondary}
                    >
                      <div className="container py-8">
                        <div className="grid lg:grid-cols-5 gap-8">
                          {/* Info column */}
                          <div className="hidden lg:block lg:col-span-1">
                            <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden border border-border">
                              <img src={menuUeberUns} alt="Über uns" className="w-full h-full object-cover" />
                            </div>
                            <p className="text-sm text-muted-foreground mt-4">{link.description}</p>
                          </div>
                          {/* Links */}
                          <div className="lg:col-span-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-1">
                            {link.children.map((child) => (
                              <a
                                key={child.label}
                                href={child.href}
                                className="flex flex-col gap-1 px-4 py-3 rounded-lg hover:bg-accent transition-colors group"
                              >
                                <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">{child.label}</span>
                                {'description' in child && (
                                  <span className="text-xs text-muted-foreground">{(child as any).description}</span>
                                )}
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Button variant="outline" size="sm" className="h-8 px-3 text-sm border">Kontakt</Button>
            <Button variant="default" size="sm" className="h-8 px-3 text-sm">Jetzt bewerben</Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-accent transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Menü öffnen"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mega Menu Dropdown */}
        <AnimatePresence>
          {activeMega && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15 }}
              className={`absolute top-full left-0 right-0 border-t border-border shadow-lg z-50 ${
                activeMega === 'Ausbildung' ? 'bg-[hsl(185,100%,97%)]' :
                activeMega === 'Weiterbildung' ? 'bg-[hsl(80,60%,96%)]' :
                activeMega === 'Hochschule' ? 'bg-[hsl(28,100%,97%)]' :
                activeMega === 'Internationale Anerkennung' ? 'bg-[hsl(335,60%,97%)]' :
                'bg-card'
              }`}
              onMouseEnter={() => openMega(activeMega)}
              onMouseLeave={closeMega}
            >
              <div className="container py-8">
                {megaMenuData
                  .filter((m) => m.label === activeMega)
                  .map((item) => (
                    <div key={item.label} className="grid lg:grid-cols-5 gap-8">
                      {/* Category image */}
                      <div className="hidden lg:block lg:col-span-1">
                        <div className={`w-full aspect-[4/3] rounded-2xl overflow-hidden border border-${item.color}/20`}>
                          {'image' in item && item.image ? (
                            <img src={item.image} alt={item.label} className="w-full h-full object-cover" />
                          ) : (
                            <div className={`w-full h-full bg-${item.color}/10 flex flex-col items-center justify-center gap-3`}>
                              <item.icon className={`w-10 h-10 text-${item.color}`} />
                              <span className={`text-sm font-semibold text-${item.color}`}>{item.label}</span>
                            </div>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mt-4 mb-4">{item.description}</p>
                        <a
                          href={item.href}
                          className={`inline-flex items-center gap-2 text-sm font-medium text-${item.color} hover:underline`}
                        >
                          Alle {item.label}sangebote
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>

                      {/* Links grid */}
                      <div className="lg:col-span-4">
                        {'groups' in item && item.groups && item.groups.length > 0 ? (
                          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-h-[60vh] overflow-y-auto">
                            {item.groups.map((group: { groupLabel: string; children: { label: string; href: string }[] }) => (
                              <div key={group.groupLabel}>
                                <h4 className={`text-xs font-bold uppercase tracking-wider text-${item.color} mb-3 px-3`}>{group.groupLabel}</h4>
                                <div className="space-y-0.5">
                                  {group.children.map((child) => (
                                    <a
                                      key={child.label}
                                      href={child.href}
                                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-accent transition-colors group text-sm text-foreground"
                                    >
                                      <span className={`w-1.5 h-1.5 rounded-full bg-${item.color} opacity-60 group-hover:opacity-100 shrink-0`} />
                                      <span className="font-medium leading-tight">{child.label}</span>
                                    </a>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-1">
                            {item.children.map((child) => (
                              <a
                                key={child.label}
                                href={child.href}
                                className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-accent transition-colors group"
                              >
                                <span className={`w-1.5 h-1.5 rounded-full bg-${item.color} opacity-60 group-hover:opacity-100 transition-opacity`} />
                                <span className="text-sm font-medium text-foreground">{child.label}</span>
                                <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all ml-auto" />
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-border overflow-hidden bg-background"
            >
              <div className="container py-4 space-y-1 max-h-[80vh] overflow-y-auto">
                {megaMenuData.map((item) => (
                  <div key={item.label}>
                    <button
                      onClick={() => setExpandedMobile(expandedMobile === item.label ? null : item.label)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-lg font-medium text-foreground hover:bg-${item.color}/10 transition-colors`}
                    >
                      <span className="flex items-center gap-3">
                        <span className={`w-3 h-3 rounded-full bg-${item.color}`} />
                        {item.label}
                      </span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${expandedMobile === item.label ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {expandedMobile === item.label && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="pl-10 pb-2 space-y-1">
                            {'groups' in item && item.groups && item.groups.length > 0 ? (
                              item.groups.map((group: { groupLabel: string; children: { label: string; href: string }[] }) => (
                                <div key={group.groupLabel} className="mb-2">
                                  <span className="block px-4 py-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">{group.groupLabel}</span>
                                  {group.children.map((child) => (
                                    <a
                                      key={child.label}
                                      href={child.href}
                                      className="block px-4 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                                      onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                      {child.label}
                                    </a>
                                  ))}
                                </div>
                              ))
                            ) : (
                              item.children.map((child) => (
                                <a
                                  key={child.label}
                                  href={child.href}
                                  className="block px-4 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                                  onClick={() => setIsMobileMenuOpen(false)}
                                >
                                  {child.label}
                                </a>
                              ))
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}

                {/* Über uns with sub-items in mobile */}
                {secondaryLinks.map((link) => (
                  <div key={link.label}>
                    <button
                      onClick={() => setExpandedMobile(expandedMobile === link.label ? null : link.label)}
                      className="w-full flex items-center justify-between px-4 py-3 rounded-lg font-medium text-foreground hover:bg-accent transition-colors"
                    >
                      <span className="flex items-center gap-3">
                        <link.icon className="w-4 h-4 text-muted-foreground" />
                        {link.label}
                      </span>
                      {link.children && <ChevronDown className={`w-4 h-4 transition-transform ${expandedMobile === link.label ? 'rotate-180' : ''}`} />}
                    </button>
                    {link.children && (
                      <AnimatePresence>
                        {expandedMobile === link.label && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <div className="pl-10 pb-2 space-y-1">
                              {link.children.map((child) => (
                                <a
                                  key={child.label}
                                  href={child.href}
                                  className="block px-4 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                                  onClick={() => setIsMobileMenuOpen(false)}
                                >
                                  {child.label}
                                </a>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}
                  </div>
                ))}

                <div className="flex flex-col gap-2 pt-4 border-t border-border">
                  <Button variant="outline" className="w-full">Kontakt</Button>
                  <Button variant="hero" className="w-full">Jetzt bewerben</Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
};

export default Header;
