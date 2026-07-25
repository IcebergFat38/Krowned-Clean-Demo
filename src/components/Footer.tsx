import React, { useState } from 'react';
import { Facebook, Instagram, Mail, Phone, MapPin, Sparkles, X } from 'lucide-react';
import { Logo } from './Logo';
import { COMPANY_INFO, SERVICES } from '../data/content';

export const Footer: React.FC = () => {
  const [modalType, setModalType] = useState<'privacy' | 'terms' | null>(null);

  return (
    <footer className="bg-[#0A0A0A] border-t border-[#D4AF37]/20 text-[#EAEAEA] pt-16 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Col (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <Logo size="lg" showTagline={true} />
            <p className="text-sm text-[#EAEAEA]/75 font-light leading-relaxed max-w-sm pt-2">
              Greater Grand Rapids' premier residential and commercial cleaning company. Dedicated to delivering white-glove, royal standards of cleanliness for every estate and business.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#D4AF37] font-semibold pt-2">
              <MapPin className="w-4 h-4" />
              <span>Serving Greater Grand Rapids & Surrounding MI Areas</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold font-montserrat text-sm uppercase tracking-wider mb-4 border-l-2 border-[#D4AF37] pl-3">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-[#EAEAEA]/75">
              <li><a href="#services" className="hover:text-[#D4AF37] transition-colors">Services</a></li>
              <li><a href="#process" className="hover:text-[#D4AF37] transition-colors">Our 4-Step Process</a></li>
              <li><a href="#reviews" className="hover:text-[#D4AF37] transition-colors">Client Reviews</a></li>
              <li><a href="#faq" className="hover:text-[#D4AF37] transition-colors">FAQs</a></li>
              <li><a href="#contact" className="hover:text-[#D4AF37] transition-colors">Get a Free Quote</a></li>
            </ul>
          </div>

          {/* Top Services */}
          <div>
            <h4 className="text-white font-bold font-montserrat text-sm uppercase tracking-wider mb-4 border-l-2 border-[#D4AF37] pl-3">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm text-[#EAEAEA]/75">
              <li><a href="#services" className="hover:text-[#D4AF37] transition-colors">Residential Cleaning</a></li>
              <li><a href="#services" className="hover:text-[#D4AF37] transition-colors">Commercial Cleaning</a></li>
              <li><a href="#services" className="hover:text-[#D4AF37] transition-colors">AirB&B & Vacation Rentals</a></li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-white font-bold font-montserrat text-sm uppercase tracking-wider mb-4 border-l-2 border-[#D4AF37] pl-3">
              Get In Touch
            </h4>
            <div className="space-y-3 text-sm text-[#EAEAEA]/80 mb-6">
              <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="flex items-center gap-2 hover:text-[#D4AF37] transition-colors">
                <Phone className="w-4 h-4 text-[#D4AF37]" />
                <span>{COMPANY_INFO.phone}</span>
              </a>
              <a href={`mailto:${COMPANY_INFO.email}`} className="flex items-center gap-2 hover:text-[#D4AF37] transition-colors">
                <Mail className="w-4 h-4 text-[#D4AF37]" />
                <span className="truncate">{COMPANY_INFO.email}</span>
              </a>
              <p className="text-xs text-[#EAEAEA]/60 pt-1">
                {COMPANY_INFO.hours}
              </p>
            </div>

            {/* Social Media Icons */}
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-[#1A1A1A] border border-white/10 text-white hover:text-[#D4AF37] hover:border-[#D4AF37]/50 transition-all"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-[#1A1A1A] border border-white/10 text-white hover:text-[#D4AF37] hover:border-[#D4AF37]/50 transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(COMPANY_INFO.whatsappMessage)}`}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-[#1A1A1A] border border-white/10 text-white hover:text-[#25D366] hover:border-[#25D366]/50 transition-all"
                aria-label="WhatsApp"
              >
                <span className="text-xs font-bold">WA</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <div>
            © 2026 Krowned Clean. All Rights Reserved. Fully Insured & Bonded.
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={() => setModalType('privacy')}
              className="hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => setModalType('terms')}
              className="hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
          </div>
        </div>

      </div>

      {/* Privacy Policy & Terms Modal */}
      {modalType && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#1A1A1A] border border-[#D4AF37]/40 rounded-2xl p-6 sm:p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto relative shadow-2xl">
            <button
              onClick={() => setModalType(null)}
              className="absolute top-4 right-4 p-2 rounded-lg bg-[#222222] text-white hover:text-[#D4AF37]"
            >
              <X className="w-5 h-5" />
            </button>

            {modalType === 'privacy' ? (
              <div className="space-y-4 text-sm text-[#EAEAEA]/80">
                <h3 className="text-2xl font-bold text-white font-montserrat">Privacy Policy</h3>
                <p>At Krowned Clean, your privacy is paramount. We collect personal contact information (such as name, phone, email, and address) solely to prepare accurate cleaning quotes and schedule service appointments in Greater Grand Rapids.</p>
                <p>We do not sell, rent, or trade your personal data to third parties under any circumstances. All communication sent via SMS, phone, or email is strictly confidential and related directly to your cleaning service requests.</p>
              </div>
            ) : (
              <div className="space-y-4 text-sm text-[#EAEAEA]/80">
                <h3 className="text-2xl font-bold text-white font-montserrat">Terms of Service</h3>
                <p>Welcome to Krowned Clean. By requesting a quote or booking cleaning services through our website, you agree to provide accurate property details and facilitate reasonable access on scheduled service dates.</p>
                <p>Krowned Clean provides a 24-Hour Satisfaction Guarantee: if any area does not meet our royal standards, notify us within 24 hours of service completion and we will re-clean the area free of charge.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </footer>
  );
};
