
import React from 'react';

const Partners: React.FC = () => {
  return (
    <section id="partners" className="py-24 px-6 md:px-12 bg-brand-surface/50">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-24">
        {/* Lending Partners */}
        <div className="text-center flex flex-col items-center gap-12">
          <div className="max-w-3xl flex flex-col gap-6">
             <h2 className="text-3xl md:text-4xl font-bold text-brand-dark">Our Lending Partners</h2>
             <p className="text-xl text-brand-dark/70">
                Collaborating with regulated banks and NBFCs to expand responsible credit access across India.
             </p>
          </div>
          
          <div className="w-full grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 items-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
             {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="flex items-center justify-center p-8 bg-white rounded-2xl shadow-sm border border-brand-primary/5 h-32">
                   <div className="w-full h-full bg-brand-primary/10 rounded flex items-center justify-center text-brand-dark/30 font-bold">LOGO {i}</div>
                </div>
             ))}
          </div>
          <p className="text-sm text-brand-dark/40 font-medium italic">Partner logos are indicative and subject to ongoing partnerships.</p>
        </div>

        {/* Facilitators */}
        <div className="text-center flex flex-col items-center gap-12 pt-24 border-t border-brand-primary/10">
          <div className="max-w-3xl flex flex-col gap-6">
             <h2 className="text-3xl md:text-4xl font-bold text-brand-dark">Facilitated & Supported By</h2>
             <p className="text-xl text-brand-dark/70">
                Backed by leading academic institutions, incubators, and government-supported innovation programs.
             </p>
          </div>

          <div className="w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {[
              "INCUBATOR_1", "GOVT_DEPT", "IIT_INCUBATOR", "IIM_STARTUP", "MEITY", "STARTUP_INDIA"
            ].map((name) => (
              <div key={name} className="bg-white p-6 rounded-3xl shadow-lg shadow-brand-dark/5 flex items-center justify-center h-40 group hover:-translate-y-2 transition-all duration-300">
                <div className="text-brand-dark/20 font-black text-center text-xs tracking-tighter group-hover:text-brand-primary transition-colors">
                   {name}<br/>LOGO
                </div>
              </div>
            ))}
          </div>
          <p className="text-lg text-brand-dark/80 font-medium">Providing incubation, mentorship, ecosystem access, and institutional guidance.</p>
        </div>
      </div>
    </section>
  );
};

export default Partners;
