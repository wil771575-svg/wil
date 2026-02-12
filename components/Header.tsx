
import React from 'react';
import { SearchIcon, UserIcon, ShoppingBagIcon } from './Icons';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-brand-background/80 backdrop-blur-md border-b border-brand-primary/10">
      <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-12">
          <a href="#" className="text-3xl font-black tracking-tighter text-brand-primary">
            OVERSIZE.
          </a>
          <ul className="hidden md:flex items-center gap-8 text-xs font-black uppercase tracking-[0.2em] text-white/70">
            <li><a href="#" className="text-brand-primary border-b-2 border-brand-primary pb-1">Home</a></li>
            <li><a href="#" className="hover:text-brand-primary transition-colors">Shop</a></li>
            <li><a href="#" className="hover:text-brand-primary transition-colors">About</a></li>
            <li><a href="#" className="hover:text-brand-primary transition-colors">Contact</a></li>
          </ul>
        </div>
        <div className="flex items-center gap-6 text-white/80">
          <button className="hover:text-brand-primary transition-colors"><SearchIcon className="w-5 h-5" /></button>
          <button className="hover:text-brand-primary transition-colors"><UserIcon className="w-5 h-5" /></button>
          <div className="relative">
            <button className="hover:text-brand-primary transition-colors"><ShoppingBagIcon className="w-5 h-5" /></button>
            <span className="absolute -top-1.5 -right-1.5 bg-brand-primary text-brand-background text-[10px] font-black h-4 w-4 rounded-full flex items-center justify-center">2</span>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
