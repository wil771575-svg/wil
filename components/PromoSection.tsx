
import React from 'react';

const PromoSection: React.FC = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="bg-brand-primary rounded-[3rem] overflow-hidden relative p-12 md:p-20 flex flex-col lg:flex-row items-center gap-16 shadow-2xl">
          <div className="lg:w-3/5 z-10 space-y-8 text-center lg:text-left">
            <h2 className="text-6xl md:text-8xl font-black text-brand-background uppercase leading-[0.85] tracking-tighter">
              Join The<br />
              <span className="italic underline decoration-brand-background/20 underline-offset-8">Inner Circle</span>
            </h2>
            <p className="text-brand-background/70 font-bold text-lg max-w-lg mx-auto lg:mx-0 leading-relaxed uppercase tracking-tight">
              Sign up for exclusive access to drops, 15% off your first order, and early bird member sales.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto lg:mx-0 pt-4" onSubmit={(e) => e.preventDefault()}>
              <input 
                className="flex-grow bg-brand-background text-white border-none rounded-2xl px-8 py-5 placeholder:text-white/20 focus:ring-4 focus:ring-brand-background/20 text-sm font-bold uppercase tracking-widest outline-none shadow-xl" 
                placeholder="Enter your email" 
                type="email" 
              />
              <button className="bg-brand-background text-brand-primary hover:bg-black font-black px-12 py-5 rounded-2xl uppercase tracking-widest text-sm transition-all hover:scale-105 active:scale-95 shadow-xl">
                Sign Up
              </button>
            </form>
          </div>

          <div className="lg:w-2/5 relative">
            <div className="relative z-10 -rotate-6 transition-transform hover:rotate-0 duration-700">
              <div className="absolute inset-0 bg-brand-background/10 rounded-3xl -translate-x-4 translate-y-4 -z-10" />
              <img 
                alt="Member Benefits" 
                className="w-full max-w-[400px] h-auto rounded-3xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 border-4 border-white/20"
                src="https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=800&auto=format&fit=crop"
              />
            </div>
            
            {/* Decoration */}
            <div className="absolute -top-10 -right-10 w-48 h-48 border-[25px] border-brand-background/10 rounded-full" />
            <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-white/10 rounded-full blur-xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoSection;
