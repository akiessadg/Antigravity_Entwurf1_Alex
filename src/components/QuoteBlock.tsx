import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

interface QuoteBlockProps {
  quote: string;
  author?: string;
  role?: string;
  color?: 'ausbildung' | 'weiterbildung' | 'hochschule' | 'anerkennung';
}

const colorClasses = {
  ausbildung: {
    gradient: 'from-ausbildung/10 via-transparent to-ausbildung/5',
    quote: 'text-ausbildung',
    border: 'border-ausbildung',
  },
  weiterbildung: {
    gradient: 'from-weiterbildung/10 via-transparent to-weiterbildung/5',
    quote: 'text-weiterbildung',
    border: 'border-weiterbildung',
  },
  hochschule: {
    gradient: 'from-hochschule/10 via-transparent to-hochschule/5',
    quote: 'text-hochschule',
    border: 'border-hochschule',
  },
  anerkennung: {
    gradient: 'from-anerkennung/10 via-transparent to-anerkennung/5',
    quote: 'text-anerkennung',
    border: 'border-anerkennung',
  },
};

export const QuoteBlock = ({ 
  quote, 
  author, 
  role,
  color = 'ausbildung' 
}: QuoteBlockProps) => {
  const colors = colorClasses[color];
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className={`relative py-12 px-8 bg-gradient-to-r ${colors.gradient} border-l-4 ${colors.border}`}
    >
      {/* Large quote icon */}
      <Quote className={`absolute top-6 left-6 w-12 h-12 ${colors.quote} opacity-20`} />
      
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <blockquote className="text-xl md:text-2xl font-medium leading-relaxed mb-4 italic">
          „{quote}"
        </blockquote>
        
        {(author || role) && (
          <div className="mt-6">
            {author && <div className="font-bold">{author}</div>}
            {role && <div className={`text-sm ${colors.quote}`}>{role}</div>}
          </div>
        )}
      </div>
      
      {/* Decorative elements */}
      <Quote className={`absolute bottom-6 right-6 w-8 h-8 ${colors.quote} opacity-10 rotate-180`} />
    </motion.div>
  );
};
