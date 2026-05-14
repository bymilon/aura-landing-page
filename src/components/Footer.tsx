import React from 'react';

export function Footer() {
  return (
    <footer className="w-full bg-[#050505] pt-24 pb-12 px-6 md:px-12 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <span className="font-heading font-medium text-xl tracking-tight text-white mb-4 block">AURA</span>
            <p className="text-neutral-500 font-sans font-light max-w-sm">
              Cinematic digital materials. Crafted with obsession for modern product designers.
            </p>
          </div>
          <div className="flex flex-col gap-4">
             <h4 className="font-mono text-xs tracking-widest text-neutral-300 uppercase">Library</h4>
             <a href="#" className="font-sans text-neutral-500 hover:text-white transition-colors text-sm">Packs</a>
             <a href="#" className="font-sans text-neutral-500 hover:text-white transition-colors text-sm">Bundles</a>
             <a href="#" className="font-sans text-neutral-500 hover:text-white transition-colors text-sm">Free Previews</a>
          </div>
          <div className="flex flex-col gap-4">
             <h4 className="font-mono text-xs tracking-widest text-neutral-300 uppercase">Company</h4>
             <a href="#" className="font-sans text-neutral-500 hover:text-white transition-colors text-sm">About</a>
             <a href="#" className="font-sans text-neutral-500 hover:text-white transition-colors text-sm">License</a>
             <a href="#" className="font-sans text-neutral-500 hover:text-white transition-colors text-sm">Contact</a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-neutral-900 gap-4">
          <p className="text-neutral-600 font-mono text-xs uppercase tracking-wide">
            © {new Date().getFullYear()} Aura Collectives. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-neutral-600 hover:text-neutral-400 font-mono text-xs uppercase tracking-wide transition-colors">Twitter</a>
            <a href="#" className="text-neutral-600 hover:text-neutral-400 font-mono text-xs uppercase tracking-wide transition-colors">Instagram</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
