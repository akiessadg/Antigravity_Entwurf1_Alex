import { motion } from 'framer-motion';

interface Shape {
  type: 'filled' | 'outline';
  color: string; // HSL string like "185, 100%, 45%"
  width: number;
  height: number;
  rotate: number;
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  opacity?: number;
}

interface GeometricShapesProps {
  shapes: Shape[];
  className?: string;
}

const GeometricShapes = ({ shapes, className = '' }: GeometricShapesProps) => {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {shapes.map((shape, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: shape.opacity ?? 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: i * 0.1 }}
          className="absolute"
          style={{
            width: shape.width,
            height: shape.height,
            top: shape.top,
            bottom: shape.bottom,
            left: shape.left,
            right: shape.right,
            transform: `rotate(${shape.rotate}deg)`,
            ...(shape.type === 'filled'
              ? { backgroundColor: `hsl(${shape.color})` }
              : { border: `1.5px solid hsl(${shape.color})` }),
          }}
        />
      ))}
    </div>
  );
};

// Predefined shape sets for different sections
export const heroShapes: Shape[] = [
  { type: 'filled', color: '185, 100%, 45%', width: 180, height: 140, rotate: -12, top: '8%', right: '-40px', opacity: 0.12 },
  { type: 'outline', color: '335, 85%, 45%', width: 200, height: 160, rotate: 8, top: '15%', right: '60px', opacity: 0.15 },
  { type: 'filled', color: '80, 100%, 40%', width: 120, height: 100, rotate: -20, bottom: '12%', left: '-30px', opacity: 0.1 },
];

export const bildungsbereicheShapes: Shape[] = [
  { type: 'filled', color: '185, 100%, 45%', width: 160, height: 120, rotate: 15, top: '5%', left: '-50px', opacity: 0.08 },
  { type: 'outline', color: '335, 85%, 45%', width: 220, height: 180, rotate: -8, top: '20%', right: '-80px', opacity: 0.1 },
  { type: 'filled', color: '28, 100%, 55%', width: 140, height: 110, rotate: 22, bottom: '8%', right: '-40px', opacity: 0.07 },
  { type: 'outline', color: '80, 100%, 40%', width: 180, height: 150, rotate: -15, bottom: '15%', left: '-60px', opacity: 0.08 },
];

export const whyUsShapes: Shape[] = [
  { type: 'filled', color: '185, 100%, 45%', width: 260, height: 200, rotate: -12, top: '-50px', right: '-90px', opacity: 0.09 },
  { type: 'outline', color: '335, 85%, 45%', width: 300, height: 240, rotate: 10, top: '15%', left: '-100px', opacity: 0.07 },
  { type: 'filled', color: '80, 100%, 40%', width: 200, height: 160, rotate: 25, bottom: '-30px', left: '10%', opacity: 0.07 },
  { type: 'filled', color: '28, 100%, 55%', width: 180, height: 140, rotate: -18, bottom: '10%', right: '-50px', opacity: 0.07 },
  { type: 'filled', color: '195, 80%, 75%', width: 240, height: 190, rotate: 8, top: '35%', right: '5%', opacity: 0.06 },
  { type: 'outline', color: '80, 100%, 40%', width: 220, height: 170, rotate: -22, bottom: '20%', left: '-70px', opacity: 0.06 },
  { type: 'filled', color: '25, 90%, 80%', width: 160, height: 130, rotate: 15, top: '5%', left: '30%', opacity: 0.08 },
];

export const testimonialsShapes: Shape[] = [
  { type: 'filled', color: '28, 100%, 55%', width: 170, height: 130, rotate: -10, top: '5%', right: '-60px', opacity: 0.08 },
  { type: 'outline', color: '80, 100%, 40%', width: 200, height: 160, rotate: 18, bottom: '5%', left: '-70px', opacity: 0.1 },
  { type: 'filled', color: '185, 100%, 45%', width: 90, height: 70, rotate: -25, bottom: '20%', right: '-20px', opacity: 0.07 },
];

export const faqShapes: Shape[] = [
  { type: 'outline', color: '28, 100%, 55%', width: 180, height: 140, rotate: 12, top: '10%', left: '-60px', opacity: 0.08 },
  { type: 'filled', color: '335, 85%, 45%', width: 120, height: 95, rotate: -20, bottom: '8%', right: '-40px', opacity: 0.06 },
];

export const contactShapes: Shape[] = [
  // Large cyan filled - top left
  { type: 'filled', color: '185, 100%, 45%', width: 280, height: 220, rotate: -15, top: '-60px', left: '-100px', opacity: 0.1 },
  // Light cyan tint - top right
  { type: 'filled', color: '195, 80%, 75%', width: 320, height: 260, rotate: 8, top: '-40px', right: '-120px', opacity: 0.08 },
  // Green filled - mid left
  { type: 'filled', color: '80, 100%, 40%', width: 240, height: 190, rotate: -20, top: '25%', left: '-80px', opacity: 0.08 },
  // Magenta outline - large, crossing
  { type: 'outline', color: '335, 85%, 45%', width: 350, height: 280, rotate: 12, top: '10%', left: '15%', opacity: 0.07 },
  // Orange filled - bottom center-left
  { type: 'filled', color: '28, 100%, 55%', width: 260, height: 200, rotate: -10, bottom: '-30px', left: '20%', opacity: 0.07 },
  // Magenta filled - bottom right
  { type: 'filled', color: '335, 85%, 45%', width: 220, height: 180, rotate: 15, bottom: '-20px', right: '-60px', opacity: 0.08 },
  // Peach tint - bottom left
  { type: 'filled', color: '25, 90%, 80%', width: 200, height: 160, rotate: -25, bottom: '5%', left: '-70px', opacity: 0.1 },
  // Cyan outline - mid right
  { type: 'outline', color: '185, 100%, 45%', width: 280, height: 220, rotate: -8, top: '40%', right: '-90px', opacity: 0.08 },
  // Green small accent
  { type: 'filled', color: '80, 100%, 40%', width: 120, height: 95, rotate: 30, bottom: '20%', right: '10%', opacity: 0.06 },
];

export default GeometricShapes;
