import React from 'react';
import { motion } from 'motion/react';

export function Philosophy() {
  return (
    <section id="philosophy" className="w-full bg-[#050505] py-32 md:py-48 px-6 md:px-12 border-t border-neutral-900 border-b">
      <div className="max-w-4xl mx-auto flex flex-col gap-12 md:gap-24">
        
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-20%" }}
           transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight text-white mb-8">
            We believe gradients should be treated with the same architectural rigor as typography or grid systems. 
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
          <motion.div 
            className="flex flex-col gap-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            <h3 className="font-mono text-sm tracking-widest text-neutral-500 uppercase">Restraint</h3>
            <p className="font-sans text-neutral-400 leading-relaxed font-light">
              Avoid the noise. We prioritize smooth luminance transitions and grain structures that feel organic. It's not about being loud; it's about establishing mood through absolute precision.
            </p>
          </motion.div>
          <motion.div 
            className="flex flex-col gap-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <h3 className="font-mono text-sm tracking-widest text-neutral-500 uppercase">Performance</h3>
            <p className="font-sans text-neutral-400 leading-relaxed font-light">
              Digital materials should not compromise framerates. Our assets are engineered to be lightweight, hardware-accelerated, and universally responsive across any viewport.
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
