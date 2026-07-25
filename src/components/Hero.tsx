import React from 'react';
import { Phone, ArrowRight, Star, ShieldCheck, Sparkles, MapPin } from 'lucide-react';
import heroImg from '../assets/images/hero_luxury_home_1785015081857.jpg';
import { COMPANY_INFO } from '../data/content';

interface HeroProps {
  onOpenQuoteModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuoteModal }) => {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-20 overflow-hidden bg-[#111111]">
      {/* Background Image with Luxury Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImg}
          alt="Spotless luxury home cleaned by Krowned Clean"
          className="w-full h-full object-cover object-center scale-105 transition-transform duration-10000"
          referrerPolicy="no-referrer"
        />
        {/* Layered Gradient Overlays for Maximum Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#111111] via-[#111111]/85 to-[#111111]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-black/60" />
        <div className="absolute inset-0 bg-[#111111]/30 backdrop-blur-[1px]" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left w-full">
        <div className="max-w-3xl">
          
          {/* Service Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#D4AF37]/40 bg-[#1A1A1A]/80 backdrop-blur-md text-[#D4AF37] text-xs font-semibold tracking-wider uppercase mb-6 shadow-lg shadow-black/40">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Residential, Commercial & AirB&B Specialists</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white font-montserrat tracking-tight leading-[1.1] mb-6">
            Cleaning Fit for <br />
            <span className="bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#C5A028] bg-clip-text text-transparent drop-shadow-sm">
              Royalty.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-[#EAEAEA]/90 font-light leading-relaxed mb-10 max-w-2xl">
            {COMPANY_INFO.subheadline}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-12">
            <button
              onClick={onOpenQuoteModal}
              className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#C5A028] text-[#111111] font-bold text-base px-8 py-4 shadow-xl shadow-[#D4AF37]/25 hover:shadow-[#D4AF37]/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer"
            >
              <Sparkles className="w-5 h-5 text-[#111111]" />
              <span>Get a Free Quote</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Trust Ratings & Badges */}
          <div className="pt-8 border-t border-white/10 flex flex-wrap items-center gap-y-4 gap-x-8 text-sm text-[#EAEAEA]/80">
            <div className="flex items-center gap-2">
              <div className="flex text-[#D4AF37]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#D4AF37]" />
                ))}
              </div>
              <span className="font-semibold text-white">5.0 Star Rated</span>
              <span className="text-white/40">|</span>
              <span className="text-xs text-white/70">150+ Happy Clients</span>
            </div>

            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
              <span className="font-medium">100% Fully Insured & Bonded</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
