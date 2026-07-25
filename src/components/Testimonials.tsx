import React from 'react';
import { Star, Quote, Sparkles } from 'lucide-react';
import { TESTIMONIALS } from '../data/content';

export const Testimonials: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-[#161616] relative border-y border-[#D4AF37]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#D4AF37]/40 bg-[#1A1A1A] text-[#D4AF37] text-xs font-semibold tracking-wider uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Royal Praise</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-montserrat tracking-tight mb-4">
            Loved by Homeowners & <span className="text-[#D4AF37]">Business Leaders</span>
          </h2>
          <p className="text-[#EAEAEA]/80 text-base sm:text-lg font-light leading-relaxed">
            Read how Krowned Clean consistently delivers 5-star perfection for clients throughout Greater Grand Rapids.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div
              key={testimonial.id}
              className="relative rounded-2xl bg-[#1A1A1A] p-8 border border-[#D4AF37]/25 shadow-xl transition-all duration-300 hover:border-[#D4AF37] hover:shadow-2xl hover:shadow-[#D4AF37]/10 flex flex-col justify-between group"
            >
              {/* Gold Decorative Quote Mark */}
              <div className="mb-6 flex items-center justify-between">
                <Quote className="w-10 h-10 text-[#D4AF37] fill-[#D4AF37]/10 group-hover:scale-110 transition-transform duration-300" />
                
                {/* 5-Star Rating */}
                <div className="flex gap-1 text-[#D4AF37]">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#D4AF37]" />
                  ))}
                </div>
              </div>

              {/* Quote Body */}
              <p className="text-base text-[#EAEAEA] font-light leading-relaxed italic mb-8">
                "{testimonial.quote}"
              </p>

              {/* Author & Location */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <div className="font-bold text-white text-lg font-montserrat">
                    — {testimonial.author}
                  </div>
                  <div className="text-xs text-[#D4AF37] font-medium mt-0.5">
                    {testimonial.role} • {testimonial.location}
                  </div>
                </div>
                
                <div className="w-8 h-8 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] text-xs font-bold">
                  ✓
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
