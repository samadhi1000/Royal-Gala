import React from 'react';
import { ArrowDownRight, Sparkles, MapPin, Compass, Award } from 'lucide-react';
import { motion } from 'motion/react';
import { HeroParticles } from './HeroParticles';
import { HeroSearch } from './HeroSearch';

interface HeroProps {
  onOpenInquiry: () => void;
  onOpenCalculator: () => void;
  onOpenConcierge: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenInquiry,
  onOpenCalculator,
  onOpenConcierge
}) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#080B0E]">
      {/* Advanced Dual-Tone Gold & Silver 3D WebGL Particle System */}
      <HeroParticles />

      {/* Background Ambient Glow & Atmospheric Overlay */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[800px] h-[500px] bg-[#D4AF37]/10 blur-[140px] rounded-full" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#1B3B2B]/20 blur-[100px] rounded-full" />
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto text-center flex flex-col items-center">
        {/* Top Eyebrow Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D4AF37]/30 bg-[#13191E]/90 backdrop-blur-md mb-8 shadow-lg"
        >
          <Award className="w-4 h-4 text-[#D4AF37]" />
          <span className="text-xs sm:text-sm font-medium tracking-[0.2em] text-[#D4AF37] uppercase">
            Asia's Premier Sri Lanka Event Atelier
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif-luxury text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal text-slate-100 tracking-tight leading-[1.08] max-w-5xl"
        >
          Where Sri Lankan Heritage Meets <br className="hidden sm:block" />
          <span className="gold-gradient-text font-italic italic">Opulent Artistry</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 text-base sm:text-xl text-slate-300 max-w-2xl font-light leading-relaxed font-sans"
        >
          Curating transcendent galas, royal Poruwa nuptials, and high-society gatherings across Colombo, Galle Fort, Tangalle & the Central Tea Highlands.
        </motion.p>

        {/* Hero Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-8 w-full px-2 sm:px-0"
        >
          <HeroSearch
            onSearch={(q) => console.log('[HeroSearch] query:', q)}
          />
        </motion.div>

        {/* Hero CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.72 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto"
        >
          <button
            onClick={onOpenInquiry}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E6C875] to-[#9A7B1C] text-black font-semibold text-sm tracking-widest uppercase hover:opacity-95 hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all flex items-center justify-center gap-3"
          >
            <span>Plan Your Event</span>
            <ArrowDownRight className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenConcierge}
            className="w-full sm:w-auto px-8 py-4 rounded-full border border-[#D4AF37]/40 bg-[#13191E]/90 text-[#D4AF37] hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all font-medium text-sm tracking-widest uppercase flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span>AI Luxury Concierge</span>
          </button>

          <button
            onClick={onOpenCalculator}
            className="w-full sm:w-auto px-8 py-4 rounded-full border border-slate-800 bg-[#13191E]/60 text-slate-300 hover:border-slate-600 transition-all font-medium text-sm tracking-widest uppercase flex items-center justify-center gap-2"
          >
            <Compass className="w-4 h-4 text-slate-400" />
            <span>Cost Estimator</span>
          </button>
        </motion.div>

        {/* Trust & Location Highlights Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 w-full max-w-5xl"
        >
          <div className="glass-panel glass-panel-hover p-4 sm:p-5 rounded-2xl flex flex-col items-center text-center">
            <span className="font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#D4AF37]">15+</span>
            <span className="text-xs uppercase tracking-wider text-slate-400 mt-1">Years of Mastery</span>
          </div>

          <div className="glass-panel glass-panel-hover p-4 sm:p-5 rounded-2xl flex flex-col items-center text-center">
            <span className="font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#D4AF37]">1,200+</span>
            <span className="text-xs uppercase tracking-wider text-slate-400 mt-1">Royal Celebrations</span>
          </div>

          <div className="glass-panel glass-panel-hover p-4 sm:p-5 rounded-2xl flex flex-col items-center text-center">
            <span className="font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#D4AF37]">100%</span>
            <span className="text-xs uppercase tracking-wider text-slate-400 mt-1">Bespoke Production</span>
          </div>

          <div className="glass-panel glass-panel-hover p-4 sm:p-5 rounded-2xl flex flex-col items-center text-center">
            <div className="flex items-center gap-1 text-[#D4AF37] mb-1">
              <MapPin className="w-4 h-4" />
              <span className="text-xs font-semibold tracking-wider uppercase">Sri Lanka Wide</span>
            </div>
            <span className="text-xs text-slate-400">Colombo • Galle • Kandy • Nuwara Eliya</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
