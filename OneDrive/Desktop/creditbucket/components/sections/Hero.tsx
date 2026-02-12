
import React from 'react';
import { ArrowRight, FileText, Star } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-40 md:pt-48 pb-20 px-6 md:px-12 overflow-hidden">
      <div className="max-w-[1440px] mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col items-start gap-8 z-10">
          <div className="glass-badge px-4 py-2 rounded-full inline-flex items-center gap-2">
            <div className="w-2.5 h-2.5 bg-brand-light rounded-full animate-pulse" />
            <span className="text-white text-sm md:text-base font-medium">RBI-Aligned Lending Service Provider (LSP)</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-d-h1 font-semibold text-brand-dark leading-tight">
            Bridging India’s Underserved to Formal Credit at Scale
          </h1>

          <p className="text-lg md:text-d-h3 text-brand-dark/80 max-w-2xl leading-relaxed">
            A phygital lending infrastructure enabling banks and NBFCs to reach credit-invisible India with trust, compliance, and efficiency.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button className="cta-button cta-primary shadow-xl shadow-brand-primary/30 group">
              Partner With Us
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="cta-button cta-outline group">
              View Corporate Profile
              <FileText className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>

          <div className="flex items-center gap-3 mt-4 px-4 py-3 bg-white/40 rounded-2xl backdrop-blur-sm border border-white/50">
            <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
            <p className="text-brand-dark/70 text-sm font-medium">
              Trusted by on-ground networks across <span className="text-brand-primary font-bold">1,600+</span> pincodes in India
            </p>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute inset-0 bg-brand-primary/20 blur-3xl rounded-full scale-75 group-hover:scale-100 transition-transform duration-700" />
          <div className="relative bg-white p-8 rounded-[40px] shadow-2xl border border-white/20 transform hover:-rotate-1 transition-transform duration-500">
            <div className="flex flex-col gap-6 text-center">
              <div className="w-full h-1 bg-gradient-to-r from-transparent via-brand-primary to-transparent" />
              <h2 className="text-4xl md:text-5xl font-bold text-brand-dark uppercase tracking-tight">National Award Winner</h2>
              <div className="aspect-[4/5] bg-brand-surface rounded-2xl flex flex-col items-center justify-center p-8 border-2 border-dashed border-brand-primary/20">
                <div className="w-24 h-24 mb-4 bg-brand-primary/10 rounded-full flex items-center justify-center">
                   <Star className="w-12 h-12 text-brand-primary" />
                </div>
                <p className="text-xl font-medium text-brand-dark mb-2">Startup India</p>
                <p className="text-brand-primary font-bold text-3xl">WINNER 5.0</p>
                <div className="mt-8 text-sm text-brand-dark/50 italic">
                  Recognised for building compliant, inclusive lending infrastructure
                </div>
              </div>
              <div className="flex items-center justify-between mt-4">
                <span className="w-12 h-0.5 bg-brand-primary/20" />
                <button className="bg-brand-primary text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-brand-dark transition-colors">
                   Verify Certificate
                </button>
                <span className="w-12 h-0.5 bg-brand-primary/20" />
              </div>
            </div>
          </div>
          
          {/* Floating Recognition elements */}
          <div className="absolute -top-10 -right-5 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce shadow-brand-primary/10">
             <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <Star className="w-5 h-5 text-green-600" />
             </div>
             <div className="text-xs font-bold text-brand-dark">Community Catalyst</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
