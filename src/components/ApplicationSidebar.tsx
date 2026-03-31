import { motion } from 'framer-motion';
import { Calendar, MapPin, ArrowRight, Phone, Mail, Users, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface ApplicationSidebarProps {
  startDates: string[];
  locations: string[];
  phone?: string;
  email?: string;
  color?: 'ausbildung' | 'weiterbildung' | 'hochschule' | 'anerkennung';
}

const colorClasses = {
  ausbildung: {
    gradient: 'from-ausbildung to-[hsl(195_100%_35%)]',
    bg: 'bg-ausbildung',
    text: 'text-ausbildung',
    border: 'border-ausbildung',
  },
  weiterbildung: {
    gradient: 'from-weiterbildung to-[hsl(85_100%_30%)]',
    bg: 'bg-weiterbildung',
    text: 'text-weiterbildung',
    border: 'border-weiterbildung',
  },
  hochschule: {
    gradient: 'from-hochschule to-[hsl(28_100%_45%)]',
    bg: 'bg-hochschule',
    text: 'text-hochschule',
    border: 'border-hochschule',
  },
  anerkennung: {
    gradient: 'from-anerkennung to-[hsl(340_85%_35%)]',
    bg: 'bg-anerkennung',
    text: 'text-anerkennung',
    border: 'border-anerkennung',
  },
};

export const ApplicationSidebar = ({
  startDates,
  locations,
  phone = '+49 (0) 30 / 30 30 96 - 0',
  email = 'ausbildung@gesundheit-akademie.de',
  color = 'ausbildung',
}: ApplicationSidebarProps) => {
  const colors = colorClasses[color];
  
  return (
    <div className="space-y-6">
      {/* Main Application Card */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className={`sticky top-24 overflow-hidden shadow-medium hover:shadow-strong transition-all duration-300`}>
          {/* Gradient Header */}
          <div className={`bg-gradient-to-r ${colors.gradient} p-6 text-white relative overflow-hidden`}>
            {/* Decorative circles */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-white/5 rounded-full" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-5 h-5" />
                <span className="text-sm font-medium opacity-90">Jetzt bewerben</span>
              </div>
              <h3 className="text-xl font-bold">Starten Sie Ihre Karriere</h3>
              <p className="text-sm opacity-80 mt-1">
                Sichern Sie sich Ihren Ausbildungsplatz
              </p>
            </div>
          </div>
          
          <CardContent className="p-6 space-y-6">
            {/* Start Dates */}
            <div>
              <h4 className="font-medium mb-3 flex items-center gap-2">
                <Calendar className={`w-4 h-4 ${colors.text}`} />
                Nächste Starttermine
              </h4>
              <div className="space-y-2">
                {startDates.map((date, index) => (
                  <motion.div 
                    key={index} 
                    className={`flex items-center justify-between p-3 bg-muted/50 border-l-2 ${colors.border} hover:bg-muted transition-colors`}
                    whileHover={{ x: 4 }}
                  >
                    <span className="font-medium">{date}</span>
                    <span className="text-xs text-success bg-success/10 px-2 py-1 rounded-full font-medium">
                      Plätze frei
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
            
            {/* Locations */}
            <div>
              <h4 className="font-medium mb-3 flex items-center gap-2">
                <MapPin className={`w-4 h-4 ${colors.text}`} />
                Verfügbare Standorte
              </h4>
              <div className="flex flex-wrap gap-2">
                {locations.map((location, index) => (
                  <motion.span 
                    key={index} 
                    className="text-sm bg-muted px-3 py-1.5 rounded-full font-medium hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                    whileHover={{ scale: 1.05 }}
                  >
                    {location}
                  </motion.span>
                ))}
              </div>
            </div>
            
            <Button className="w-full group" size="lg">
              Jetzt bewerben
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <div className="text-center">
              <a href="/infoveranstaltungen" className="text-sm text-primary hover:underline inline-flex items-center gap-1">
                Oder besuchen Sie unsere Infoveranstaltung
                <ArrowRight className="w-3 h-3" />
              </a>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Contact Card */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="shadow-soft border-l-4 border-primary hover:shadow-medium transition-all duration-300">
          <CardContent className="p-6">
            <h4 className="font-bold mb-4 flex items-center gap-2">
              <Users className={`w-5 h-5 ${colors.text}`} />
              Beratung & Kontakt
            </h4>
            <p className="text-sm text-muted-foreground mb-4">
              Haben Sie Fragen zur Ausbildung? Unser Beratungsteam hilft Ihnen gerne weiter.
            </p>
            <div className="space-y-3 text-sm">
              <motion.a 
                href={`tel:${phone.replace(/\s/g, '')}`} 
                className="flex items-center gap-2 text-primary hover:underline"
                whileHover={{ x: 4 }}
              >
                <Phone className="w-4 h-4" />
                {phone}
              </motion.a>
              <motion.a 
                href={`mailto:${email}`} 
                className="flex items-center gap-2 text-primary hover:underline"
                whileHover={{ x: 4 }}
              >
                <Mail className="w-4 h-4" />
                {email}
              </motion.a>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};
