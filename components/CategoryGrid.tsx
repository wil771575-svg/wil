
import React from 'react';
import { CATEGORIES } from '../constants';

const CategoryGrid: React.FC = () => {
  return (
    <section className="py-24 container mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {CATEGORIES.map((cat, idx) => (
          <div key={idx} className="group relative h-[450px] rounded-2xl overflow-hidden cursor-pointer border border-white/5">
            <img 
              alt={cat.title} 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-75 group-hover:brightness-90"
              src={cat.image} 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-background via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
            <div className="absolute bottom-10 left-10 space-y-2">
              <h3 className="text-4xl font-black uppercase italic tracking-tighter transition-transform duration-500 group-hover:-translate-y-2">
                {cat.title}
              </h3>
              <p className="text-brand-primary font-black tracking-[0.4em] text-[10px] uppercase">
                {cat.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategoryGrid;
