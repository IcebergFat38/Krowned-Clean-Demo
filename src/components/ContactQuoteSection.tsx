import React, { useState } from 'react';
import { Phone, Mail, Clock, MapPin, Sparkles, Send, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/content';
import { QuoteFormData } from '../types';

interface ContactQuoteSectionProps {
  prefilledService?: string;
}

export const ContactQuoteSection: React.FC<ContactQuoteSectionProps> = ({ prefilledService = '' }) => {
  const [formData, setFormData] = useState<QuoteFormData>({
    name: '',
    email: '',
    phone: '',
    address: '',
    serviceNeeded: prefilledService || 'Residential',
    preferredDate: '',
    message: '',
    squareFeet: '',
    frequency: 'One-Time Deep Clean',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 bg-[#161616] relative border-y border-[#D4AF37]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#D4AF37]/40 bg-[#1A1A1A] text-[#D4AF37] text-xs font-semibold tracking-wider uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Instant Response Guarantee</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-montserrat tracking-tight mb-4">
            Request Your <span className="text-[#D4AF37]">Free Quote</span>
          </h2>
          <p className="text-[#EAEAEA]/80 text-base sm:text-lg font-light leading-relaxed">
            Fill out the form below for a customized, transparent estimate tailored to your residential or commercial space in Greater Grand Rapids.
          </p>
        </div>

        {/* Main Glassmorphism Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left / Top Form Column (8 cols on lg) */}
          <div className="lg:col-span-7 bg-[#1A1A1A]/90 backdrop-blur-xl rounded-2xl p-6 sm:p-10 border border-[#D4AF37]/30 shadow-2xl shadow-black relative">
            
            {/* Gold Accent Top Ribbon */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#C5A028] rounded-t-2xl" />

            {submitted ? (
              <div className="py-12 text-center flex flex-col items-center justify-center animate-in fade-in duration-500">
                <div className="w-20 h-20 rounded-full bg-[#D4AF37]/20 border-2 border-[#D4AF37] text-[#D4AF37] flex items-center justify-center mb-6 shadow-xl shadow-[#D4AF37]/20">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-montserrat mb-3">
                  Quote Request Received!
                </h3>
                <p className="text-[#EAEAEA]/80 max-w-md mx-auto mb-6">
                  Thank you, <span className="text-[#D4AF37] font-semibold">{formData.name}</span>. Our team is preparing your royal cleaning estimate. We will reach out to <span className="text-white font-medium">{formData.phone || formData.email}</span> within 15 minutes!
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      address: '',
                      serviceNeeded: 'Homes',
                      preferredDate: '',
                      message: '',
                      squareFeet: '',
                      frequency: 'One-Time Deep Clean',
                    });
                  }}
                  className="px-6 py-2.5 rounded-xl border border-[#D4AF37]/40 bg-[#222222] text-[#D4AF37] text-sm font-semibold hover:bg-[#D4AF37] hover:text-[#111111] transition-all cursor-pointer"
                >
                  Submit Another Quote Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Form Row 1: Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-[#EAEAEA] uppercase tracking-wider mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Eleanor Vance"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-[#111111] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-3.5 text-white placeholder-white/30 text-sm focus:outline-none focus:ring-1 focus:ring-[#D4AF37] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#EAEAEA] uppercase tracking-wider mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="(616) 555-0123"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-[#111111] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-3.5 text-white placeholder-white/30 text-sm focus:outline-none focus:ring-1 focus:ring-[#D4AF37] transition-all"
                    />
                  </div>
                </div>

                {/* Form Row 2: Email & Property Address */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-[#EAEAEA] uppercase tracking-wider mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="eleanor@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-[#111111] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-3.5 text-white placeholder-white/30 text-sm focus:outline-none focus:ring-1 focus:ring-[#D4AF37] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#EAEAEA] uppercase tracking-wider mb-2">
                      Property Address *
                    </label>
                    <input
                      type="text"
                      name="address"
                      required
                      placeholder="Grand Rapids, MI Address"
                      value={formData.address}
                      onChange={handleChange}
                      className="w-full bg-[#111111] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-3.5 text-white placeholder-white/30 text-sm focus:outline-none focus:ring-1 focus:ring-[#D4AF37] transition-all"
                    />
                  </div>
                </div>

                {/* Form Row 3: Service Needed Dropdown & Preferred Date */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-[#EAEAEA] uppercase tracking-wider mb-2">
                      Service Needed *
                    </label>
                    <select
                      name="serviceNeeded"
                      value={formData.serviceNeeded}
                      onChange={handleChange}
                      className="w-full bg-[#111111] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#D4AF37] transition-all"
                    >
                      <option value="Residential">Residential Cleaning</option>
                      <option value="Commercial">Commercial Cleaning</option>
                      <option value="AirB&B">AirB&B & Vacation Rentals</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#EAEAEA] uppercase tracking-wider mb-2">
                      Preferred Cleaning Date
                    </label>
                    <input
                      type="date"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleChange}
                      className="w-full bg-[#111111] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#D4AF37] transition-all"
                    />
                  </div>
                </div>

                {/* Form Row 4: Frequency */}
                <div>
                  <label className="block text-xs font-bold text-[#EAEAEA] uppercase tracking-wider mb-2">
                    Service Frequency
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {['One-Time', 'Weekly', 'Bi-Weekly', 'Monthly'].map((freq) => (
                      <button
                        key={freq}
                        type="button"
                        onClick={() => setFormData({ ...formData, frequency: freq })}
                        className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                          formData.frequency === freq
                            ? 'bg-[#D4AF37] text-[#111111] border-[#D4AF37]'
                            : 'bg-[#111111] text-white/70 border-white/10 hover:border-[#D4AF37]/50'
                        }`}
                      >
                        {freq}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Form Row 5: Message / Clean Description */}
                <div>
                  <label className="block text-xs font-bold text-[#EAEAEA] uppercase tracking-wider mb-2">
                    Clean Description & Specific Requests
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Tell us about your space (square footage, number of rooms, pet details, or focus areas)..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-[#111111] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-3.5 text-white placeholder-white/30 text-sm focus:outline-none focus:ring-1 focus:ring-[#D4AF37] transition-all resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#C5A028] text-[#111111] font-bold text-base shadow-xl shadow-[#D4AF37]/25 hover:shadow-[#D4AF37]/40 hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span className="animate-pulse">Processing Estimate...</span>
                  ) : (
                    <>
                      <Send className="w-5 h-5 text-[#111111]" />
                      <span>Get My Free Quote</span>
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-white/50">
                  🔒 We respect your privacy. Zero spam. 100% confidential.
                </p>

              </form>
            )}

          </div>

          {/* Right Column: Contact Information Sidebar (5 cols on lg) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-[#1A1A1A] rounded-2xl p-8 border border-[#D4AF37]/25 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-bl-full pointer-events-none" />

              <h3 className="text-2xl font-bold text-white font-montserrat mb-6 flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-[#D4AF37]" />
                <span>Contact Information</span>
              </h3>

              <div className="space-y-6 text-sm">
                
                {/* Phone */}
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="flex items-start gap-4 p-4 rounded-xl bg-[#222222] border border-white/5 hover:border-[#D4AF37]/40 transition-colors group"
                >
                  <div className="p-3 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37] shrink-0 group-hover:scale-110 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-[#D4AF37] font-bold uppercase tracking-wider block">Call Us Directly</span>
                    <span className="text-lg font-bold text-white">{COMPANY_INFO.phone}</span>
                    <p className="text-xs text-white/60">Instant telephone consultation</p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-start gap-4 p-4 rounded-xl bg-[#222222] border border-white/5 hover:border-[#D4AF37]/40 transition-colors group"
                >
                  <div className="p-3 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37] shrink-0 group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-[#D4AF37] font-bold uppercase tracking-wider block">Email Inquiries</span>
                    <span className="text-base font-semibold text-white">{COMPANY_INFO.email}</span>
                    <p className="text-xs text-white/60">24/7 email quote support</p>
                  </div>
                </a>

                {/* Business Hours */}
                <div className="flex items-start gap-4 p-4 rounded-xl bg-[#222222] border border-white/5">
                  <div className="p-3 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37] shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-[#D4AF37] font-bold uppercase tracking-wider block">Business Hours</span>
                    <span className="text-sm font-semibold text-white">{COMPANY_INFO.hours}</span>
                    <p className="text-xs text-white/60">Sunday: By Appointment Only</p>
                  </div>
                </div>

                {/* Service Area */}
                <div className="flex items-start gap-4 p-4 rounded-xl bg-[#222222] border border-white/5">
                  <div className="p-3 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-[#D4AF37] font-bold uppercase tracking-wider block">Service Territory</span>
                    <span className="text-sm font-semibold text-white">{COMPANY_INFO.serviceArea}</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Quick Guarantee Box */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-[#1A1A1A] to-[#222222] border border-[#D4AF37]/30 text-center">
              <span className="text-[#D4AF37] font-bold text-sm block mb-1">👑 The Krowned Royal Promise</span>
              <p className="text-xs text-[#EAEAEA]/80">
                100% Satisfaction Guaranteed. Insured, background-checked cleaners trained for high-end luxury property care.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
