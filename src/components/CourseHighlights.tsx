import { motion } from 'framer-motion';
import { Clock, MapPin, Calendar, Euro, Award, Users } from 'lucide-react';

interface CourseHighlightsProps {
  duration: string;
  locationsCount: number;
  nextStart: string;
  tuitionFree?: boolean;
  color?: 'ausbildung' | 'weiterbildung' | 'hochschule' | 'anerkennung';
}

const colorClasses = {
  ausbildung: {
    gradient: 'from-ausbildung to-[hsl(195_100%_35%)]',
    bg: 'bg-ausbildung/10',
    text: 'text-ausbildung',
    border: 'border-ausbildung',
  },
  weiterbildung: {
    gradient: 'from-weiterbildung to-[hsl(85_100%_30%)]',
    bg: 'bg-weiterbildung/10',
    text: 'text-weiterbildung',
    border: 'border-weiterbildung',
  },
  hochschule: {
    gradient: 'from-hochschule to-[hsl(28_100%_45%)]',
    bg: 'bg-hochschule/10',
    text: 'text-hochschule',
    border: 'border-hochschule',
  },
  anerkennung: {
    gradient: 'from-anerkennung to-[hsl(340_85%_35%)]',
    bg: 'bg-anerkennung/10',
    text: 'text-anerkennung',
    border: 'border-anerkennung',
  },
};

export const CourseHighlights = ({
  duration,
  locationsCount,
  nextStart,
  tuitionFree = false,
  color = 'ausbildung',
}: CourseHighlightsProps) => {
  const colors = colorClasses[color];
  
  const highlights = [
    {
      icon: Clock,
      value: duration,
      label: 'Ausbildungsdauer',
      description: 'Vollzeit-Ausbildung',
    },
    {
      icon: MapPin,
      value: `${locationsCount} Standorte`,
      label: 'Regional verfügbar',
      description: 'Berlin & Brandenburg',
    },
    {
      icon: Calendar,
      value: nextStart,
      label: 'Nächster Start',
      description: 'Plätze verfügbar',
    },
    ...(tuitionFree ? [{
      icon: Euro,
      value: 'Schulgeldfrei',
      label: 'Keine Kosten',
      description: '+ Ausbildungsvergütung',
    }] : []),
  ];

  return (
    <section className="py-8 bg-gradient-to-r from-muted/50 via-background to-muted/50 border-y border-border relative overflow-hidden">
      {/* Subtle geometric decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className={`absolute -top-4 -right-4 w-24 h-24 border-2 ${colors.border} opacity-10 rotate-12`} />
        <div className={`absolute -bottom-4 -left-4 w-16 h-16 border-2 ${colors.border} opacity-10 -rotate-12`} />
      </div>
      
      <div className="container relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group relative"
              >
                <div className={`p-5 bg-card border-l-4 ${colors.border} shadow-soft hover:shadow-medium transition-all duration-300 h-full`}>
                  {/* Icon with gradient background */}
                  <div className={`w-12 h-12 mb-3 bg-gradient-to-br ${colors.gradient} rounded-full flex items-center justify-center shadow-colored`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  
                  {/* Value */}
                  <div className="font-bold text-lg mb-0.5">{item.value}</div>
                  
                  {/* Label */}
                  <div className={`text-sm font-medium ${colors.text}`}>{item.label}</div>
                  
                  {/* Description */}
                  <div className="text-xs text-muted-foreground mt-1">{item.description}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
