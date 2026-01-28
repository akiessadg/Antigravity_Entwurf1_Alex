import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Mail, MapPin, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navItems = [
  { 
    label: 'Ausbildung', 
    href: '#ausbildung',
    color: 'ausbildung',
    children: ['Pflegeausbildung', 'Physiotherapie', 'Ergotherapie', 'OTA/ATA']
  },
  { 
    label: 'Weiterbildung', 
    href: '#weiterbildung',
    color: 'weiterbildung',
    children: ['Wundexperte ICW', 'Praxisanleitung', 'Fachweiterbildungen']
  },
  { 
    label: 'Hochschule', 
    href: '#hochschule',
    color: 'hochschule',
    children: ['Duales Studium', 'Studiengänge']
  },
  { 
    label: 'Anerkennung', 
    href: '#anerkennung',
    color: 'anerkennung',
    children: ['Internationale Fachkräfte', 'Qualifizierung']
  },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top bar with contact info */}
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
            <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-display font-bold text-xl group-hover:scale-105 transition-transform">
              AdG
            </div>
            <div className="hidden sm:block">
              <div className="font-display font-bold text-lg text-foreground leading-tight">
                Akademie der Gesundheit
              </div>
              <div className="text-xs text-muted-foreground">
                Berlin/Brandenburg e.V.
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <a
                  href={item.href}
                  className={`flex items-center gap-1.5 px-4 py-2.5 rounded-lg font-medium text-foreground hover:bg-${item.color}/10 hover:text-${item.color} transition-colors`}
                >
                  <span className={`w-2 h-2 rounded-full bg-${item.color}`} />
                  {item.label}
                  <ChevronDown className="w-4 h-4 opacity-50" />
                </a>
                
                <AnimatePresence>
                  {activeDropdown === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 pt-2 min-w-[200px]"
                    >
                      <div className="bg-card rounded-xl shadow-lg border border-border p-2">
                        {item.children.map((child) => (
                          <a
                            key={child}
                            href="#"
                            className="block px-4 py-2.5 rounded-lg text-sm text-foreground hover:bg-accent transition-colors"
                          >
                            {child}
                          </a>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
            <a
              href="#ueber-uns"
              className="px-4 py-2.5 rounded-lg font-medium text-foreground hover:bg-accent transition-colors"
            >
              Über Uns
            </a>
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-3">
            <Button variant="outline" size="sm">
              Kontakt
            </Button>
            <Button variant="hero" size="sm">
              Jetzt bewerben
            </Button>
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

        {/* Mobile menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-border overflow-hidden"
            >
              <div className="container py-4 space-y-2">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-foreground hover:bg-${item.color}/10 transition-colors`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <span className={`w-3 h-3 rounded-full bg-${item.color}`} />
                    {item.label}
                  </a>
                ))}
                <a
                  href="#ueber-uns"
                  className="block px-4 py-3 rounded-lg font-medium text-foreground hover:bg-accent transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Über Uns
                </a>
                <div className="flex flex-col gap-2 pt-4 border-t border-border">
                  <Button variant="outline" className="w-full">
                    Kontakt
                  </Button>
                  <Button variant="hero" className="w-full">
                    Jetzt bewerben
                  </Button>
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
