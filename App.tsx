import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import ProductShowcase from './components/ProductShowcase';
import ChatWidget from './components/ChatWidget';
import Footer from './components/Footer';

const App: React.FC = () => {
  // Smooth scroll behavior for anchor links
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#020617] text-white font-sans selection:bg-brand-gold selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <ProductShowcase />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
};

export default App;