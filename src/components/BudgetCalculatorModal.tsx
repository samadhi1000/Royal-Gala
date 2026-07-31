import React, { useState, useEffect } from 'react';
import { X, Calculator, Sparkles, DollarSign, ArrowRight, CheckCircle2, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BudgetCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyBudgetToInquiry: (usdBudget: string) => void;
  initialVenue?: string;
  initialCapacity?: number;
}

export const BudgetCalculatorModal: React.FC<BudgetCalculatorModalProps> = ({
  isOpen,
  onClose,
  onApplyBudgetToInquiry,
  initialVenue = '',
  initialCapacity = 200
}) => {
  const [eventType, setEventType] = useState('Royal Poruwa Wedding');
  const [guests, setGuests] = useState(initialCapacity);
  const [locationTier, setLocationTier] = useState('Colombo 5-Star Ballroom');
  const [decorStyle, setDecorStyle] = useState('Royal Lotus & Gold');
  const [cateringTier, setCateringTier] = useState('ultra');
  const [loading, setLoading] = useState(false);

  const [result, setResult] = useState<{
    estimatedTotalUSD: number;
    estimatedTotalLKR: number;
    breakdown: Array<{ category: string; usd: number; lkr: number }>;
    aiInsight: string;
  } | null>(null);

  const calculateEstimate = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/calculate-budget', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventType,
          guests,
          locationTier,
          decorStyle,
          cateringTier
        })
      });

      const data = await response.json();
      if (data.success) {
        setResult(data);
      }
    } catch (err) {
      console.error("Budget calc error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      calculateEstimate();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      >
        <div className="relative w-full max-w-4xl bg-[#13191E] border border-[#D4AF37]/40 rounded-3xl p-6 sm:p-8 shadow-2xl my-8">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full bg-slate-800 text-slate-300 hover:text-[#D4AF37] hover:bg-slate-700 transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full border border-[#D4AF37] bg-[#080B0E] flex items-center justify-center text-[#D4AF37]">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif-luxury text-2xl sm:text-3xl font-semibold text-slate-100">
                Royal Event Budget Estimator
              </h2>
              <p className="text-xs text-[#D4AF37] tracking-wider uppercase">
                Instant LKR & USD Cost Breakdown Powered by Gemini AI
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Input Controls */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-1.5">
                  Event Category
                </label>
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#080B0E] border border-slate-700 text-slate-200 text-xs focus:border-[#D4AF37] outline-none"
                >
                  <option>Royal Poruwa Wedding</option>
                  <option>Opulent Black-Tie Gala</option>
                  <option>Destination Beach Celebration</option>
                  <option>High Country Tea Soirée</option>
                  <option>Corporate FinTech Summit</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    Guest Count
                  </label>
                  <span className="text-xs font-bold text-[#D4AF37]">{guests} Guests</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="1200"
                  step="25"
                  value={guests}
                  onChange={(e) => setGuests(parseInt(e.target.value))}
                  className="w-full accent-[#D4AF37]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-1.5">
                  Location Sanctuary
                </label>
                <select
                  value={locationTier}
                  onChange={(e) => setLocationTier(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#080B0E] border border-slate-700 text-slate-200 text-xs focus:border-[#D4AF37] outline-none"
                >
                  <option>Colombo 5-Star Ballroom</option>
                  <option>Bentota / Tangalle Cliffside Beach Resort</option>
                  <option>UNESCO Galle Fort Courtyard</option>
                  <option>Nuwara Eliya Tea Estate Bungalow</option>
                  <option>Heritance Kandalama Cliffside</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-1.5">
                  Scenic & Decor Style
                </label>
                <select
                  value={decorStyle}
                  onChange={(e) => setDecorStyle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#080B0E] border border-slate-700 text-slate-200 text-xs focus:border-[#D4AF37] outline-none"
                >
                  <option>Royal Lotus & Gold</option>
                  <option>Tropical Avant-Garde Botanical</option>
                  <option>Colonial Dutch Antique</option>
                  <option>Ultra Crystal & Moving Truss</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-1.5">
                  Gastronomy & Beverage Tier
                </label>
                <select
                  value={cateringTier}
                  onChange={(e) => setCateringTier(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#080B0E] border border-slate-700 text-slate-200 text-xs focus:border-[#D4AF37] outline-none"
                >
                  <option value="premium">5-Star Deluxe International Buffet</option>
                  <option value="ultra">Ultra-Luxury Plated Gastronomy (7-Course)</option>
                  <option value="michelin">Michelin Guest Chef & Fine Champagne Bar</option>
                </select>
              </div>

              <button
                onClick={calculateEstimate}
                disabled={loading}
                className="w-full mt-2 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#9A7B1C] text-black font-semibold text-xs tracking-wider uppercase hover:opacity-95 shadow-lg flex items-center justify-center gap-2"
              >
                {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Calculator className="w-4 h-4" />}
                <span>Re-Calculate Estimate</span>
              </button>
            </div>

            {/* Results Display */}
            <div className="lg:col-span-7 bg-[#080B0E] p-6 rounded-2xl border border-slate-800 flex flex-col justify-between">
              {loading ? (
                <div className="flex flex-col items-center justify-center h-full py-12 gap-3 text-slate-400">
                  <RefreshCw className="w-8 h-8 text-[#D4AF37] animate-spin" />
                  <p className="text-xs uppercase tracking-widest text-[#D4AF37]">Calculating Royal Allocation...</p>
                </div>
              ) : result ? (
                <>
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-2">
                      <div>
                        <span className="text-[10px] uppercase font-semibold text-slate-400">Total Estimated Budget</span>
                        <div className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#D4AF37]">
                          ${result.estimatedTotalUSD.toLocaleString()} USD
                        </div>
                      </div>
                      <div className="text-right sm:text-right text-xs text-slate-400 font-mono">
                        ≈ Rs. {result.estimatedTotalLKR.toLocaleString()} LKR
                      </div>
                    </div>

                    <div className="mt-4">
                      <h4 className="text-xs font-semibold text-[#D4AF37] uppercase tracking-wider mb-3">
                        Itemized Budget Allocation
                      </h4>

                      <div className="flex flex-col gap-2.5">
                        {result.breakdown.map((item, idx) => (
                          <div key={idx} className="p-2.5 rounded-xl bg-[#13191E] border border-slate-800 flex items-center justify-between text-xs">
                            <span className="text-slate-300 font-medium">{item.category}</span>
                            <div className="text-right font-mono">
                              <span className="text-slate-100 font-semibold">${item.usd.toLocaleString()}</span>
                              <span className="text-slate-500 text-[10px] block">Rs. {item.lkr.toLocaleString()}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 p-3 rounded-xl bg-[#13191E]/60 border border-[#D4AF37]/20 flex items-start gap-2.5 text-xs text-slate-300">
                      <Sparkles className="w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                      <p className="font-light italic">{result.aiInsight}</p>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-end">
                    <button
                      onClick={() => {
                        onApplyBudgetToInquiry(`$${result.estimatedTotalUSD.toLocaleString()} USD`);
                        onClose();
                      }}
                      className="w-full py-3 rounded-xl bg-[#D4AF37] text-black font-semibold text-xs tracking-wider uppercase hover:opacity-95 shadow-md flex items-center justify-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Apply Budget To Booking Inquiry</span>
                    </button>
                  </div>
                </>
              ) : null}
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
