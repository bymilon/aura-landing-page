import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export function Navigation() {
  const { scrollY } = useScroll();
  
  // Fade out border when at top, fade in when scrolled
  const borderOpacity = useTransform(scrollY, [0, 50], [0, 1]);
  const bgOpacity = useTransform(scrollY, [0, 50], [0, 0.7]);

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-4 backdrop-blur-md"
      style={{
        backgroundColor: `rgba(5, 5, 5, ${bgOpacity})`,
        borderBottom: `1px solid rgba(38, 38, 38, ${borderOpacity})`
      }}
    >
      <div className="flex items-center gap-2">
        <span className="font-heading font-medium text-lg tracking-tight">AURA</span>
      </div>
      
      <nav className="hidden md:flex items-center gap-8">
        <a href="#gallery" className="text-sm text-neutral-400 hover:text-white transition-colors duration-300">Curated Packs</a>
        <a href="#philosophy" className="text-sm text-neutral-400 hover:text-white transition-colors duration-300">Philosophy</a>
      </nav>

      <div className="flex items-center gap-4">
        <button className="text-sm font-mono text-neutral-400 hover:text-white transition-colors duration-300 cursor-pointer">CART [0]</button>
      </div>
    </motion.header>
  );
}
