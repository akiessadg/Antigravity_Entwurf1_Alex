 import { motion } from 'framer-motion';
 import { ArrowRight, Clock, MapPin, Calendar, Euro } from 'lucide-react';
 import { Button } from '@/components/ui/button';
 
 interface CourseCardProps {
   title: string;
   description: string;
   image: string;
   duration: string;
   locations: string[];
   startDates?: string[];
   tuitionFree?: boolean;
   href: string;
   color: 'ausbildung' | 'weiterbildung' | 'hochschule' | 'anerkennung';
   index?: number;
 }
 
const colorBadgeClasses: Record<string, string> = {
  ausbildung: 'bg-[hsl(85_100%_32%)] text-white',
  weiterbildung: 'bg-[hsl(85_100%_32%)] text-white',
  hochschule: 'bg-hochschule text-white',
  anerkennung: 'bg-anerkennung text-white',
};
 
 const colorBorderClasses: Record<string, string> = {
   ausbildung: 'border-ausbildung',
   weiterbildung: 'border-weiterbildung',
   hochschule: 'border-hochschule',
   anerkennung: 'border-anerkennung',
 };
 
 export const CourseCard = ({
   title,
   description,
   image,
   duration,
   locations,
   startDates,
   tuitionFree = false,
   href,
   color,
   index = 0,
 }: CourseCardProps) => {
   return (
     <motion.div
       initial={{ opacity: 0, y: 30 }}
       whileInView={{ opacity: 1, y: 0 }}
       viewport={{ once: true }}
       transition={{ delay: index * 0.1 }}
        whileHover={{ y: -3 }}
        className="group cursor-pointer"
     >
       <a
         href={href}
         className={`flex flex-col bg-card overflow-hidden shadow-soft hover:shadow-lg transition-all duration-300 h-full border-l-4 ${colorBorderClasses[color]}`}
       >
         {/* Image Container */}
         <div className="relative h-48 overflow-hidden flex-shrink-0">
           <img
             src={image}
             alt={title}
             className="w-full h-full object-cover"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
           
            {/* Tuition Free Badge */}
            {tuitionFree && (
              <div className={`absolute bottom-3 left-3 px-3 py-1 ${colorBadgeClasses[color]} text-sm font-medium rounded-full flex items-center gap-1 z-10`}>
                <Euro className="w-3.5 h-3.5" />
                Schulgeldfreie Ausbildung
              </div>
            )}
         </div>
 
         {/* Content */}
         <div className="p-6 flex flex-col flex-1">
           {/* Title */}
           <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
             {title}
           </h3>
           
           {/* Description */}
           <p className="text-muted-foreground mb-4 line-clamp-2">
             {description}
           </p>
 
            {/* Info List */}
            <div className="flex flex-col gap-2 mb-4 text-sm">
              {startDates && startDates.length > 0 && (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-4 h-4 text-primary shrink-0" />
                  <span>Nächster Start: {startDates[0]}</span>
                </div>
              )}
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="w-4 h-4 text-primary shrink-0" />
                <span>{duration}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary shrink-0" />
                <span>{locations.length > 2 ? `${locations.length} Standorte` : locations.join(', ')}</span>
              </div>
            </div>
 
           {/* CTA - pushed to bottom */}
           <div className="mt-auto">
             <div className="flex items-center gap-2 font-medium text-primary">
               <span>Mehr erfahren</span>
               <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
             </div>
           </div>
         </div>
       </a>
     </motion.div>
   );
 };