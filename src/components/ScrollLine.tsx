import { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

const ScrollLine = () => {
  const { scrollYProgress } = useScroll();
  const [isVisible, setIsVisible] = useState(false);
  const [lineHeight, setLineHeight] = useState('calc(100vh - 10rem)');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const updateHeight = () => {
      const footer = document.querySelector('footer');
      if (footer) {
        const footerTop = footer.getBoundingClientRect().top + window.scrollY;
        const viewportTop = 80; // top-20 offset
        const totalHeight = footerTop - viewportTop - 40; // 40px gap above footer
        const ratio = totalHeight / document.documentElement.scrollHeight;
        setLineHeight(`${ratio * 100}vh`);
      }
    };
    
    updateHeight();
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, []);

  // Scale scrollYProgress so it reaches 1.0 when at footer
  const adjustedProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  if (!isVisible) return null;

  return (
    <div ref={containerRef} className="fixed left-4 md:left-8 top-0 bottom-0 z-30 pointer-events-none hidden md:block">
      {/* Background line */}
      <div className="absolute left-1/2 -translate-x-1/2 top-20 bottom-20 w-px bg-primary/10 rounded-full" />
      
      {/* Animated progress line with 4-color gradient */}
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 top-20 w-[3px] rounded-full origin-top"
        style={{
          scaleY: adjustedProgress,
          height: lineHeight,
          background: `linear-gradient(
            to bottom,
            hsl(200, 85%, 25%) 0%,
            hsl(185, 100%, 45%) 30%,
            hsl(80, 100%, 40%) 55%,
            hsl(28, 100%, 55%) 75%,
            hsl(335, 85%, 45%) 100%
          )`,
        }}
      />
      
    </div>
  );
};

export default ScrollLine;
