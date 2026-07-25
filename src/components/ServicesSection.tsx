import React, { useState } from 'react';
import {
  Home,
  Building,
  Building2,
  Truck,
  Repeat,
  Briefcase,
  ShoppingBag,
  Stethoscope,
  Utensils,
  Box,
  Key,
  Layers,
  Droplet,
  UtensilsCrossed,
  Wind,
  Cpu,
  CheckCircle2,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { SERVICES } from '../data/content';
import { ServiceItem } from '../types';

interface ServicesProps {
  onSelectServiceForQuote: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesProps> = ({ onSelectServiceForQuote }) => {
  const getServiceIcon = (iconName: string) => {
    const props = { className: 'w-6 h-6 text-[#D4AF37]' };
    switch (iconName) {
      case 'Home': return <Home {...props} />;
      case 'Briefcase': return <Briefcase {...props} />;
      case 'Key': return <Key {...props} />;
      default: return <Sparkles {...props} />;
    }
  };

  return (
    <section id="services" className="py-24 bg-[#111111] relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#D4AF37]/40 bg-[#1A1A1A] text-[#D4AF37] text-xs font-semibold tracking-wider uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Royal Service Offerings</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-montserrat tracking-tight mb-4">
            Expert Cleaning For <br className="hidden sm:inline" />
            <span className="text-[#D4AF37]">Every Space & Service</span>
          </h2>
          <p className="text-[#EAEAEA]/80 text-base sm:text-lg font-light leading-relaxed">
            From residential homes and commercial offices to AirB&B turnover cleans, Krowned Clean delivers immaculate care tailored to your exact standards.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service: ServiceItem) => (
            <div
              key={service.id}
              className="group relative rounded-2xl bg-[#1A1A1A] border border-[#D4AF37]/25 overflow-hidden shadow-xl transition-all duration-300 hover:border-[#D4AF37] hover:shadow-2xl hover:shadow-[#D4AF37]/15 hover:-translate-y-2 flex flex-col justify-between"
            >
              {/* Gold Accent Border Ribbon */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

              {/* Card Image Header */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/40 to-transparent" />

                {/* Category Badge */}
                <div className="absolute bottom-3 left-4 inline-flex items-center gap-2 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-lg border border-[#D4AF37]/30 text-xs text-[#D4AF37] font-semibold">
                  {getServiceIcon(service.iconName)}
                  <span>{service.title}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-white font-montserrat mb-3 group-hover:text-[#D4AF37] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#EAEAEA]/80 font-normal leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Included Features List */}
                  <div className="space-y-2.5 mb-6">
                    {service.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-[#EAEAEA]/90">
                        <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action CTA */}
                <button
                  onClick={() => onSelectServiceForQuote(service.title)}
                  className="w-full py-3.5 px-4 rounded-xl border border-[#D4AF37]/40 bg-[#222222] hover:bg-[#D4AF37] text-white hover:text-[#111111] font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 group/btn cursor-pointer shadow-md"
                >
                  <span>Request Quote for {service.title}</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
