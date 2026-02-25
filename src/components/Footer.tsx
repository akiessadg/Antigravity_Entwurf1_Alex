import { Mail, Phone, MapPin, Instagram, Facebook, Youtube, Linkedin, ArrowUp } from 'lucide-react';
import adgLogo from '@/assets/adg-logo.png';

const footerLinks = {
  bildung: [
    { label: 'Ausbildung', href: '#ausbildung', color: 'bg-ausbildung' },
    { label: 'Weiterbildung', href: '#weiterbildung', color: 'bg-weiterbildung' },
    { label: 'Hochschule', href: '#hochschule', color: 'bg-hochschule' },
    { label: 'Anerkennung', href: '#anerkennung', color: 'bg-anerkennung' },
  ],
  service: [
    { label: 'Beratung', href: '#beratung' },
    { label: 'Bewerbung', href: '#bewerbung' },
    { label: 'Karriere', href: '#karriere' },
    { label: 'Presse', href: '#presse' },
  ],
  rechtliches: [
    { label: 'Impressum', href: '#impressum' },
    { label: 'Datenschutz', href: '#datenschutz' },
    { label: 'Barrierefreiheit', href: '#barrierefreiheit' },
    { label: 'Cookie-Einstellungen', href: '#cookies' },
  ],
};

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
];

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="container py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <img src={adgLogo} alt="Akademie der Gesundheit e.V." className="h-12 brightness-0 invert" />
            </div>
            <p className="text-primary-foreground/80 mb-6 max-w-sm">
              Exzellente Bildung für die Gesundheitsberufe von morgen. 
              Seit über 30 Jahren bilden wir Fachkräfte aus und weiter.
            </p>
            <div className="space-y-3">
              <a href="tel:+493033470" className="flex items-center gap-3 text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                <Phone className="w-4 h-4" />
                <span>030 334 70</span>
              </a>
              <a href="mailto:info@gesundheit-akademie.de" className="flex items-center gap-3 text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                <Mail className="w-4 h-4" />
                <span>info@gesundheit-akademie.de</span>
              </a>
              <div className="flex items-center gap-3 text-primary-foreground/80">
                <MapPin className="w-4 h-4" />
                <span>Berlin & Brandenburg</span>
              </div>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider mb-4">
              Bildung
            </h4>
            <ul className="space-y-3">
              {footerLinks.bildung.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="flex items-center gap-2.5 text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    <span className={`w-2 h-2 rounded-full ${link.color} shrink-0`} />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider mb-4">
              Service
            </h4>
            <ul className="space-y-3">
              {footerLinks.service.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider mb-4">
              Rechtliches
            </h4>
            <ul className="space-y-3">
              {footerLinks.rechtliches.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-primary-foreground/60">
            © 2024 Akademie der Gesundheit e.V. Alle Rechte vorbehalten.
          </div>
          <div className="flex items-center gap-6">
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-9 h-9 rounded-lg bg-primary-foreground/10 flex items-center justify-center text-primary-foreground/70 hover:bg-primary-foreground/20 hover:text-primary-foreground transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
            {/* Back to top */}
            <button
              onClick={scrollToTop}
              className="w-9 h-9 rounded-lg bg-primary-foreground/10 flex items-center justify-center text-primary-foreground/70 hover:bg-primary-foreground/20 hover:text-primary-foreground transition-colors"
              aria-label="Nach oben scrollen"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
