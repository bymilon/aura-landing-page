import React from 'react';
import { motion } from 'motion/react';
import { GRADIENTS } from '@/data/gradients';

export function GradientGallery() {
  return (
    <section id="gallery" className="relative z-10 w-full bg-[#050505] pt-24 pb-48 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col gap-32">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-end">
          <div className="md:col-span-8 lg:col-span-6">
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl tracking-tight leading-tight">
              Curated Packs
            </h2>
          </div>
          <div className="md:col-span-4 lg:col-span-4 lg:col-start-9 flex justify-end md:justify-start">
            <p className="font-sans text-neutral-400 leading-relaxed max-w-sm">
              Each collection is engineered for extreme resolution and precise tonal balance, bridging the gap between photography and generative art.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-24">
          {GRADIENTS.map((item, index) => (
            <GradientCard key={item.id} item={item} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
}

const GradientCard: React.FC<{ item: typeof GRADIENTS[0], index: number }> = ({ item, index }) => {
  const isEven = index % 2 === 0;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center ${
        !isEven ? 'lg:grid-flow-col-dense' : ''
      }`}
    >
      <div className={`lg:col-span-7 relative group ${!isEven ? 'lg:col-start-6' : ''}`}>
        <div className="aspect-[4/3] md:aspect-[16/9] lg:aspect-[4/3] w-full relative overflow-hidden bg-neutral-900 shadow-2xl">
          <motion.div 
            style={{ background: item.cssGradient }}
            className="w-full h-full transition-transform duration-[1.5s] ease-out group-hover:scale-105"
          />
          {/* Subtle overlay for matte finish */}
          <div className="absolute inset-0 bg-black/10 mix-blend-overlay transition-opacity duration-700 group-hover:opacity-0 pointer-events-none" />
        </div>
      </div>

      <div className={`lg:col-span-5 flex flex-col gap-8 ${!isEven ? 'lg:col-start-1 lg:col-end-5' : ''}`}>
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-neutral-500 uppercase tracking-widest">{item.author}</span>
            <span className="font-mono text-xs text-white bg-white/10 px-2 py-1 rounded-sm">{item.price}</span>
          </div>
          <h3 className="font-heading text-3xl md:text-4xl tracking-tight">{item.title}</h3>
          <p className="font-sans text-neutral-400 leading-relaxed font-light mt-2">
            {item.description}
          </p>
          
          <div className="flex flex-col mt-6 pt-2">
            <div className="py-3 border-t border-neutral-900 border-opacity-50 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4">
              <span className="font-mono text-[10px] text-neutral-600 uppercase tracking-widest w-24 shrink-0 mt-0.5">Profile</span>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {item.properties.map(p => (
                   <span key={p} className="font-sans text-sm text-neutral-300 font-light">{p}</span>
                ))}
              </div>
            </div>
            <div className="py-3 border-t border-neutral-900 border-opacity-50 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4">
              <span className="font-mono text-[10px] text-neutral-600 uppercase tracking-widest w-24 shrink-0 mt-0.5">Use Cases</span>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {item.useCases.map(u => (
                   <span key={u} className="font-sans text-sm text-neutral-300 font-light">{u}</span>
                ))}
              </div>
            </div>
             <div className="py-3 border-t border-neutral-900 border-opacity-50 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4">
              <span className="font-mono text-[10px] text-neutral-600 uppercase tracking-widest w-24 shrink-0 mt-0.5">Palette</span>
              <div className="flex flex-wrap gap-3">
                {item.colorStops.map(c => (
                  <div key={c} className="flex items-center gap-1.5 group/color">
                     <div className="w-3 h-3 rounded-full border border-neutral-800" style={{ backgroundColor: c }} />
                     <span className="font-mono text-[11px] text-neutral-500 uppercase tracking-wider group-hover/color:text-neutral-300 transition-colors">{c}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-6 border-t border-neutral-800">
          <button className="flex border-none items-center gap-3 text-sm font-medium tracking-wide uppercase group/btn transition-colors hover:text-neutral-300 cursor-pointer">
            <span className="relative overflow-hidden">
               <span className="inline-block transition-transform duration-300 group-hover/btn:-translate-y-full">Explore Pack</span>
               <span className="absolute top-0 left-0 inline-block translate-y-full transition-transform duration-300 group-hover/btn:translate-y-0">Explore Pack</span>
            </span>
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="transition-transform duration-300 group-hover/btn:translate-x-1">
              <path d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path>
            </svg>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
