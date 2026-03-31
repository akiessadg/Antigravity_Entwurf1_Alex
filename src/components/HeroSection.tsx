import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import heroVideo from '@/assets/hero-video.mp4';


export const HeroSection = () => {
  return (
    <section className="relative min-h-[60vh] md:min-h-[70vh] flex items-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover">
          
          <source src={heroVideo} type="video/mp4" />
        </video>
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Geometric Background Decorations - subtle left side only */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1]">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 0.08, x: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="absolute bottom-20 -left-10 w-40 h-40 bg-primary rotate-12" />
        
        <div className="absolute bottom-[40%] left-[5%] w-16 h-16 border-2 border-primary/8 -rotate-12" />
      </div>

      <div className="container relative z-10 pt-28 lg:pt-32 pb-16">
        <div className="max-w-3xl">
          {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}>
              
              {/* Trust Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 backdrop-blur-sm text-primary font-medium text-sm mb-6">
                <Award className="w-4 h-4" />
                <span>Staatlich anerkannte Bildungseinrichtung</span>
              </motion.div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-4 sm:mb-6 text-balance">
                <span className="text-foreground">Deine Karriere im</span>{' '}
                <span className="gradient-text">Gesundheitswesen</span>{' '}
                <span className="text-foreground">beginnt hier</span>
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8 max-w-2xl">
                Willkommen bei der Akademie der Gesundheit e.V. – einer der größten freigemeinnützigen und staatlich anerkannten Bildungseinrichtungen für Gesundheitsfachberufe in Deutschland.
              </p>
            </motion.div>
        </div>
      </div>
    </section>);};