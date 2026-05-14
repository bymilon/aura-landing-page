import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { GRADIENTS } from '@/data/gradients';

export function InteractiveExploration() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1.2]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.3, 1, 1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.5], [100, 0]);
  
  return (
    <section ref={containerRef} className="relative h-[200vh] w-full bg-[#050505]">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ scale, opacity }}
        >
          <div 
            style={{ background: GRADIENTS[1].cssGradient }} 
            className="w-full h-full opacity-60 mix-blend-screen"
          />
        </motion.div>
        
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex justify-center">
          <motion.div style={{ y: textY }} className="text-center max-w-3xl">
            <h2 className="font-heading text-4xl md:text-6xl lg:text-7xl tracking-tighter mix-blend-difference">
              Tactile by nature.<br />Digital by design.
            </h2>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
