
import React from 'react';
import { ArrowRightIcon } from './Icons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white/50 pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="space-y-8">
            <a href="#" className="text-4xl font-black tracking-tighter text-brand-primary block">
              OVERSIZE.
            </a>
            <p className="text-sm font-medium leading-relaxed max-w-xs uppercase tracking-tight">
              Redefining modern streetwear with silhouettes designed for maximum comfort and style. The oversize experts since 2020.
            </p>
            <div className="flex gap-4">
              {[1, 2, 3].map(i => (
                <a key={i} href="#" className="h-12 w-12 bg-white/5 border border-white/10 flex items-center justify-center rounded-2xl hover:bg-brand-primary hover:text-brand-background transition-all duration-300">
                  <span className="material-icons text-xl font-bold">#</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h5 className="text-white font-black uppercase text-xs tracking-[0.4em] mb-10 italic">Navigation</h5>
            <ul className="space-y-5 text-[11px] font-black uppercase tracking-[0.2em]">
              <li><a className="hover:text-brand-primary transition-colors" href="#">Search</a></li>
              <li><a className="hover:text-brand-primary transition-colors" href="#">Shop All</a></li>
              <li><a className="hover:text-brand-primary transition-colors" href="#">Size Guide</a></li>
              <li><a className="hover:text-brand-primary transition-colors" href="#">Sustainability</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-black uppercase text-xs tracking-[0.4em] mb-10 italic">Support</h5>
            <ul className="space-y-5 text-[11px] font-black uppercase tracking-[0.2em]">
              <li><a className="hover:text-brand-primary transition-colors" href="#">Shipping & Returns</a></li>
              <li><a className="hover:text-brand-primary transition-colors" href="#">Track Your Order</a></li>
              <li><a className="hover:text-brand-primary transition-colors" href="#">Help Center</a></li>
              <li><a className="hover:text-brand-primary transition-colors" href="#">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-black uppercase text-xs tracking-[0.4em] mb-10 italic">Newsletter</h5>
            <p className="text-xs mb-8 font-medium leading-relaxed uppercase">Be the first to know about new collection drops and exclusive events.</p>
            <div className="relative group">
              <input 
                className="w-full bg-transparent border-b border-white/20 py-4 pr-12 text-xs font-black uppercase tracking-widest placeholder:text-white/10 focus:outline-none focus:border-brand-primary transition-colors" 
                placeholder="Your Email" 
                type="text" 
              />
              <button className="absolute right-0 top-1/2 -translate-y-1/2 text-brand-primary hover:scale-110 transition-transform">
                <ArrowRightIcon className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">
            © 2024 Oversize Store. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-10 text-[9px] font-black uppercase tracking-[0.3em] text-white/30">
            <a className="hover:text-white transition-colors" href="#">Privacy Policy</a>
            <a className="hover:text-white transition-colors" href="#">Terms of Service</a>
            <a className="hover:text-white transition-colors" href="#">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
