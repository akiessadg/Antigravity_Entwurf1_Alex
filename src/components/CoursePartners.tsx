import { motion } from 'framer-motion';
import { Handshake, ArrowRight } from 'lucide-react';

interface Partner {
  name: string;
  logo?: string;
  type: 'praxis' | 'kooperation';
}

interface CoursePartnersProps {
  partners: Partner[];
  title?: string;
  color?: 'ausbildung' | 'weiterbildung' | 'hochschule' | 'anerkennung';
}

const iconColorClasses = {
  ausbildung: 'text-ausbildung',
  weiterbildung: 'text-weiterbildung',
  hochschule: 'text-hochschule',
  anerkennung: 'text-anerkennung',
};

export const CoursePartners = ({ 
  partners, 
  title = 'Unsere Praxiseinrichtungen',
  color = 'ausbildung'
}: CoursePartnersProps) => {
  if (partners.length === 0) return null;

  const duplicated = [...partners, ...partners];
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="space-y-6"
    >
      <div className="relative flex items-center justify-between">
        <h2 className="text-2xl font-bold">
          {title}
        </h2>
        <a href="/praxiseinrichtungen" className="group flex items-center gap-2 font-medium text-primary hover:underline transition-colors shrink-0">
          <span>Alle ansehen</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
        </a>
      </div>
      
      <div className="relative overflow-hidden">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div className="flex overflow-hidden py-4 group/slider">
          <motion.div
            className="flex items-center gap-12 shrink-0"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: 25,
                ease: 'linear'
              }
            }}
            style={{ willChange: 'transform' }}
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              el.style.animationPlayState = 'paused';
              (el as any).getAnimations?.().forEach((a: Animation) => a.pause());
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.animationPlayState = 'running';
              (el as any).getAnimations?.().forEach((a: Animation) => a.play());
            }}
          >
            {duplicated.map((partner, index) => (
              <div
                key={`${partner.name}-${index}`}
                className="flex items-center justify-center shrink-0"
                style={{ width: '140px', height: '56px' }}
              >
                {partner.logo ? (
                  <img 
                    src={partner.logo} 
                    alt={partner.name} 
                    className="max-h-[48px] max-w-[130px] w-auto object-contain hover:scale-110 transition-transform duration-300"
                    style={{ mixBlendMode: 'multiply' }}
                  />
                ) : (
                  <span className="text-xs text-muted-foreground text-center font-medium">{partner.name}</span>
                )}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};
