import { motion } from 'framer-motion';

const shapes = [
  // Top-left cluster
  { color: 'bg-ausbildung/15', w: 'w-64', h: 'h-80', top: '-5%', left: '-8%', rotate: -12, delay: 0 },
  { color: 'bg-weiterbildung/12', w: 'w-48', h: 'h-56', top: '8%', left: '3%', rotate: 8, delay: 0.1 },
  // Top-right
  { color: 'bg-hochschule/10', w: 'w-56', h: 'h-72', top: '-3%', right: '-4%', rotate: 15, delay: 0.2 },
  { color: 'bg-primary/8', w: 'w-40', h: 'h-48', top: '5%', right: '8%', rotate: -6, delay: 0.15 },
  // Bottom-left
  { color: 'bg-hochschule/15', w: 'w-72', h: 'h-64', bottom: '5%', left: '-6%', rotate: -18, delay: 0.3 },
  { color: 'bg-anerkennung/12', w: 'w-52', h: 'h-60', bottom: '10%', left: '5%', rotate: 10, delay: 0.25 },
  // Bottom-right
  { color: 'bg-ausbildung/10', w: 'w-60', h: 'h-52', bottom: '-2%', right: '-5%', rotate: 22, delay: 0.35 },
  { color: 'bg-weiterbildung/8', w: 'w-44', h: 'h-56', bottom: '15%', right: '3%', rotate: -8, delay: 0.4 },
  // Outlined shapes (like in the reference)
  { color: 'border-2 border-anerkennung/20', w: 'w-52', h: 'h-64', top: '20%', left: '-3%', rotate: -5, delay: 0.2, outlined: true },
  { color: 'border-2 border-primary/15', w: 'w-48', h: 'h-44', top: '30%', right: '-2%', rotate: 12, delay: 0.3, outlined: true },
  { color: 'border-2 border-hochschule/15', w: 'w-40', h: 'h-52', bottom: '25%', left: '10%', rotate: 18, delay: 0.35, outlined: true },
];

const GeometricBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {shapes.map((shape, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: shape.delay, ease: 'easeOut' }}
          className={`absolute rounded-2xl ${shape.w} ${shape.h} ${shape.color} ${shape.outlined ? '' : ''}`}
          style={{
            top: shape.top,
            left: shape.left,
            right: shape.right,
            bottom: shape.bottom,
            transform: `rotate(${shape.rotate}deg)`,
          }}
        />
      ))}
    </div>
  );
};

export default GeometricBackground;
