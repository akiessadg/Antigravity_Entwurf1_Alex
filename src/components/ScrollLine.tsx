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
        className="absolute left-1/2 -translate-x-1/2 top-20 w-1 rounded-full origin-top"
        style={{
          scaleY: scrollYProgress,
          height: 'calc(100vh - 10rem)',
          background: 'linear-gradient(180deg, hsl(185 100% 45%), hsl(80 100% 40%), hsl(28 100% 55%), hsl(335 85% 45%))',
        }}
      />
      
    </div>
  );
};

export default ScrollLine;
