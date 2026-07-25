import React, { useState, useEffect } from 'react';
import { X, Sparkles, Send, CheckCircle2 } from 'lucide-react';
import { QuoteFormData } from '../types';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefilledService?: string;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  prefilledService = 'Residential',
}) => {
  const [formData, setFormData] = useState<QuoteFormData>({
    name: '',
    email: '',
    phone: '',
    address: '',
    serviceNeeded: prefilledService,
    preferredDate: '',
    message: '',
    frequency: 'One-Time Deep Clean',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (prefilledService) {
      setFormData((prev) => ({ ...prev, serviceNeeded: prefilledService }));
    }
  }, [prefilledService]);

  if (!isOpen) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#1A1A1A] border border-[#D4AF37]/40 rounded-2xl p-6 sm:p-8 max-w-xl w-full relative shadow-2xl animate-in zoom-in-95 duration-200 my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-[#222222] border border-white/10 text-white hover:text-[#D4AF37] hover:border-[#D4AF37]/50 transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-2">
          <Sparkles className="w-4 h-4" />
          <span>Krowned Royal Cleaning Quote</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-montserrat mb-2">
          Request Your Free Quote
        </h3>
        <p className="text-xs sm:text-sm text-[#EAEAEA]/80 mb-6">
          Serving Greater Grand Rapids. Fast response within 15 minutes!
        </p>

        {submitted ? (
          <div className="py-10 text-center flex flex-col items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 border-2 border-[#D4AF37] text-[#D4AF37] flex items-center justify-center mb-4 shadow-lg shadow-[#D4AF37]/20">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h4 className="text-xl font-bold text-white mb-2 font-montserrat">
              Quote Request Submitted!
            </h4>
            <p className="text-xs sm:text-sm text-[#EAEAEA]/80 max-w-sm mx-auto mb-6">
              Thank you, <span className="text-[#D4AF37] font-semibold">{formData.name}</span>. Our team will review your cleaning details and contact you shortly.
            </p>
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-[#D4AF37] text-[#111111] font-bold text-sm hover:scale-105 transition-all cursor-pointer shadow-md"
            >
              Done & Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            <div>
              <label className="block text-[11px] font-bold text-[#EAEAEA] uppercase tracking-wider mb-1">
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                required
                placeholder="e.g. John Smith"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-[#111111] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold text-[#EAEAEA] uppercase tracking-wider mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="(616) 555-0199"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-[#111111] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#EAEAEA] uppercase tracking-wider mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-[#111111] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#EAEAEA] uppercase tracking-wider mb-1">
                Property Address in Greater Grand Rapids *
              </label>
              <input
                type="text"
                name="address"
                required
                placeholder="Address or Neighborhood"
                value={formData.address}
                onChange={handleChange}
                className="w-full bg-[#111111] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold text-[#EAEAEA] uppercase tracking-wider mb-1">
                  Service Needed
                </label>
                <select
                  name="serviceNeeded"
                  value={formData.serviceNeeded}
                  onChange={handleChange}
                  className="w-full bg-[#111111] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                >
                  <option value="Residential">Residential Cleaning</option>
                  <option value="Commercial">Commercial Cleaning</option>
                  <option value="AirB&B">AirB&B & Vacation Rentals</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#EAEAEA] uppercase tracking-wider mb-1">
                  Preferred Date
                </label>
                <input
                  type="date"
                  name="preferredDate"
                  value={formData.preferredDate}
                  onChange={handleChange}
                  className="w-full bg-[#111111] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#EAEAEA] uppercase tracking-wider mb-1">
                Specific Instructions / Clean Description
              </label>
              <textarea
                name="message"
                rows={3}
                placeholder="Square footage, special requests, pets..."
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-[#111111] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#D4AF37] resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#C5A028] text-[#111111] font-bold text-base shadow-xl shadow-[#D4AF37]/25 hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center gap-2 mt-2"
            >
              {isSubmitting ? (
                <span>Sending Estimate Request...</span>
              ) : (
                <>
                  <Send className="w-5 h-5 text-[#111111]" />
                  <span>Get My Free Quote</span>
                </>
              )}
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
