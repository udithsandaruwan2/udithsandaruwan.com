import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

// A wide photo that moves slightly slower than the page.
const DriftImage = ({ src, alt }) => {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], still ? ['0%', '0%'] : ['-5%', '5%']);

  return (
    <div className="wide-shot" ref={ref} data-reveal="image">
      <motion.img src={src} alt={alt} style={{ y, scale: still ? 1 : 1.12 }} />
    </div>
  );
};

export default DriftImage;
