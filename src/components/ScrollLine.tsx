import { useEffect, useState } from 'react';
import { motion, useScroll } from 'framer-motion';

const ScrollLine = () => {
  const { scrollYProgress } = useScroll();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed left-4 md:left-8 top-0 bottom-0 z-50 pointer-events-none hidden md:block">
      {/* Background line */}
      <div className="absolute left-1/2 -translate-x-1/2 top-20 bottom-20 w-0.5 bg-primary/10 rounded-full" />
      
      {/* Animated progress line */}
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 top-20 w-1 bg-gradient-to-b from-primary via-primary to-primary-light rounded-full origin-top"
        style={{
          scaleY: scrollYProgress,
          height: 'calc(100vh - 10rem)',
        }}
      />
      
      {/* Glowing dot indicator */}
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary shadow-lg"
        style={{
          top: '5rem',
          y: scrollYProgress.get() * (window.innerHeight - 200),
          boxShadow: '0 0 20px hsl(var(--primary) / 0.5)',
        }}
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
};

export default ScrollLine;
