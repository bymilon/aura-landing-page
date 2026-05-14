import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { GRADIENTS } from '@/data/gradients';

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const y3 = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section 
      ref={containerRef}
      className="relative h-[120vh] w-full flex flex-col justify-center overflow-hidden"
    >
      {/* Background Gradients */ }
      <motion.div 
        className="absolute inset-0 z-0 opacity-80 mix-blend-screen"
        style={{ opacity }}
      >
        <motion.div 
          style={{ y: y1, background: GRADIENTS[0].cssGradient }}
          className="absolute top-[-10%] left-[-10%] w-[70vw] h-[70vw] rounded-full blur-[120px] will-change-transform"
        />
        <motion.div 
          style={{ y: y2, background: GRADIENTS[1].cssGradient }}
          className="absolute bottom-[-20%] right-[-10%] w-[80vw] h-[80vw] rounded-full blur-[140px] will-change-transform"
        />
        <motion.div 
          style={{ y: y3, background: GRADIENTS[2].cssGradient }}
          className="absolute top-[20%] left-[20%] w-[50vw] h-[50vw] rounded-full blur-[100px] mix-blend-overlay will-change-transform"
        />
      </motion.div>

      {/* Contrast Overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#050505]/80 via-transparent to-[#050505]/80 pointer-events-none" />
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 px-6 md:px-12 w-full max-w-7xl mx-auto flex flex-col items-start mt-[-10vh]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="flex flex-col gap-6 drop-shadow-2xl"
        >
          <p className="font-mono text-sm tracking-widest text-neutral-300 uppercase drop-shadow-md">
            Curated Digital Materials
          </p>
          <h1 className="font-heading text-6xl md:text-8xl lg:text-9xl tracking-tighter leading-[0.85] text-white [text-shadow:0_4px_24px_rgba(0,0,0,0.5)]">
            Cinematic <br />
            <span className="text-neutral-300">Luminance.</span>
          </h1>
          <p className="max-w-md mt-4 text-neutral-400 font-sans text-lg md:text-xl leading-relaxed font-light">
            An exploration of spatial depth and chromatic tension. Collectible gradient packs for uncompromising designers.
          </p>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-12 left-6 md:left-12 flex flex-col items-start gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <span className="font-mono text-xs text-neutral-500 uppercase tracking-widest">Scroll to explore</span>
        <div className="w-[1px] h-12 bg-neutral-800 relative overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 w-full h-full bg-white"
            initial={{ y: "-100%" }}
            animate={{ y: "100%" }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
