
import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Twitter, Globe } from 'lucide-react';

const FooterLink: React.FC<{ label: string }> = ({ label }) => (
  <button className="text-white/60 hover:text-white text-sm transition-colors block text-left">
    {label}
  </button>
);

const Footer: React.FC = () => {
  return (
    <footer id="about-us" className="bg-brand-dark text-white pt-24 pb-12 px-6 md:px-12 mt-20 md:mx-6 rounded-t-[40px] md:rounded-[40px]">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Info */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <h3 className="text-2xl font-bold">Creditbucket</h3>
              <p className="text-brand-primary font-semibold text-xs uppercase tracking-widest">Technology Private Limited</p>
            </div>
            <p className="text-white/60 leading-relaxed text-sm">
              Bridging India's underserved populations to formal banking through compliant, assisted-tech infrastructure.
            </p>
            <div className="flex items-center gap-4">
              {[Linkedin, Twitter, Globe].map((Icon, i) => (
                <button key={i} className="p-2 bg-white/5 rounded-lg hover:bg-brand-primary transition-colors">
                  <Icon className="w-5 h-5" />
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-8">
            <h4 className="text-lg font-bold">Contact Us</h4>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4 text-white/60 group">
                <div className="p-2 bg-white/5 rounded-lg group-hover:text-brand-primary">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="text-sm">Sector 5, Noida, UP - 201301</span>
              </div>
              <div className="flex items-center gap-4 text-white/60 group">
                <div className="p-2 bg-white/5 rounded-lg group-hover:text-brand-primary">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="text-sm">partners@creditbucket.in</span>
              </div>
              <div className="flex items-center gap-4 text-white/60 group">
                <div className="p-2 bg-white/5 rounded-lg group-hover:text-brand-primary">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="text-sm">+91 98765 43210</span>
              </div>
            </div>
            <div className="pt-6 border-t border-white/10">
              <p className="text-brand-primary font-bold text-xs uppercase mb-4">Legal Identifiers</p>
              <p className="text-xs text-white/40 mb-1">CIN: U72900UP2022PTC168341</p>
              <p className="text-xs text-white/40">LEI: 3358004BDYJ73J4DJE20</p>
            </div>
          </div>

          {/* Legal */}
          <div className="flex flex-col gap-8">
            <h4 className="text-lg font-bold">Legal & Trust</h4>
            <div className="flex flex-col gap-4">
              <FooterLink label="Privacy Policy" />
              <FooterLink label="Terms & Conditions" />
              <FooterLink label="Careers" />
              <FooterLink label="FAQs" />
              <FooterLink label="RBI-aligned LSP" />
              <FooterLink label="Bank-to-customer Fund Flow" />
            </div>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-8">
            <h4 className="text-lg font-bold">Stay Updated</h4>
            <p className="text-sm text-white/60 leading-relaxed">Join our mission to democratize formal credit access across Bharat.</p>
            <div className="flex flex-col gap-4">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-primary transition-colors"
              />
              <button className="bg-brand-primary py-3 rounded-xl text-sm font-bold hover:bg-brand-secondary transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-white/40 text-xs">© 2026 Creditbucket Technologies Private Limited. All rights reserved.</p>
          <div className="flex items-center gap-8">
             <span className="text-[10px] text-white/20 uppercase font-black tracking-[0.5em]">Compliance First</span>
             <span className="text-[10px] text-white/20 uppercase font-black tracking-[0.5em]">RBI Aligned</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
