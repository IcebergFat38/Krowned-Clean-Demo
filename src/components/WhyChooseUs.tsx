import React from 'react';
import { Check, Sparkles, ShieldCheck, Award } from 'lucide-react';
import whyChooseImg from '../assets/images/why_choose_us_img_1785015098311.jpg';
import { WHY_CHOOSE_US_BULLETS } from '../data/content';

interface WhyChooseUsProps {
  onOpenQuoteModal: () => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ onOpenQuoteModal }) => {
  return (
    <section id="why-us" className="py-24 bg-[#161616] relative border-y border-[#D4AF37]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Large Luxury Image with Gold Frame Accent */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden border border-[#D4AF37]/30 shadow-2xl shadow-black">
              <img
                src={whyChooseImg}
                alt="Why homeowners and businesses choose Krowned Clean"
                className="w-full h-[480px] sm:h-[560px] object-cover object-center transform hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              {/* Floating Royalty Seal Overlay */}
              <div className="absolute bottom-6 left-6 right-6 bg-[#1A1A1A]/90 backdrop-blur-md p-5 rounded-xl border border-[#D4AF37]/40 shadow-xl flex items-center gap-4">
                <div className="p-3 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/40 text-[#D4AF37]">
                  <Award className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg font-montserrat">Royal Standard Certified</h4>
                  <p className="text-xs text-[#EAEAEA]/80">100% Satisfaction Backed by 24-Hour Re-Clean Guarantee</p>
                </div>
              </div>
            </div>

            {/* Decorative Gold Backdrop Box */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-[#D4AF37]/20 rounded-2xl -z-10 hidden sm:block" />
          </div>

          {/* Right Column: Copy and Checklist */}
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#D4AF37]/40 bg-[#1A1A1A] text-[#D4AF37] text-xs font-semibold tracking-wider uppercase mb-4">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>The Krowned Advantage</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-montserrat tracking-tight mb-6 leading-tight">
              Why Homeowners & Businesses Choose <span className="text-[#D4AF37]">Krowned Clean</span>
            </h2>

            <p className="text-[#EAEAEA]/85 text-base sm:text-lg font-light leading-relaxed mb-8">
              We treat your sanctuary or workspace like royalty. Our dedicated specialists combine rigorous training, eco-friendly formulas, and white-glove meticulousness to deliver results that exceed expectations every single time.
            </p>

            {/* Bullets List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {WHY_CHOOSE_US_BULLETS.map((bullet, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-[#1A1A1A]/80 p-3.5 rounded-xl border border-white/5 hover:border-[#D4AF37]/40 transition-colors">
                  <div className="p-1 rounded-full bg-[#D4AF37]/15 text-[#D4AF37] shrink-0 mt-0.5">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>
                  <span className="text-sm text-white font-medium">{bullet}</span>
                </div>
              ))}
            </div>

            {/* Finish CTA */}
            <div className="pt-2">
              <button
                onClick={onOpenQuoteModal}
                className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#C5A028] text-[#111111] font-bold text-base px-8 py-4 shadow-xl shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/35 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 inline-flex items-center gap-3 cursor-pointer"
              >
                <Sparkles className="w-5 h-5 text-[#111111]" />
                <span>Schedule Your Cleaning</span>
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
