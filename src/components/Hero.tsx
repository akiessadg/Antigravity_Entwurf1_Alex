import { motion } from 'framer-motion';
import { ArrowRight, Play, Award, Users, Building2, ShieldCheck, BadgeCheck, FileCheck, Stamp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import DecoShapes from '@/components/DecoShapes';

const stats = [
  { icon: Users, value: '20.000+', label: 'Absolventen' },
  { icon: Building2, value: '5', label: 'Standorte' },
  { icon: Award, value: '80+', label: 'Bildungsangebote' },
];

const certifications = [
  { label: 'DKG-zertifiziert', icon: ShieldCheck },
  { label: 'Staatlich anerkannt', icon: BadgeCheck },
  { label: 'AZAV zugelassen', icon: FileCheck },
  { label: 'ICW anerkannt', icon: Stamp },
];

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-[hsl(var(--primary))]/10 via-background to-background" style={{ clipPath: 'inset(0)' }}>
      {/* Content */}
      <div className="container relative z-10 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start lg:pt-8">
          {/* Left Column - Text */}
          <div className="lg:pt-16">
            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6"
            >
              Deine Karriere im
              <span className="block">Gesundheitswesen beginnt <span className="text-primary">hier.</span></span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground max-w-xl mb-8 leading-relaxed"
            >
              Die Akademie der Gesundheit e.V. bietet exzellente Ausbildungen, 
              Weiterbildungen und Studiengänge für eine erfüllende Zukunft in der Gesundheitsbranche.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <Button variant="hero" size="xl" className="group">
                Jetzt bewerben
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="heroOutline" size="xl" className="group">
                <Play className="w-5 h-5" />
                Video ansehen
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-8"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-3"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-2xl font-display font-bold text-foreground">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Column - Video with floating certification badges */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Certification badges row above video */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap gap-2 mb-4"
            >
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.6 + index * 0.08 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-background/95 backdrop-blur-md border border-border shadow-md cursor-default"
                >
                  <div className="w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <cert.icon className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <span className="text-xs font-semibold text-foreground whitespace-nowrap">{cert.label}</span>
                </motion.div>
              ))}
            </motion.div>

            <div className="rounded-2xl overflow-hidden shadow-2xl border border-border">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="w-full aspect-video object-cover"
              >
                <source src="/videos/hero-video.mp4" type="video/mp4" />
              </video>
            </div>

            {/* Decorative glow behind video */}
            <div className="absolute -inset-4 -z-10 rounded-3xl bg-primary/10 blur-2xl" />
          </motion.div>
        </div>
      </div>

      {/* Decorative geometric shapes */}
      <DecoShapes shapes={[
        { type: 'filled', color: '185, 100%, 45%', width: 180, height: 140, rotate: -12, top: '8%', right: '-3%', opacity: 0.06 },
        { type: 'outline', color: '335, 85%, 45%', width: 220, height: 180, rotate: 15, bottom: '5%', left: '-4%', opacity: 0.15 },
        { type: 'filled', color: '80, 100%, 40%', width: 100, height: 80, rotate: -8, bottom: '12%', right: '8%', opacity: 0.05 },
      ]} />
    </section>
  );
};

export default Hero;
