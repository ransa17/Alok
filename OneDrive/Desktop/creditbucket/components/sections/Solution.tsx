
import React from 'react';
import { Landmark, Cpu, Users, UserCircle, ShieldCheck, Zap, Network, ArrowRight } from 'lucide-react';

const SolutionCard: React.FC<{ icon: React.ReactNode; title: string; text: string }> = ({ icon, title, text }) => (
  <div className="bg-white/95 backdrop-blur-md p-8 rounded-3xl flex flex-col items-center text-center gap-4 hover:shadow-2xl transition-all duration-500 border border-white/20">
    <div className="p-4 rounded-2xl border border-brand-primary text-brand-primary">
      {icon}
    </div>
    <h4 className="text-xl font-bold text-brand-dark">{title}</h4>
    <p className="text-brand-dark/70 text-sm leading-relaxed">{text}</p>
  </div>
);

const Highlight: React.FC<{ title: string; text: string }> = ({ title, text }) => (
  <div className="bg-brand-surface p-8 rounded-3xl border border-brand-primary/10 flex flex-col gap-3 group hover:bg-white transition-colors">
    <h5 className="text-xl font-bold text-brand-primary group-hover:text-brand-dark transition-colors">{title}</h5>
    <p className="text-brand-dark/70 text-sm">{text}</p>
  </div>
);

const Solution: React.FC = () => {
  return (
    <section id="phygital-model" className="relative py-24 px-6 md:px-12 bg-brand-dark text-white overflow-hidden">
      {/* Decorative SVG pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
           <path d="M0,50 Q25,0 50,50 T100,50" fill="none" stroke="currentColor" strokeWidth="0.5" />
           <path d="M0,30 Q25,80 50,30 T100,30" fill="none" stroke="currentColor" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="max-w-[1440px] mx-auto relative z-10">
        <div className="text-center flex flex-col items-center gap-6 mb-20">
          <div className="bg-brand-primary/20 text-brand-primary px-6 py-2 rounded-full font-bold text-sm border border-brand-primary/30 uppercase tracking-widest">
            Solution
          </div>
          <h2 className="text-3xl md:text-5xl font-bold max-w-4xl">
            Phygital Infrastructure for Inclusive Lending
          </h2>
          <p className="text-xl text-white/70 max-w-2xl">
            A phygital distribution model combining local trust with institutional-grade technology and compliance.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          <SolutionCard 
            icon={<Landmark className="w-8 h-8" />}
            title="Banks & NBFCs"
            text="Regulated lending partners provide capital and compliance framework"
          />
          <SolutionCard 
            icon={<Cpu className="w-8 h-8" />}
            title="Creditbucket Tech"
            text="Our platform handles sourcing, screening, and workflow orchestration"
          />
          <SolutionCard 
            icon={<Users className="w-8 h-8" />}
            title="Samriddh Sathi"
            text="1600+ Local facilitators who assist with onboarding, training, and trust-building."
          />
          <SolutionCard 
            icon={<UserCircle className="w-8 h-8" />}
            title="End Customer"
            text="Underserved borrowers receive formal credit with full transparency"
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <Highlight 
            title="Compliance-First"
            text="RBI-aligned processes with complete audit trails and transparent fund flows."
          />
          <Highlight 
            title="Zero Commission"
            text="End customers never pay extra fees - our model is bank-funded, not borrower-exploitative."
          />
          <Highlight 
            title="Scalable Network"
            text="400+ active trained field agents across 1,600+ pin codes, ready to expand with partner needs."
          />
        </div>

        <div className="flex justify-center mt-20">
          <button className="bg-brand-primary text-white px-10 py-5 rounded-2xl font-bold flex items-center gap-3 hover:bg-white hover:text-brand-dark transition-all duration-300 group shadow-2xl shadow-brand-primary/40">
            Learn More About Our Phygital Model
            <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Solution;
