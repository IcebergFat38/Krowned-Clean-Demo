import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import heroImg from '../assets/images/hero_luxury_home_1785015081857.jpg';

interface FinalCtaProps {
  onOpenQuoteModal: () => void;
}

export const FinalCtaBanner: React.FC<FinalCtaProps> = ({ onOpenQuoteModal }) => {
  return (
    <section className="relative py-28 bg-[#111111] overflow-hidden">
      {/* Background with Dark Luxury Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImg}
          alt="Luxury sparkling interior"
          className="w-full h-full object-cover object-center opacity-25"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111111] via-[#111111]/90 to-[#111111]" />
        <div className="absolute inset-0 bg-radial from-[#D4AF37]/10 via-transparent to-transparent pointer-events-none" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Crown Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D4AF37]/40 bg-[#1A1A1A]/90 backdrop-blur-md text-[#D4AF37] text-xs font-bold tracking-widest uppercase mb-6 shadow-xl">
          <Sparkles className="w-4 h-4 text-[#D4AF37]" />
          <span>Greater Grand Rapids Premier Cleaners</span>
        </div>

        {/* Headline */}
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white font-montserrat tracking-tight mb-6 leading-tight">
          Let Krowned Clean Make Your Home <br />
          <span className="bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#C5A028] bg-clip-text text-transparent">
            Shine Like Royalty
          </span>
        </h2>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-[#EAEAEA]/85 font-light leading-relaxed max-w-2xl mx-auto mb-10">
          Book today and experience premium residential & commercial cleaning services you can trust.
        </p>

        {/* CTA Button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenQuoteModal}
            className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#C5A028] text-[#111111] font-extrabold text-lg px-10 py-5 shadow-2xl shadow-[#D4AF37]/30 hover:shadow-[#D4AF37]/50 hover:scale-105 active:scale-95 transition-all duration-300 inline-flex items-center gap-3 cursor-pointer"
          >
            <Sparkles className="w-5 h-5 text-[#111111]" />
            <span>Schedule Your Cleaning</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
          </button>
        </div>

        {/* Guarantees */}
        <div className="mt-8 flex items-center justify-center gap-6 text-xs text-white/60">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
            100% Insured & Bonded
          </span>
          <span>•</span>
          <span>No Long-Term Contracts</span>
          <span>•</span>
          <span>100% Satisfaction Guarantee</span>
        </div>

      </div>
    </section>
  );
};
