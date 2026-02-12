
import React from 'react';
import { Users, MapPin, Smile, IndianRupee } from 'lucide-react';

interface MetricProps {
  icon: React.ReactNode;
  value: string;
  label: string;
  isLast?: boolean;
}

const Metric: React.FC<MetricProps> = ({ icon, value, label, isLast }) => (
  <div className={`flex flex-col items-center gap-6 px-12 ${!isLast ? 'lg:border-r-2 border-brand-primary/20' : ''} group`}>
    <div className="w-20 h-20 rounded-2xl bg-brand-primary/10 flex items-center justify-center text-brand-primary group-hover:scale-110 transition-transform duration-500">
      {icon}
    </div>
    <div className="text-center">
      <div className="text-4xl md:text-5xl font-bold text-brand-dark mb-2 tracking-tight">
        {value}
      </div>
      <p className="text-brand-dark/60 font-medium uppercase tracking-widest text-xs md:text-sm">
        {label}
      </p>
    </div>
  </div>
);

const TrustStrip: React.FC = () => {
  return (
    <section id="impact" className="bg-white py-20 px-6 md:px-12">
      <div className="max-w-[1440px] mx-auto">
        <div className="text-center mb-16">
          <p className="text-brand-primary font-semibold uppercase tracking-[0.2em] text-sm mb-4">Operating at scale</p>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark">Across 1,600+ Pin codes in India</h2>
        </div>
        
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-0 bg-brand-surface/30 rounded-[40px] p-12 border border-brand-primary/5">
          <Metric 
            icon={<Users className="w-10 h-10" />}
            value="400+"
            label="Samriddh Sathis"
          />
          <Metric 
            icon={<MapPin className="w-10 h-10" />}
            value="1,600+"
            label="Pin codes Covered"
          />
          <Metric 
            icon={<Smile className="w-10 h-10" />}
            value="9,000+"
            label="People Impacted"
          />
          <Metric 
            icon={<IndianRupee className="w-10 h-10" />}
            value="₹10M+"
            label="Impact Created"
            isLast
          />
        </div>
      </div>
    </section>
  );
};

export default TrustStrip;
