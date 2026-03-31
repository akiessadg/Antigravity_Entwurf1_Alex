import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs: BreadcrumbItem[];
  color: 'ausbildung' | 'weiterbildung' | 'hochschule' | 'anerkennung' | 'primary';
  backgroundImage?: string;
  showImage?: boolean; // If true, show large background image with overlay
}

const colorClasses: Record<string, { gradient: string; overlay: string }> = {
  ausbildung: { 
    gradient: 'from-ausbildung to-[hsl(195_100%_35%)]',
    overlay: 'bg-ausbildung/80'
  },
  weiterbildung: { 
    gradient: 'from-weiterbildung to-[hsl(85_100%_30%)]',
    overlay: 'bg-weiterbildung/80'
  },
  hochschule: { 
    gradient: 'from-hochschule to-[hsl(28_100%_45%)]',
    overlay: 'bg-hochschule/80'
  },
  anerkennung: { 
    gradient: 'from-anerkennung to-[hsl(340_85%_35%)]',
    overlay: 'bg-anerkennung/80'
  },
  primary: { 
    gradient: 'from-primary to-[hsl(207_80%_25%)]',
    overlay: 'bg-primary/80'
  },
};

export const PageHeader = ({ title, subtitle, breadcrumbs, color, backgroundImage, showImage = false }: PageHeaderProps) => {
  const colorConfig = colorClasses[color];
  
  // If showImage is true and backgroundImage exists, use image with overlay
  const useImageBackground = showImage && backgroundImage;
  
  return (
    <section 
      className={`relative pt-56 pb-16 overflow-hidden ${!useImageBackground ? `bg-gradient-to-br ${colorConfig.gradient}` : ''}`}
    >
      {/* Background image with overlay */}
      {useImageBackground && (
        <>
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${backgroundImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </>
      )}
      
      {/* Subtle background image for non-showImage mode */}
      {!useImageBackground && backgroundImage && (
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url(${backgroundImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      )}
      
      {/* Geometric decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 right-[10%] w-32 h-32 border-2 border-white/10 rotate-12" />
        <div className="absolute bottom-10 left-[5%] w-24 h-24 border-2 border-white/10 -rotate-6" />
        <div className="absolute top-1/2 right-[20%] w-16 h-16 bg-white/5" />
      </div>
      
      <div className="container relative z-10">
        {/* Breadcrumbs */}
        <nav className="mb-6">
          <ol className="flex items-center gap-2 text-sm text-muted-foreground">
            {breadcrumbs.map((item, index) => (
              <li key={index} className="flex items-center gap-2">
                {item.href ? (
                  <a href={item.href} className="hover:text-foreground transition-colors">
                    {item.label}
                  </a>
                ) : (
                  <span className="text-foreground font-medium">{item.label}</span>
                )}
                {index < breadcrumbs.length - 1 && (
                  <ChevronRight className="w-4 h-4 text-muted-foreground/50" />
                )}
              </li>
            ))}
          </ol>
        </nav>
        
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4"
        >
          {title}
        </motion.h1>
        
        {/* Subtitle */}
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-muted-foreground max-w-3xl"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
};