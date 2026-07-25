import React from 'react';
import { ShieldCheck, Leaf, Sparkles, Calendar, CheckCircle2 } from 'lucide-react';
import { TRUST_FEATURES } from '../data/content';

export const TrustSection: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-8 h-8 text-[#D4AF37]" />;
      case 'Leaf':
        return <Leaf className="w-8 h-8 text-[#D4AF37]" />;
      case 'Sparkles':
        return <Sparkles className="w-8 h-8 text-[#D4AF37]" />;
      case 'Calendar':
        return <Calendar className="w-8 h-8 text-[#D4AF37]" />;
      default:
        return <CheckCircle2 className="w-8 h-8 text-[#D4AF37]" />;
    }
  };

  return (
    <section className="py-16 bg-[#161616] relative border-y border-[#D4AF37]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_FEATURES.map((feature) => (
            <div
              key={feature.id}
              className="group relative rounded-2xl bg-[#1A1A1A] p-7 border border-[#D4AF37]/20 shadow-xl transition-all duration-300 hover:border-[#D4AF37] hover:shadow-2xl hover:shadow-[#D4AF37]/10 hover:-translate-y-1.5 flex flex-col justify-between"
            >
              {/* Subtle Gold Accent Corner */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#D4AF37]/10 via-transparent to-transparent rounded-tr-2xl pointer-events-none" />

              <div>
                <div className="inline-flex p-3 rounded-xl bg-[#222222] border border-[#D4AF37]/30 mb-5 group-hover:bg-[#D4AF37]/10 group-hover:scale-110 transition-all duration-300">
                  {getIcon(feature.icon)}
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[#D4AF37] font-bold text-lg">✓</span>
                  <h3 className="text-xl font-bold text-white font-montserrat">
                    {feature.title}
                  </h3>
                </div>

                <p className="text-sm text-[#EAEAEA]/75 font-normal leading-relaxed">
                  {feature.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-1.5 text-xs text-[#D4AF37] font-semibold opacity-80 group-hover:opacity-100 transition-opacity">
                <span>Royal Standard Certified</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
