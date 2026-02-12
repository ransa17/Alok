
import React from 'react';
import { ArrowRight } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] bg-brand-light/80 backdrop-blur-lg rounded-b-3xl px-6 md:px-12 py-2 border-b border-brand-primary/10">
      <div className="max-w-[1440px] mx-auto">
        {/* Primary Navbar */}
        <div className="flex items-center justify-between py-2">
          <div className="flex items-center gap-2">
            <div className="w-12 h-12 bg-brand-primary rounded-xl flex items-center justify-center font-bold text-white text-2xl">C</div>
            <div className="hidden md:block">
              <span className="font-bold text-xl text-brand-dark">CREDITBUCKET</span>
              <p className="text-[10px] uppercase tracking-wider text-brand-primary leading-tight">National Award Winner</p>
            </div>
          </div>

          <div className="flex items-center gap-8">
            <div className="hidden lg:flex items-center gap-6">
              <button className="text-brand-dark font-medium hover:text-brand-primary transition-colors flex flex-col items-start group">
                Retailer
                <span className="h-0.5 w-0 bg-brand-primary group-hover:w-full transition-all duration-300"></span>
              </button>
              <button className="text-brand-dark font-medium hover:text-brand-primary transition-colors flex flex-col items-start group">
                Corporate
                <span className="h-0.5 w-full bg-brand-primary"></span>
              </button>
            </div>
            <button className="bg-brand-primary text-white px-8 py-3 rounded-xl font-medium hover:bg-brand-primary/90 transition-all flex items-center gap-2 group shadow-lg shadow-brand-primary/20">
              Join Now
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Secondary Navbar */}
        <div className="hidden md:flex items-center justify-center gap-8 py-3 border-t border-brand-primary/5">
          {['Home', 'Solutions', 'Partners', 'Phygital Model', 'Trust & Governance', 'Impact', 'About Us', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} 
              className="text-brand-dark/70 text-sm font-medium hover:text-brand-primary transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
