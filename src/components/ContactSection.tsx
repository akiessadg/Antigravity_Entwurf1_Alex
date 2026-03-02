import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Clock, ArrowRight, Building2, ExternalLink } from 'lucide-react';
import DecoShapes from '@/components/DecoShapes';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

const emailRouting: Record<string, string> = {
  ausbildung: 'ausbildung@gesundheit-akademie.de',
  weiterbildung: 'weiterbildung@gesundheit-akademie.de',
  hochschule: 'hochschule@gesundheit-akademie.de',
  anerkennung: 'anerkennung@gesundheit-akademie.de',
  sonstiges: 'info@gesundheit-akademie.de',
};

const locations = [
  {
    name: 'Campus Berlin-Buch',
    abbr: 'BB',
    address: 'Schwanebecker Chaussee 4e, 13125 Berlin',
    phone: '030 334 70',
    email: 'berlin-buch@gesundheit-akademie.de',
    mapsQuery: 'Akademie+der+Gesundheit+Schwanebecker+Chaussee+4e+13125+Berlin',
  },
  {
    name: 'Campus Bad Saarow',
    abbr: 'BS',
    address: 'Pieskower Str. 33, 15526 Bad Saarow',
    phone: '033631 73 40',
    email: 'bad-saarow@gesundheit-akademie.de',
    mapsQuery: 'Akademie+der+Gesundheit+Pieskower+Str+33+15526+Bad+Saarow',
  },
  {
    name: 'Campus Eberswalde',
    abbr: 'EW',
    address: 'Schicklerstr. 20, 16225 Eberswalde',
    phone: '03334 23 180',
    email: 'eberswalde@gesundheit-akademie.de',
    mapsQuery: 'Akademie+der+Gesundheit+Schicklerstr+20+16225+Eberswalde',
  },
  {
    name: 'Campus Bernau',
    abbr: 'BN',
    address: 'Ladeburger Str. 17, 16321 Bernau',
    phone: '03338 70 45 0',
    email: 'bernau@gesundheit-akademie.de',
    mapsQuery: 'Akademie+der+Gesundheit+Ladeburger+Str+17+16321+Bernau',
  },
  {
    name: 'Campus Brieskow-Finkenheerd',
    abbr: 'BF',
    address: 'Müllroser Str. 51, 15295 Brieskow-Finkenheerd',
    phone: '0335 500 20',
    email: 'brieskow@gesundheit-akademie.de',
    mapsQuery: 'Brieskow-Finkenheerd+Müllroser+Str+51+15295',
  },
  {
    name: 'Campus Greifswald',
    abbr: 'GW',
    address: 'Ellernholzstr. 1-2, 17489 Greifswald',
    phone: '03834 79 46 0',
    email: 'greifswald@gesundheit-akademie.de',
    mapsQuery: 'Greifswald+Ellernholzstr+1+17489',
  },
];

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [mapLocation, setMapLocation] = useState<typeof locations[0] | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const targetEmail = emailRouting[formData.subject] || emailRouting.sonstiges;
    console.log(`Form submitted → routed to: ${targetEmail}`, formData);
  };

  return (
    <section className="relative py-20 lg:py-32 bg-background overflow-hidden" id="kontakt">
      <DecoShapes shapes={[
        { type: 'filled', color: '335, 85%, 45%', width: 160, height: 120, rotate: 18, top: '4%', right: '-2%', opacity: 0.05 },
        { type: 'outline', color: '80, 100%, 40%', width: 180, height: 150, rotate: -10, bottom: '10%', left: '-3%', opacity: 0.15 },
      ]} />
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Wir sind <span className="text-primary">für dich da</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Hast du Fragen zu unseren Bildungsangeboten? Unsere Beratungsteams helfen dir gerne weiter.
          </p>
        </motion.div>

        {/* Location Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {locations.map((loc, index) => (
            <motion.div
              key={loc.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-card rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-shadow"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <span className="font-display font-bold text-sm text-primary">{loc.abbr}</span>
              </div>
              <h3 className="font-display font-bold text-foreground mb-2">{loc.name}</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <button
                  onClick={() => setMapLocation(loc)}
                  className="flex items-start gap-2 hover:text-primary transition-colors text-left w-full"
                >
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary/60" />
                  <span className="underline decoration-primary/30 underline-offset-2">{loc.address}</span>
                </button>
                <a href={`tel:${loc.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 hover:text-primary transition-colors">
                  <Phone className="w-4 h-4 flex-shrink-0 text-primary/60" />
                  <span>{loc.phone}</span>
                </a>
                <a href={`mailto:${loc.email}`} className="flex items-center gap-2 hover:text-primary transition-colors">
                  <Mail className="w-4 h-4 flex-shrink-0 text-primary/60" />
                  <span className="truncate">{loc.email}</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google Maps Dialog */}
        <Dialog open={!!mapLocation} onOpenChange={(open) => !open && setMapLocation(null)}>
          <DialogContent className="max-w-2xl p-0 overflow-hidden">
            <DialogHeader className="p-6 pb-0">
              <DialogTitle className="font-display text-xl">{mapLocation?.name}</DialogTitle>
              <p className="text-sm text-muted-foreground">{mapLocation?.address}</p>
            </DialogHeader>
            <div className="w-full h-[400px]">
              {mapLocation && (
                <iframe
                  title={`Karte ${mapLocation.name}`}
                  src={`https://www.google.com/maps?q=${mapLocation.mapsQuery}&output=embed`}
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              )}
            </div>
            <div className="p-4 pt-0 flex justify-end">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapLocation?.mapsQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
              >
                In Google Maps öffnen
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </DialogContent>
        </Dialog>

        {/* Contact Form + Info */}
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Info sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 space-y-4"
          >
            <h3 className="font-display text-xl font-bold text-secondary mb-2">Service Point</h3>
            {[
              { icon: Phone, label: 'Telefon', value: '030 334 70', href: 'tel:+493033470' },
              { icon: Mail, label: 'E-Mail', value: 'info@gesundheit-akademie.de', href: 'mailto:info@gesundheit-akademie.de' },
              { icon: Clock, label: 'Öffnungszeiten', value: 'Mo-Fr: 08:00 - 16:00 Uhr', href: null },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                whileHover={{ x: 4 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">{item.label}</div>
                  {item.href ? (
                    <a href={item.href} className="font-semibold text-foreground hover:text-primary transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    <div className="font-semibold text-foreground">{item.value}</div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3"
          >
            <div className="bg-card rounded-2xl p-8 shadow-card relative">
              {/* Routing info micro-animation connected to form */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="mb-6 flex items-start gap-3 p-3 rounded-xl bg-primary/5 border border-primary/10"
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                  className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5"
                >
                  <ArrowRight className="w-4 h-4 text-primary" />
                </motion.div>
                <div>
                  <span className="text-sm font-semibold text-foreground">Intelligentes Routing</span>
                  <p className="text-xs text-muted-foreground mt-0.5">Deine Nachricht wird je nach Betreff automatisch an die zuständige Abteilung weitergeleitet.</p>
                </div>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 4 }}
                  className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-2"
                />
              </motion.div>

              <h3 className="font-display text-xl font-bold text-foreground mb-6">
                Kontaktformular
              </h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">Name *</label>
                    <input type="text" id="name" required className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors" placeholder="Dein Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">E-Mail *</label>
                    <input type="email" id="email" required className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors" placeholder="deine@email.de" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">Telefon</label>
                    <input type="tel" id="phone" className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors" placeholder="Optional" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">Betreff *</label>
                    <select id="subject" required className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors" value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })}>
                      <option value="">Bitte wählen</option>
                      <option value="ausbildung">Ausbildung</option>
                      <option value="weiterbildung">Fort- & Weiterbildung</option>
                      <option value="hochschule">Hochschule / Studium</option>
                      <option value="anerkennung">Internationale Berufsanerkennung</option>
                      <option value="sonstiges">Sonstiges</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">Nachricht *</label>
                  <textarea id="message" required rows={5} className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors resize-none" placeholder="Wie können wir dir helfen?" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} />
                </div>

                {/* Show target email based on subject */}
                {formData.subject && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="text-sm text-muted-foreground flex items-center gap-2"
                  >
                    <ArrowRight className="w-4 h-4 text-primary" />
                    Wird gesendet an: <span className="font-medium text-foreground">{emailRouting[formData.subject] || emailRouting.sonstiges}</span>
                  </motion.div>
                )}

                <div className="text-sm text-muted-foreground">
                  Mit dem Absenden stimmst du unserer{' '}
                  <a href="#datenschutz" className="text-primary hover:underline">Datenschutzerklärung</a>{' '}zu.
                </div>
                <Button type="submit" variant="default" size="lg" className="w-full">
                  <Send className="w-5 h-5" />
                  Nachricht senden
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
