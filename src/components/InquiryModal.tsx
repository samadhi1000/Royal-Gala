import React, { useState, useEffect } from 'react';
import { X, Calendar, Sparkles, CheckCircle2, Phone, Mail, User, MapPin, DollarSign, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import { InquiryFormData } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  presetVenue?: string;
  presetBudget?: string;
  presetNotes?: string;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({
  isOpen,
  onClose,
  presetVenue = '',
  presetBudget = '',
  presetNotes = ''
}) => {
  const [formData, setFormData] = useState<InquiryFormData>({
    fullName: '',
    email: '',
    phone: '',
    eventType: 'Royal Poruwa Wedding',
    estimatedGuests: 200,
    preferredDate: '',
    preferredVenue: presetVenue || 'Shangri-La Ballroom, Colombo',
    estimatedBudgetUSD: presetBudget || '$40,000 - $80,000 USD',
    decorPreference: 'Royal Lotus & Gold',
    specialRequests: presetNotes || ''
  });

  useEffect(() => {
    if (presetVenue) {
      setFormData(prev => ({ ...prev, preferredVenue: presetVenue }));
    }
    if (presetBudget) {
      setFormData(prev => ({ ...prev, estimatedBudgetUSD: presetBudget }));
    }
    if (presetNotes) {
      setFormData(prev => ({ ...prev, specialRequests: presetNotes }));
    }
  }, [presetVenue, presetBudget, presetNotes]);

  const [submitted, setSubmitted] = useState(false);
  const [refId, setRefId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedRef = `RG-SL-${Math.floor(100000 + Math.random() * 900000)}`;
    setRefId(generatedRef);
    setSubmitted(true);

    // Trigger golden celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#FFF3B0', '#E6C875', '#ffffff']
      });
    } catch {
      // fallback
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      >
        <div className="relative w-full max-w-3xl bg-[#13191E] border border-[#D4AF37]/40 rounded-3xl p-6 sm:p-8 shadow-2xl my-8">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full bg-slate-800 text-slate-300 hover:text-[#D4AF37] hover:bg-slate-700 transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          {!submitted ? (
            <>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full border border-[#D4AF37] bg-[#080B0E] flex items-center justify-center text-[#D4AF37]">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-serif-luxury text-2xl sm:text-3xl font-semibold text-slate-100">
                    Bespoke Reservation Inquiry
                  </h2>
                  <p className="text-xs text-[#D4AF37] tracking-wider uppercase">
                    Connect directly with Royal Gala Senior Directors
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-1">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Sir / Lady / Dr. Name"
                      className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#080B0E] border border-slate-700 text-slate-200 text-xs focus:border-[#D4AF37] outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-1">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="client@domain.com"
                      className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#080B0E] border border-slate-700 text-slate-200 text-xs focus:border-[#D4AF37] outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-1">
                    Phone / WhatsApp *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+94 77 123 4567"
                      className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#080B0E] border border-slate-700 text-slate-200 text-xs focus:border-[#D4AF37] outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-1">
                    Event Type
                  </label>
                  <select
                    value={formData.eventType}
                    onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#080B0E] border border-slate-700 text-slate-200 text-xs focus:border-[#D4AF37] outline-none"
                  >
                    <option>Royal Poruwa Wedding</option>
                    <option>Black-Tie Gala & Dinner</option>
                    <option>Destination Beach Celebration</option>
                    <option>Tea Estate Soirée</option>
                    <option>Corporate FinTech Summit</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-1">
                    Preferred Event Date
                  </label>
                  <input
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#080B0E] border border-slate-700 text-slate-200 text-xs focus:border-[#D4AF37] outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-1">
                    Estimated Guests ({formData.estimatedGuests})
                  </label>
                  <input
                    type="range"
                    min="50"
                    max="1200"
                    step="25"
                    value={formData.estimatedGuests}
                    onChange={(e) => setFormData({ ...formData, estimatedGuests: parseInt(e.target.value) })}
                    className="w-full accent-[#D4AF37] mt-2"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-1">
                    Preferred Venue / Region
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                    <input
                      type="text"
                      value={formData.preferredVenue}
                      onChange={(e) => setFormData({ ...formData, preferredVenue: e.target.value })}
                      placeholder="e.g. Shangri-La Colombo, Anantara Tangalle"
                      className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#080B0E] border border-slate-700 text-slate-200 text-xs focus:border-[#D4AF37] outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-1">
                    Estimated Budget Tier
                  </label>
                  <div className="relative">
                    <DollarSign className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                    <input
                      type="text"
                      value={formData.estimatedBudgetUSD}
                      onChange={(e) => setFormData({ ...formData, estimatedBudgetUSD: e.target.value })}
                      placeholder="e.g. $50,000 USD"
                      className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#080B0E] border border-slate-700 text-slate-200 text-xs focus:border-[#D4AF37] outline-none"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-1">
                    Custom Specifications & Notes
                  </label>
                  <textarea
                    rows={3}
                    value={formData.specialRequests}
                    onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                    placeholder="Mention specific floral choices, Poruwa stage designs, Jayamangala Gatha chorales, or dietary requirements..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[#080B0E] border border-slate-700 text-slate-200 text-xs focus:border-[#D4AF37] outline-none"
                  />
                </div>

                <div className="sm:col-span-2 mt-4">
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E6C875] to-[#9A7B1C] text-black font-semibold text-xs tracking-widest uppercase hover:opacity-95 shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Royal Inquiry</span>
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="text-center py-12 px-4 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 border-2 border-[#D4AF37] flex items-center justify-center text-[#D4AF37] mb-6">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <span className="text-xs font-semibold text-[#D4AF37] uppercase tracking-widest">
                Inquiry Received • Reference #{refId}
              </span>

              <h3 className="font-serif-luxury text-3xl font-semibold text-slate-100 mt-2">
                Ayubowan, {formData.fullName}!
              </h3>

              <p className="text-slate-300 text-sm mt-4 max-w-md font-light leading-relaxed">
                Thank you for entrusting Royal Gala with your vision for {formData.eventType}. Our Senior Managing Director will reach out to you within 4 hours to confirm venue availability and schedule your private strategy call.
              </p>

              <button
                onClick={handleReset}
                className="mt-8 px-8 py-3 rounded-full bg-[#D4AF37] text-black font-semibold text-xs tracking-wider uppercase hover:opacity-90 transition-all"
              >
                Return To Website
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
