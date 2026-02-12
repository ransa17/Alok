
import React, { useState, useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import AnimatedBar from './components/sections/AnimatedBar';
import TrustStrip from './components/sections/TrustStrip';
import Problem from './components/sections/Problem';
import Solution from './components/sections/Solution';
import WhyPartner from './components/sections/WhyPartner';
import Partners from './components/sections/Partners';
import { ChevronUp } from 'lucide-react';

const App: React.FC = () => {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen font-commissioner relative overflow-x-hidden">
      {/* Background Orbs */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div 
          className="absolute -top-[20%] -left-[10%] w-[120%] h-[80%] rounded-full opacity-60"
          style={{ 
            background: 'linear-gradient(157deg, rgba(230, 243, 255, 1) 0%, rgba(185, 217, 246, 1) 100%)',
            boxShadow: '2px 24px 60px #00000040'
          }}
        />
      </div>

      <Navbar />
      
      <main>
        <Hero />
        <AnimatedBar />
        <TrustStrip />
        <Problem />
        <Solution />
        <WhyPartner />
        <Partners />
      </main>

      <Footer />

      {/* Scroll to Top */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 z-50 p-4 bg-white rounded-full shadow-2xl transition-all duration-300 flex items-center gap-2 group ${
          showScroll ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
      >
        <span className="text-brand-dark font-medium hidden md:block">Scroll to Top</span>
        <ChevronUp className="w-5 h-5 text-brand-primary group-hover:-translate-y-1 transition-transform" />
      </button>
    </div>
  );
};

export default App;
