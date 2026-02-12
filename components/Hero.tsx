
import React from 'react';
import { ArrowRightIcon } from './Icons';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden py-20 lg:py-0">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative z-10 space-y-8 animate-in fade-in slide-in-from-left duration-1000">
          <div className="inline-block px-4 py-1 bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-[10px] font-black tracking-[0.3em] uppercase rounded-full">
            Spring Collection 2024
          </div>
          <h1 className="text-6xl md:text-8xl xl:text-9xl font-black leading-[0.9] tracking-tighter uppercase">
            Redefining<br />
            <span className="text-brand-primary italic">Comfort.</span>
          </h1>
          <p className="text-lg md:text-xl text-white/50 max-w-md leading-relaxed uppercase tracking-tight font-light">
            The oversize revolution starts here. Heavyweight fabrics, premium silhouettes, unmatched style.
          </p>
          <div className="flex flex-wrap gap-5">
            <button className="bg-brand-primary hover:bg-brand-secondary text-brand-background font-black px-12 py-5 rounded-xl transition-all hover:scale-105 flex items-center gap-3 uppercase tracking-widest text-sm shadow-lg shadow-brand-primary/20">
              Shop Now <ArrowRightIcon />
            </button>
            <button className="border border-white/20 hover:border-brand-primary/50 hover:bg-brand-primary/5 text-white font-black px-12 py-5 rounded-xl transition-all uppercase tracking-widest text-sm backdrop-blur-sm">
              View Lookbook
            </button>
          </div>
        </div>

        <div className="relative group perspective-1000">
          <div className="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl transition-transform duration-700 group-hover:scale-[1.02] border border-white/5">
            <img 
              alt="Model wearing Premium Oversized Tee" 
              className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-1000"
              src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1200&auto=format&fit=crop"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-background/40 to-transparent" />
          </div>
          
          {/* Floating Decorative Elements */}
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-primary/20 rounded-full blur-3xl" />
          <div className="absolute -top-12 -right-8 text-7xl md:text-9xl font-black text-outline pointer-events-none select-none opacity-40 uppercase italic tracking-tighter">
            STREET
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
