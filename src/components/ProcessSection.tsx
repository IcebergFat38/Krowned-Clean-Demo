import React from 'react';
import { FileText, CalendarCheck, Sparkles, Smile } from 'lucide-react';
import { PROCESS_STEPS } from '../data/content';

interface ProcessProps {
  onOpenQuoteModal: () => void;
}

export const ProcessSection: React.FC<ProcessProps> = ({ onOpenQuoteModal }) => {
  const getStepIcon = (name: string) => {
    switch (name) {
      case 'FileText': return <FileText className="w-7 h-7 text-[#D4AF37]" />;
      case 'CalendarCheck': return <CalendarCheck className="w-7 h-7 text-[#D4AF37]" />;
      case 'Sparkle': return <Sparkles className="w-7 h-7 text-[#D4AF37]" />;
      case 'Smile': return <Smile className="w-7 h-7 text-[#D4AF37]" />;
      default: return <Sparkles className="w-7 h-7 text-[#D4AF37]" />;
    }
  };

  return (
    <section id="process" className="py-24 bg-[#111111] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#D4AF37]/40 bg-[#1A1A1A] text-[#D4AF37] text-xs font-semibold tracking-wider uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Effortless Experience</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-montserrat tracking-tight mb-4">
            Our Simple 4-Step <span className="text-[#D4AF37]">Royal Process</span>
          </h2>
          <p className="text-[#EAEAEA]/80 text-base sm:text-lg font-light leading-relaxed">
            From initial quote to immaculate space, enjoying a spotless home or business has never been easier.
          </p>
        </div>

        {/* 4 Connected Steps Grid */}
        <div className="relative">
          
          {/* Desktop Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent -translate-y-8 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {PROCESS_STEPS.map((step, idx) => (
              <div
                key={idx}
                className="group relative rounded-2xl bg-[#1A1A1A] p-7 border border-[#D4AF37]/25 shadow-xl transition-all duration-300 hover:border-[#D4AF37] hover:shadow-2xl hover:-translate-y-2 flex flex-col justify-between"
              >
                <div>
                  {/* Step Number Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl font-extrabold text-[#D4AF37] font-montserrat">
                      {step.number}
                    </span>
                    <div className="p-3 rounded-xl bg-[#222222] border border-[#D4AF37]/30 group-hover:bg-[#D4AF37]/15 group-hover:scale-110 transition-all duration-300">
                      {getStepIcon(step.iconName)}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white font-montserrat mb-3 group-hover:text-[#D4AF37] transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-sm text-[#EAEAEA]/80 font-normal leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 text-xs text-[#D4AF37] font-semibold flex items-center justify-between">
                  <span>Step {idx + 1} of 4</span>
                  <span>→</span>
                </div>
              </div>
            ))}
          </div>

          {/* Quick CTA */}
          <div className="mt-12 text-center">
            <button
              onClick={onOpenQuoteModal}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#C5A028] text-[#111111] font-bold text-base shadow-xl shadow-[#D4AF37]/20 hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              Start Step ① : Get Your Free Quote
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
