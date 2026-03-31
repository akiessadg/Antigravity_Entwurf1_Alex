import { motion } from 'framer-motion';
import { FileText, Stethoscope, Building2, Scale } from 'lucide-react';

interface TimelineItem {
  title: string;
  description: string;
}

interface CourseTimelineProps {
  items: TimelineItem[];
  color?: 'ausbildung' | 'weiterbildung' | 'hochschule' | 'anerkennung';
}

const colorClasses = {
  ausbildung: {
    gradient: 'from-ausbildung to-[hsl(195_100%_35%)]',
    bg: 'bg-ausbildung',
    text: 'text-ausbildung',
    line: 'bg-ausbildung/30',
    dot: 'border-ausbildung bg-ausbildung',
  },
  weiterbildung: {
    gradient: 'from-weiterbildung to-[hsl(85_100%_30%)]',
    bg: 'bg-weiterbildung',
    text: 'text-weiterbildung',
    line: 'bg-weiterbildung/30',
    dot: 'border-weiterbildung bg-weiterbildung',
  },
  hochschule: {
    gradient: 'from-hochschule to-[hsl(28_100%_45%)]',
    bg: 'bg-hochschule',
    text: 'text-hochschule',
    line: 'bg-hochschule/30',
    dot: 'border-hochschule bg-hochschule',
  },
  anerkennung: {
    gradient: 'from-anerkennung to-[hsl(340_85%_35%)]',
    bg: 'bg-anerkennung',
    text: 'text-anerkennung',
    line: 'bg-anerkennung/30',
    dot: 'border-anerkennung bg-anerkennung',
  },
};

const icons = [FileText, Stethoscope, Building2, Scale];

export const CourseTimeline = ({ items, color = 'ausbildung' }: CourseTimelineProps) => {
  const colors = colorClasses[color];
  
  return (
    <div className="relative">
      {/* Timeline line */}
      <div className={`absolute left-6 top-0 bottom-0 w-0.5 ${colors.line}`} />
      
      <div className="space-y-6">
        {items.map((item, index) => {
          const Icon = icons[index % icons.length];
          
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="relative pl-16 group"
            >
              {/* Timeline dot */}
              <div className="absolute left-0 top-0">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${colors.gradient} flex items-center justify-center shadow-colored group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
              </div>
              
              {/* Content card */}
              <div className="bg-card p-5 border-l-4 border-transparent group-hover:border-l-4 group-hover:border-primary shadow-soft group-hover:shadow-medium transition-all duration-300">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                  <span className={`px-3 py-1 text-xs font-medium rounded-full ${colors.bg} ${colors.text}`}>
                    Modul {index + 1}
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
