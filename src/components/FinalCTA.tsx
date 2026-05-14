import React from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/Button';
import { GRADIENTS } from '@/data/gradients';

export function FinalCTA() {
  return (
    <section className="relative w-full py-48 px-6 md:px-12 overflow-hidden flex items-center justify-center bg-[#050505]">
      {/* Background flare */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none opacity-30 mix-blend-screen">
         <div 
            style={{ background: GRADIENTS[2].cssGradient }} 
            className="w-[100vw] h-[100vw] rounded-full blur-[150px]"
          />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl flex-1">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="font-heading text-5xl md:text-7xl lg:text-8xl tracking-tighter text-white mb-6">
            Elevate your canvas.
          </h2>
          <p className="font-sans text-neutral-400 text-lg md:text-xl font-light mb-12 max-w-lg mx-auto">
            Access the complete Aura library. Precision gradients built for visionary designers.
          </p>
          <div className="flex items-center justify-center gap-4">
             <Button variant="primary" size="lg" className="rounded-full px-8">
               Get Access
             </Button>
             <Button variant="outline" size="lg" className="rounded-full px-8 text-white border-neutral-700">
               View License
             </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
