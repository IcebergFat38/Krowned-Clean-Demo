import React from 'react';
import { MessageSquare } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';

export const FloatingWhatsApp: React.FC = () => {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    COMPANY_INFO.whatsappMessage
  )}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center group">
      {/* Tooltip on hover */}
      <div className="hidden sm:block mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="bg-[#1A1A1A] text-white text-xs font-semibold py-2 px-3.5 rounded-xl border border-[#25D366]/40 shadow-2xl flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#25D366] animate-ping" />
          <span>Chat with Krowned Clean on WhatsApp</span>
        </div>
      </div>

      {/* Floating Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-2xl shadow-[#25D366]/40 hover:scale-110 active:scale-95 transition-all duration-300 group/btn"
        aria-label="Contact on WhatsApp"
      >
        {/* Glowing Pulse Ring */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366]/30 animate-pulse group-hover/btn:bg-[#25D366]/50" />

        <MessageSquare className="w-7 h-7 relative z-10 fill-white stroke-none" />

        {/* Badge Indicator */}
        <span className="absolute top-0 right-0 w-3.5 h-3.5 rounded-full bg-[#D4AF37] border-2 border-[#111111]" />
      </a>
    </div>
  );
};
