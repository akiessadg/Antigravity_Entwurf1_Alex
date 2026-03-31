import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Send, Phone, Mail, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';


// Location background images
import locationBerlinBuch from '@/assets/location-berlin-buch.jpg';
import locationEberswalde from '@/assets/location-eberswalde.jpg';
import locationWildau from '@/assets/location-wildau.jpg';
import locationBrieskow from '@/assets/location-brieskow.jpg';
import locationGreifswald from '@/assets/location-greifswald.jpg';

const locations = [
{
  id: 'berlin-buch',
  name: 'Berlin-Buch',
  address: 'Schwanebecker Chaussee 4 E-H, 13125 Berlin',
  phone: '030 – 940 30 60',
  email: 'berlin@campus-berlin.de',
  bgImage: locationBerlinBuch
},
{
  id: 'eberswalde',
  name: 'Eberswalde',
  address: 'Schicklerstraße 20, 16225 Eberswalde',
  phone: '03334 – 231 52',
  email: 'eberswalde@campus-berlin.de',
  bgImage: locationEberswalde
},
{
  id: 'wildau',
  name: 'Wildau',
  address: 'Schwartzkopffstr. 9, 15745 Wildau',
  phone: '03375 2 – 51 72 0',
  email: 'wildau@campus-berlin.de',
  bgImage: locationWildau
},
{
  id: 'brieskow',
  name: 'Brieskow-Finkenheerd',
  address: 'Karl-Marx-Straße 28, 15295 Brieskow-Finkenheerd',
  phone: '033609 – 72 06 80',
  email: 'brieskow@campus-berlin.de',
  bgImage: locationBrieskow
},
{
  id: 'greifswald',
  name: 'Greifswald',
  address: 'Siemensallee 1, 17489 Greifswald',
  phone: '03834 – 39 11 20',
  email: 'greifswald@campus-berlin.de',
  bgImage: locationGreifswald
}];


export const LocationsSection = () => {
  const [selectedLocation, setSelectedLocation] = useState('berlin-buch');
  const [mapOpen, setMapOpen] = useState(false);

  const currentLocation = locations.find((loc) => loc.id === selectedLocation) || locations[0];

  return (
    <section
      id="kontakt"
      className="py-16 md:py-28 relative overflow-hidden transition-all duration-500"
      style={{
        backgroundImage: `url(${currentLocation.bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}>
      
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-primary/80" />

      <div className="container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12">
          
          <span className="inline-block px-4 py-1 bg-white/20 text-white font-medium text-sm uppercase tracking-wider rounded-full mb-6">
            Kontakt aufnehmen
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-white font-semibold">
            Unsere Standorte
          </h2>
        </motion.div>

        {/* Tabs for Locations */}
        <div className="w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mb-8">
            
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
              {locations.map((location) =>
              <button
                key={location.id}
                onClick={() => setSelectedLocation(location.id)}
                className={`flex items-center gap-1.5 sm:gap-2 h-9 sm:h-10 px-3 sm:px-5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
                selectedLocation === location.id ?
                'bg-white text-primary shadow-lg' :
                'bg-white/10 text-white/80 hover:bg-white/20 hover:text-white backdrop-blur-sm border border-white/20'}`
                }>
                
                  <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                  {location.name}
                </button>
              )}
            </div>
          </motion.div>

          {/* Spacer */}
          <div className="mb-8" />

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedLocation}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center">
              
              {/* Location Info + Map */}
              <div className="p-4 sm:p-8 lg:p-10">
                <h3 className="text-2xl font-bold text-white mb-6">
                  Campus {currentLocation.name}
                </h3>
                
                <div className="space-y-4 mb-6">
                  <button
                    onClick={() => setMapOpen(true)}
                    className="flex items-start gap-3 text-white/90 hover:text-white transition-colors group cursor-pointer text-left">
                    
                    <MapPin className="w-5 h-5 mt-0.5 shrink-0 text-white" />
                    <span className="group-hover:underline">{currentLocation.address}</span>
                  </button>
                  <a href={`tel:${currentLocation.phone.replace(/[\s–]/g, '')}`} className="flex items-center gap-3 text-white/90 hover:text-white transition-colors">
                    <Phone className="w-5 h-5 shrink-0 text-white" />
                    <span>{currentLocation.phone}</span>
                  </a>
                  <a href={`mailto:${currentLocation.email}`} className="flex items-center gap-3 text-white/90 hover:text-white transition-colors">
                    <Mail className="w-5 h-5 shrink-0 text-white" />
                    <span>{currentLocation.email}</span>
                  </a>
                </div>

                {/* Google Maps Dialog */}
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
                      className="w-full" />
                    
                  </DialogContent>
                </Dialog>
              </div>

              {/* Contact Form */}
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 sm:p-8 lg:p-10">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Kontaktformular Campus {currentLocation.name}
                </h3>
                <p className="mb-6 text-white/70">
                  Haben Sie Fragen? Wir helfen Ihnen gerne weiter.
                </p>

                <form className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Ihr Name"
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-white/60 transition-colors" />
                    
                    <input
                      type="email"
                      placeholder="Ihre E-Mail"
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-white/60 transition-colors" />
                    
                  </div>
                  <input
                    type="text"
                    placeholder="Betreff"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-white/60 transition-colors" />
                  
                  <textarea
                    placeholder="Ihre Nachricht"
                    rows={4}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-white/60 transition-colors resize-none" />
                  
                    <Button
                    type="submit"
                    size="lg"
                    variant="outline"
                    className="w-full text-primary bg-white border-white/30 hover:bg-white/90 hover:text-primary">
                    
                    <Send className="w-4 h-4 mr-2" />
                    Nachricht senden
                  </Button>
                </form>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>);

};