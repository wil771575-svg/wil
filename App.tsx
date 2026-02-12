
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import CategoryGrid from './components/CategoryGrid';
import ProductSection from './components/ProductSection';
import PromoSection from './components/PromoSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-background text-brand-text font-sans">
      <Header />
      <main>
        <Hero />
        <Marquee />
        <CategoryGrid />
        <ProductSection />
        <PromoSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
