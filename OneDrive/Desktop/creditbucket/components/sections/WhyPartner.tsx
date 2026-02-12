
import React from 'react';
import { TrendingDown, ShieldCheck, Building2, Map, CheckCircle2 } from 'lucide-react';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  stat: string;
  statLabel: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, stat, statLabel }) => (
  <div className="bg-white p-10 rounded-[40px] shadow-2xl shadow-brand-dark/5 flex flex-col gap-10 relative overflow-hidden group">
    <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-primary/5 rounded-full group-hover:scale-150 transition-transform duration-700" />
    
    <div className="flex flex-col gap-6 relative z-10">
      <div className="p-4 bg-brand-surface rounded-2xl w-fit text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors duration-300">
        {icon}
      </div>
      <h3 className="text-2xl font-bold text-brand-dark">{title}</h3>
      <p className="text-brand-dark/70 leading-relaxed">{description}</p>
    </div>

    <div className="pt-8 border-t border-brand-surface flex items-end justify-between relative z-10">
      <div>
        <p className="text-3xl font-bold text-brand-primary">{stat}</p>
        <p className="text-xs font-semibold text-brand-dark/50 uppercase tracking-wider">{statLabel}</p>
      </div>
      <CheckCircle2 className="w-6 h-6 text-green-500" />
    </div>
  </div>
);

const WhyPartner: React.FC = () => {
  return (
    <section id="trust-&-governance" className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-[1440px] mx-auto">
        <div className="text-center max-w-3xl mx-auto flex flex-col gap-6 mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-brand-dark">Why Partner with Creditbucket</h2>
          <p className="text-xl text-brand-dark/70 leading-relaxed">
            Our phygital infrastructure delivers measurable outcomes for lending partners while ensuring ethical, compliant service to borrowers.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <FeatureCard 
            icon={<TrendingDown className="w-8 h-8" />}
            title="Lower Cost of Acquisition"
            description="Reach semi-urban and rural borrowers without investing in physical branch expansion or fragmented sourcing networks."
            stat="40 - 60%"
            statLabel="Cost Reduction"
          />
          <FeatureCard 
            icon={<ShieldCheck className="w-8 h-8" />}
            title="Improved Asset Quality"
            description="Pre-screened, assisted onboarding improves data quality, documentation accuracy, and early-stage borrower behaviour."
            stat="2x"
            statLabel="Better Retention"
          />
          <FeatureCard 
            icon={<Building2 className="w-8 h-8" />}
            title="Compliance-First Model"
            description="RBI-aligned LSP framework with complete transparency, zero cash handling, and full audit trails."
            stat="100%"
            statLabel="Compliant"
          />
          <FeatureCard 
            icon={<Map className="w-8 h-8" />}
            title="Deep Rural Penetration"
            description="Access to 1,600+ pin codes across tier-3, 4, and rural India where traditional banking cannot reach."
            stat="1,600+"
            statLabel="Pin codes"
          />
        </div>
      </div>
    </section>
  );
};

export default WhyPartner;
