import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';

interface LocationInfo {
  name: string;
  address: string;
  phone: string;
  email: string;
  openingHours?: string;
}

interface LocationContactInfoProps {
  locations: LocationInfo[];
  color?: 'ausbildung' | 'weiterbildung' | 'hochschule' | 'anerkennung';
}

export const LocationContactInfo = ({ locations, color = 'ausbildung' }: LocationContactInfoProps) => {
  const [selectedLocation, setSelectedLocation] = useState(locations[0]?.name || '');
  const [mapOpen, setMapOpen] = useState(false);

  if (locations.length === 0) return null;

  const currentLocation = locations.find((loc) => loc.name === selectedLocation) || locations[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="space-y-6"
    >
      <h2 className="text-2xl font-bold">
        Kontakt nach Standort
      </h2>

      {/* Location Tabs - pill style like homepage but adapted for light bg */}
      <div className="flex flex-wrap gap-2">
        {locations.map((location) => (
          <button
            key={location.name}
            onClick={() => setSelectedLocation(location.name)}
            className={`flex items-center gap-1.5 h-9 sm:h-10 px-3 sm:px-5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
              selectedLocation === location.name
                ? 'bg-primary text-primary-foreground shadow-md'
                : 'bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary border border-border'
            }`}
          >
            <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
            {location.name}
          </button>
        ))}
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedLocation}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.25 }}
          className="grid md:grid-cols-2 gap-6"
        >
          {/* Location Info */}
          <div className="bg-primary p-6 sm:p-8">
            <h3 className="text-xl font-bold text-white mb-5">
              Campus {currentLocation.name}
            </h3>
            <div className="space-y-3">
              <button
                onClick={() => setMapOpen(true)}
                className="flex items-start gap-3 text-white/90 hover:text-white transition-colors group cursor-pointer text-left"
              >
                <MapPin className="w-5 h-5 mt-0.5 shrink-0 text-white/70" />
                <span className="text-sm group-hover:underline">{currentLocation.address}</span>
              </button>
              <a href={`tel:${currentLocation.phone.replace(/[\s–]/g, '')}`} className="flex items-center gap-3 text-white/90 hover:text-white transition-colors">
                <Phone className="w-5 h-5 shrink-0 text-white/70" />
                <span className="text-sm">{currentLocation.phone}</span>
              </a>
              <a href={`mailto:${currentLocation.email}`} className="flex items-center gap-3 text-white/90 hover:text-white transition-colors">
                <Mail className="w-5 h-5 shrink-0 text-white/70" />
                <span className="text-sm">{currentLocation.email}</span>
              </a>
              {currentLocation.openingHours && (
                <div className="flex items-center gap-3 text-white/90">
                  <Clock className="w-5 h-5 shrink-0 text-white/70" />
                  <span className="text-sm">{currentLocation.openingHours}</span>
                </div>
              )}
            </div>
          </div>

          {/* Contact Form */}
          <div className="border border-border bg-muted/30 p-6 sm:p-8">
            <h3 className="text-lg font-bold mb-2">Nachricht senden</h3>
            <p className="mb-5 text-sm text-muted-foreground">
              Haben Sie Fragen? Wir helfen Ihnen gerne weiter.
            </p>
            <form className="space-y-3">
              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Ihr Name"
                  className="w-full px-4 py-2.5 bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors text-sm"
                />
                <input
                  type="email"
                  placeholder="Ihre E-Mail"
                  className="w-full px-4 py-2.5 bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors text-sm"
                />
              </div>
              <input
                type="text"
                placeholder="Betreff"
                className="w-full px-4 py-2.5 bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors text-sm"
              />
              <textarea
                placeholder="Ihre Nachricht"
                rows={3}
                className="w-full px-4 py-2.5 bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none text-sm"
              />
              <Button
                type="submit"
                size="default"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <Send className="w-4 h-4 mr-2" />
                Nachricht senden
              </Button>
            </form>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Map Dialog */}
      <Dialog open={mapOpen} onOpenChange={setMapOpen}>
        <DialogContent className="max-w-3xl p-0 overflow-hidden">
          <DialogTitle className="px-6 pt-5 pb-3 text-lg font-bold">
            Campus {currentLocation.name}
          </DialogTitle>
          <p className="px-6 pb-4 text-sm text-muted-foreground">{currentLocation.address}</p>
          <iframe
            title={`Karte ${currentLocation.name}`}
            src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encodeURIComponent(currentLocation.address)}&zoom=14&maptype=roadmap`}
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full"
          />
        </DialogContent>
      </Dialog>
    </motion.div>
  );
};
