
import React from 'react';

const AnimatedBar: React.FC = () => {
  const text = "NATIONAL STARTUP AWARD 5.0 WINNER • COMMUNITY DEVELOPMENT CATALYST • RECOGNISED BY GOVERNMENT OF INDIA • FEATURED BY LEADING NATIONAL & REGIONAL MEDIA • BUILDING PHYGITAL LENDING INFRASTRUCTURE FOR UNDERSERVED INDIA • ";
  
  return (
    <div className="w-full bg-brand-surface py-12 md:py-16 overflow-hidden shadow-[inset_0px_8px_15px_#00000020] border-y border-brand-primary/5">
      <div className="flex whitespace-nowrap animate-marquee">
        <p className="text-2xl md:text-3xl font-medium text-gradient uppercase px-4 inline-block">
          {text.repeat(4)}
        </p>
      </div>
    </div>
  );
};

export default AnimatedBar;
