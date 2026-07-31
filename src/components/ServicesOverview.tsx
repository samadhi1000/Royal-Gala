import React from 'react';
import { SERVICES } from '../data/mockData';
import { Crown, Sparkles, Compass, Layers, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface ServicesOverviewProps {
  onOpenInquiry: () => void;
  onOpenFloorplanner: () => void;
}

export const ServicesOverview: React.FC<ServicesOverviewProps> = ({
  onOpenInquiry,
  onOpenFloorplanner
}) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Crown':
        return <Crown className="w-6 h-6 text-[#D4AF37]" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-[#D4AF37]" />;
      case 'Compass':
        return <Compass className="w-6 h-6 text-[#D4AF37]" />;
      default:
        return <Layers className="w-6 h-6 text-[#D4AF37]" />;
    }
  };

  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#080B0E] relative border-t border-[#D4AF37]/10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-[0.25em] text-[#D4AF37] uppercase">
            Artisanal Atelier Services
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-normal text-slate-100 mt-2">
            Full-Spectrum Event Architecture
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-4 font-light">
            Combining traditional Sri Lankan ceremonial mastery with global luxury logistics, spatial design, and VIP guest relations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel glass-panel-hover rounded-3xl p-8 flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Subtle background image accent */}
              <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-15 pointer-events-none overflow-hidden">
                <img
                  src={service.imageUrl}
                  alt={service.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#13191E] to-transparent" />
              </div>

              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl border border-[#D4AF37]/40 bg-[#080B0E] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {getIcon(service.iconName)}
                </div>

                <h3 className="font-serif-luxury text-3xl font-semibold text-slate-100 group-hover:text-[#D4AF37] transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs text-[#D4AF37] tracking-wider uppercase font-medium mt-1">
                  {service.subtitle}
                </p>

                <p className="text-slate-300 text-sm mt-4 font-light leading-relaxed max-w-lg">
                  {service.description}
                </p>

                <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {service.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-800 relative z-10 flex items-center justify-between">
                {service.id === 's4' ? (
                  <button
                    onClick={onOpenFloorplanner}
                    className="px-5 py-2.5 rounded-full bg-[#D4AF37] text-black font-semibold text-xs tracking-wider uppercase hover:opacity-90 shadow-md transition-all"
                  >
                    Launch 3D Planner
                  </button>
                ) : (
                  <button
                    onClick={onOpenInquiry}
                    className="px-5 py-2.5 rounded-full border border-[#D4AF37]/50 bg-[#13191E] text-[#D4AF37] font-semibold text-xs tracking-wider uppercase hover:bg-[#D4AF37] hover:text-black transition-all"
                  >
                    Book Strategy Call
                  </button>
                )}

                <span className="text-xs text-slate-500 font-mono">0{index + 1} / Atelier</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
