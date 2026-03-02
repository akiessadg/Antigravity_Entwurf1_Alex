import { motion } from 'framer-motion';

interface Shape {
  type: 'filled' | 'outline';
  color: string; // HSL value like "185, 100%, 45%"
  width: number;
  height: number;
  rotate: number;
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  opacity?: number;
}

interface DecoShapesProps {
  shapes: Shape[];
}

const DecoShapes = ({ shapes }: DecoShapesProps) => {
  return (
    <>
      {shapes.map((shape, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: shape.opacity ?? (shape.type === 'outline' ? 0.3 : 0.08), scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: i * 0.15 }}
          className="absolute pointer-events-none"
          style={{
            top: shape.top,
            bottom: shape.bottom,
            left: shape.left,
            right: shape.right,
            width: shape.width,
            height: shape.height,
            transform: `rotate(${shape.rotate}deg)`,
            ...(shape.type === 'filled'
              ? { backgroundColor: `hsl(${shape.color})` }
              : { border: `1.5px solid hsl(${shape.color})` }),
          }}
        />
      ))}
    </>
  );
};

export default DecoShapes;
