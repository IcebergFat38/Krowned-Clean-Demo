import React, { useState } from 'react';
import { ChevronDown, Sparkles, HelpCircle } from 'lucide-react';
import { FAQS } from '../data/content';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq1');

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-[#111111] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#D4AF37]/40 bg-[#1A1A1A] text-[#D4AF37] text-xs font-semibold tracking-wider uppercase mb-4">
            <HelpCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-montserrat tracking-tight mb-4">
            Frequently Asked <span className="text-[#D4AF37]">Questions</span>
          </h2>
          <p className="text-[#EAEAEA]/80 text-base sm:text-lg font-light leading-relaxed">
            Everything you need to know about booking, supplies, insurance, and our royal cleaning standards.
          </p>
        </div>

        {/* Accordion Container */}
        <div className="space-y-4">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-[#1A1A1A] border-[#D4AF37] shadow-xl shadow-[#D4AF37]/5'
                    : 'bg-[#161616] border-white/10 hover:border-[#D4AF37]/30'
                }`}
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left p-6 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <span className="text-lg font-bold text-white font-montserrat flex items-center gap-3">
                    <span className="text-[#D4AF37] text-xl">Q.</span>
                    <span>{faq.question}</span>
                  </span>
                  <div className={`p-2 rounded-xl bg-[#222222] border border-white/5 text-[#D4AF37] transition-transform duration-300 ${isOpen ? 'rotate-180 bg-[#D4AF37]/15' : ''}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 text-[#EAEAEA]/80 text-sm sm:text-base leading-relaxed border-t border-white/5 animate-in fade-in duration-200">
                    <p className="pl-7">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Need More Assistance Box */}
        <div className="mt-12 text-center p-6 rounded-2xl bg-[#1A1A1A] border border-[#D4AF37]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="text-white font-bold font-montserrat text-lg">Have a specific question not answered here?</h4>
            <p className="text-xs text-[#EAEAEA]/70">Our royal support team is standing by to help you immediately.</p>
          </div>
          <a
            href="#contact"
            className="px-6 py-3 rounded-xl bg-[#D4AF37] text-[#111111] font-bold text-sm hover:scale-105 transition-all shadow-md shrink-0"
          >
            Ask Us Anything
          </a>
        </div>

      </div>
    </section>
  );
};
