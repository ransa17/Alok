
import React from 'react';
import { AlertCircle, Users2, IndianRupee, TrendingDown, ShieldAlert } from 'lucide-react';

const Card: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="bg-white p-8 rounded-3xl shadow-xl shadow-brand-dark/5 hover:-translate-y-2 transition-transform duration-300 flex flex-col items-start gap-4">
    <div className="p-4 bg-brand-surface rounded-2xl text-brand-primary">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-brand-dark leading-tight">{title}</h3>
    <p className="text-brand-dark/70 text-sm leading-relaxed">{description}</p>
  </div>
);

const Problem: React.FC = () => {
  return (
    <section id="solutions" className="py-24 px-6 md:px-12 bg-brand-surface">
      <div className="max-w-[1440px] mx-auto grid lg:grid-cols-2 gap-20 items-center">
        <div className="flex flex-col items-start gap-8">
          <div className="inline-flex items-center gap-2 bg-[#F78A8A]/20 text-brand-dark px-4 py-1.5 rounded-full border border-[#F78A8A]/30">
            <AlertCircle className="w-4 h-4 text-red-500" />
            <span className="font-semibold text-sm">Challenge</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-d-h1 font-bold text-brand-dark leading-tight">
            Why Reaching Credit-Invisible India Remains a Challenge
          </h2>
          
          <p className="text-lg text-brand-dark/80 leading-relaxed">
            India faces a significant rural credit gap. Traditional banking infrastructure cannot reach the underserved profitably, while digital-only models fail to build trust and complete KYC in Bharat's complex socio-economic landscape.
          </p>
          
          <div className="bg-white p-8 md:p-10 rounded-[40px] border border-brand-dark/10 shadow-lg relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 text-brand-primary/10">
                <ShieldAlert className="w-24 h-24 rotate-12" />
            </div>
            <p className="text-xl text-brand-dark font-medium italic relative z-10 leading-relaxed">
              "Over 40% of India's adult population remains outside the formal credit system, not due to lack of creditworthiness, but lack of access and documentation."
            </p>
            <p className="mt-6 text-brand-dark/60 font-semibold">— RBI Financial Inclusion Report</p>
          </div>
        </div>
        
        <div className="grid sm:grid-cols-2 gap-6">
          <Card 
            icon={<Users2 className="w-6 h-6" />}
            title="Thin-File & No-File Borrowers"
            description="Millions of creditworthy Indians lack formal credit history, making traditional underwriting impossible."
          />
          <Card 
            icon={<IndianRupee className="w-6 h-6" />}
            title="High Cost of Rural Sourcing"
            description="Physical branch expansion and on-ground sourcing significantly increase acquisition costs in semi-urban and rural regions."
          />
          <Card 
            icon={<TrendingDown className="w-6 h-6" />}
            title="Low Conversion Without Support"
            description="Purely digital journeys often fail to convert first-time borrowers who require guidance and trust-building."
          />
          <Card 
            icon={<ShieldAlert className="w-6 h-6" />}
            title="Operational & Mis-selling Risk"
            description="Fragmented networks and lack of local oversight increase compliance and reputational risks for lenders."
          />
        </div>
      </div>
    </section>
  );
};

export default Problem;
