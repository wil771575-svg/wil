
import React from 'react';
import { Product } from '../types';
import { ShoppingBagIcon } from './Icons';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const getBadgeColor = () => {
    switch (product.badgeType) {
      case 'hot': return 'bg-red-600 text-white';
      case 'new': return 'bg-brand-primary text-brand-background';
      default: return 'bg-brand-background/80 text-brand-primary';
    }
  };

  return (
    <div className="group cursor-pointer">
      <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-brand-surface mb-5 border border-white/5 shadow-xl transition-all group-hover:border-brand-primary/20">
        <img 
          alt={product.name} 
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-110" 
          src={product.image} 
        />
        
        {product.tag && (
          <div className={`absolute top-5 ${product.badgeType === 'hot' ? 'right-5' : 'left-5'} ${getBadgeColor()} backdrop-blur-sm text-[9px] font-black px-3 py-1.5 rounded-full tracking-widest uppercase`}>
            {product.tag}
          </div>
        )}

        <div className="absolute inset-0 bg-brand-background/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-6">
          <button className="w-full bg-brand-primary text-brand-background font-black py-4 rounded-xl transform translate-y-8 group-hover:translate-y-0 transition-all duration-500 flex items-center justify-center gap-3 uppercase tracking-widest text-xs shadow-2xl">
            <ShoppingBagIcon className="w-4 h-4" /> Add To Bag
          </button>
        </div>
      </div>
      
      <div className="space-y-1">
        <h4 className="font-black uppercase tracking-wide text-sm">{product.name}</h4>
        <p className="text-white/40 text-xs font-bold tracking-widest uppercase">{product.color}</p>
        <p className="text-brand-primary font-black text-lg pt-1">${product.price.toFixed(2)}</p>
      </div>
    </div>
  );
};

export default ProductCard;
