
import React from 'react';
import { PRODUCTS } from '../constants';
import ProductCard from './ProductCard';
import { ArrowRightIcon } from './Icons';

const ProductSection: React.FC = () => {
  return (
    <section className="py-24 bg-brand-surface/20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div className="space-y-4">
            <h2 className="text-5xl font-black uppercase tracking-tighter italic">Season Essentials</h2>
            <div className="h-1.5 w-24 bg-brand-primary rounded-full shadow-lg shadow-brand-primary/20"></div>
          </div>
          <a href="#" className="group text-xs font-black uppercase tracking-[0.3em] text-white/60 hover:text-brand-primary transition-colors flex items-center gap-3 bg-white/5 px-6 py-3 rounded-full border border-white/5">
            View All Products <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-16">
          {PRODUCTS.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
