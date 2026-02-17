import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Mail, MapPin, ChevronDown, ChevronRight, GraduationCap, BookOpen, School, Globe, Building2, FileText, Users, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import adgLogo from '@/assets/adg-logo.png';

const megaMenuData = [
  {
    label: 'Ausbildung',
    href: '#ausbildung',
    color: 'ausbildung' as const,
    icon: GraduationCap,
    description: 'Berufliche Ausbildungen im Gesundheitswesen',
    children: [
      { label: 'Pflegefachfrau/-mann', href: '#' },
      { label: 'Physiotherapie', href: '#' },
      { label: 'Ergotherapie', href: '#' },
      { label: 'OTA / ATA', href: '#' },
      { label: 'Logopädie', href: '#' },
      { label: 'Diätassistenz', href: '#' },
      { label: 'Notfallsanitäter:in', href: '#' },
      { label: 'Hebamme / Entbindungspfleger', href: '#' },
    ],
  },
  {
    label: 'Weiterbildung',
    href: '#weiterbildung',
    color: 'weiterbildung' as const,
    icon: BookOpen,
    description: 'Fort- und Weiterbildungen für Fachkräfte',
    children: [
      { label: 'Wundexperte ICW', href: '#' },
      { label: 'Praxisanleitung', href: '#' },
      { label: 'Intensiv- & Anästhesiepflege', href: '#' },
      { label: 'OP-Pflege', href: '#' },
      { label: 'Hygienebeauftragte/r', href: '#' },
      { label: 'Palliative Care', href: '#' },
    ],
  },
  {
    label: 'Hochschule',
    href: '#hochschule',
    color: 'hochschule' as const,
    icon: School,
    description: 'Hochschulische Ausbildung & duales Studium',
    children: [
      { label: 'Pflege (B.Sc.)', href: '#' },
      { label: 'Physiotherapie (B.Sc.)', href: '#' },
      { label: 'Gesundheitsmanagement', href: '#' },
    ],
  },
  {
    label: 'Anerkennung',
    href: '#anerkennung',
    color: 'anerkennung' as const,
    icon: Globe,
    description: 'Qualifizierung internationaler Fachkräfte',
    children: [
      { label: 'Anerkennungsverfahren', href: '#' },
      { label: 'Qualifizierungskurse', href: '#' },
      { label: 'Sprachförderung', href: '#' },
    ],
  },
];

const secondaryLinks = [
  { label: 'Institute', href: '#institute', icon: Building2 },
  { label: 'Über uns', href: '#ueber-uns', icon: Users },
  { label: 'Bildungskonzept', href: '#bildungskonzept', icon: FileText },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMega, setActiveMega] = useState<string | null>(null);
  const [expandedMobile, setExpandedMobile] = useState<string | null>(null);
  const megaTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openMega = (label: string) => {
    if (megaTimeout.current) clearTimeout(megaTimeout.current);
    setActiveMega(label);
  };

  const closeMega = () => {
    megaTimeout.current = setTimeout(() => setActiveMega(null), 150);
  };

  return (
    <>
      {/* Top bar */}
      <div className="hidden lg:block bg-primary text-primary-foreground py-2">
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
            <a href="#standorte" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <MapPin className="w-4 h-4" />
              <span>Standorte Berlin & Brandenburg</span>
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
                      ? `bg-${item.color}/10 text-${item.color}`
                      : `hover:bg-${item.color}/10 hover:text-${item.color}`
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full bg-${item.color}`} />
                  {item.label}
                  <ChevronDown className={`w-4 h-4 opacity-50 transition-transform ${activeMega === item.label ? 'rotate-180' : ''}`} />
                </a>
              </div>
            ))}

            {secondaryLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-4 py-2.5 rounded-lg font-medium text-foreground hover:bg-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Button variant="outline" size="sm">Kontakt</Button>
            <Button variant="hero" size="sm">Jetzt bewerben</Button>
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
              className="absolute top-full left-0 right-0 bg-card border-t border-border shadow-lg z-50"
              onMouseEnter={() => openMega(activeMega)}
              onMouseLeave={closeMega}
            >
              <div className="container py-8">
                {megaMenuData
                  .filter((m) => m.label === activeMega)
                  .map((item) => (
                    <div key={item.label} className="grid lg:grid-cols-4 gap-8">
                      {/* Category header */}
                      <div className="lg:col-span-1">
                        <div className="flex items-center gap-3 mb-3">
                          <div className={`w-10 h-10 rounded-xl bg-${item.color}/10 flex items-center justify-center`}>
                            <item.icon className={`w-5 h-5 text-${item.color}`} />
                          </div>
                          <div>
                            <h3 className="font-display font-bold text-foreground">{item.label}</h3>
                            <span className={`w-2 h-2 rounded-full bg-${item.color} inline-block`} />
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
                        <a
                          href={item.href}
                          className={`inline-flex items-center gap-2 text-sm font-medium text-${item.color} hover:underline`}
                        >
                          Alle {item.label}sangebote
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>

                      {/* Links grid */}
                      <div className="lg:col-span-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
                        {item.children.map((child) => (
                          <a
                            key={child.label}
                            href={child.href}
                            className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-accent transition-colors group"
                          >
                            <span className={`w-1.5 h-1.5 rounded-full bg-${item.color} opacity-60 group-hover:opacity-100 transition-opacity`} />
                            <span className="text-sm font-medium text-foreground">{child.label}</span>
                            <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all ml-auto" />
                          </a>
                        ))}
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
                            {item.children.map((child) => (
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
                  </div>
                ))}

                {secondaryLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-foreground hover:bg-accent transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <link.icon className="w-4 h-4 text-muted-foreground" />
                    {link.label}
                  </a>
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
