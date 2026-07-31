import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Sparkles, Menu, X, Calendar, Calculator, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onOpenInquiry: () => void;
  onOpenCalculator: () => void;
  onOpenConcierge: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenInquiry,
  onOpenCalculator,
  onOpenConcierge
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [audio] = useState(() => {
    // Soft ambient audio track placeholder or gentle sound effect toggle
    const a = new Audio('https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=soft-ambient-pad-113884.mp3');
    a.loop = true;
    a.volume = 0.15;
    return a;
  });

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSound = () => {
    if (isMuted) {
      audio.play().catch(() => {});
      setIsMuted(false);
    } else {
      audio.pause();
      setIsMuted(true);
    }
  };

  const navLinks = [
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Venues', href: '#venues' },
    { label: 'Services', href: '#services' },
    { label: '3D Floorplan', href: '#floorplan' },
    { label: 'Testimonials', href: '#testimonials' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#080B0E]/90 backdrop-blur-md border-b border-[#D4AF37]/20 py-3 shadow-2xl'
            : 'bg-gradient-to-b from-[#080B0E]/90 via-[#080B0E]/50 to-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full border border-[#D4AF37]/40 bg-[#13191E] flex items-center justify-center text-[#D4AF37] group-hover:border-[#D4AF37] group-hover:scale-105 transition-all duration-300">
              <Sparkles className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif-luxury text-xl sm:text-2xl font-semibold tracking-widest text-slate-100 uppercase group-hover:text-[#D4AF37] transition-colors">
                ROYAL GALA
              </span>
              <span className="text-[10px] tracking-[0.25em] text-[#D4AF37]/80 uppercase -mt-1 font-sans">
                Sri Lanka • Luxury Events
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm tracking-widest text-slate-300 uppercase hover:text-[#D4AF37] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#D4AF37] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action CTAs & Sound Toggle */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Ambient Sound Toggle */}
            <button
              onClick={toggleSound}
              title={isMuted ? "Enable Ambient Sound" : "Mute Sound"}
              className="p-2.5 rounded-full border border-slate-800 bg-[#13191E]/80 text-slate-300 hover:text-[#D4AF37] hover:border-[#D4AF37]/40 transition-all text-xs flex items-center gap-2"
            >
              {isMuted ? (
                <>
                  <VolumeX className="w-4 h-4 text-slate-400" />
                  <span className="text-[11px] tracking-wider uppercase text-slate-400">Audio Off</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 text-[#D4AF37] animate-pulse" />
                  <span className="text-[11px] tracking-wider uppercase text-[#D4AF37]">Ambient On</span>
                </>
              )}
            </button>

            {/* AI Concierge Button */}
            <button
              onClick={onOpenConcierge}
              className="px-3.5 py-2 rounded-full border border-[#D4AF37]/40 bg-[#13191E] text-xs font-medium tracking-wider text-[#D4AF37] hover:bg-[#D4AF37]/10 hover:border-[#D4AF37] transition-all flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>AI Concierge</span>
            </button>

            {/* Cost Calculator Button */}
            <button
              onClick={onOpenCalculator}
              className="px-3.5 py-2 rounded-full border border-slate-700 bg-[#13191E] text-xs font-medium tracking-wider text-slate-200 hover:border-[#D4AF37]/60 hover:text-[#D4AF37] transition-all flex items-center gap-2"
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>Estimator</span>
            </button>

            {/* Direct Reserve Button */}
            <button
              onClick={onOpenInquiry}
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E6C875] to-[#9A7B1C] text-black font-semibold text-xs tracking-wider uppercase hover:opacity-95 hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Inquire Now</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenConcierge}
              className="p-2 rounded-full border border-[#D4AF37]/40 bg-[#13191E] text-[#D4AF37]"
              title="AI Concierge"
            >
              <Sparkles className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg border border-slate-800 bg-[#13191E] text-slate-200 hover:text-[#D4AF37]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#080B0E]/98 pt-24 px-6 pb-8 flex flex-col justify-between border-b border-[#D4AF37]/30"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif-luxury text-2xl tracking-wider text-slate-200 hover:text-[#D4AF37] border-b border-slate-800/80 pb-3"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-3 pt-6 border-t border-slate-800">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConcierge();
                }}
                className="w-full py-3 rounded-xl border border-[#D4AF37]/50 bg-[#13191E] text-[#D4AF37] font-medium text-sm flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>AI Luxury Concierge</span>
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCalculator();
                }}
                className="w-full py-3 rounded-xl border border-slate-700 bg-[#13191E] text-slate-200 font-medium text-sm flex items-center justify-center gap-2"
              >
                <Calculator className="w-4 h-4" />
                <span>Estimate Event Cost</span>
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInquiry();
                }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#9A7B1C] text-black font-semibold text-sm tracking-wider uppercase flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Request Consultation</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
