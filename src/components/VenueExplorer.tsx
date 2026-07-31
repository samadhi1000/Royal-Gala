import React, { useState } from 'react';
import { VENUES } from '../data/mockData';
import { Venue } from '../types';
import { MapPin, Users, Star, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface VenueExplorerProps {
  onSelectVenueForInquiry: (venueName: string) => void;
  onOpenCalculator: (venueName: string, capacity: number) => void;
}

export const VenueExplorer: React.FC<VenueExplorerProps> = ({
  onSelectVenueForInquiry,
  onOpenCalculator
}) => {
  const [selectedRegion, setSelectedRegion] = useState<string>('All');

  const regions = ['All', 'Colombo', 'Tangalle / Bentota', 'Galle Fort', 'Nuwara Eliya', 'Kandy / Dambulla'];

  const filteredVenues = selectedRegion === 'All'
    ? VENUES
    : VENUES.filter(v => v.region.toLowerCase().includes(selectedRegion.toLowerCase()));

  return (
    <section id="venues" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0B0F14] relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs font-semibold tracking-[0.25em] text-[#D4AF37] uppercase">
              Exclusive Sanctuary Access
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-normal text-slate-100 mt-2">
              Sri Lanka's Finest Luxury Destinations
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3 max-w-2xl font-light">
              From Colombo’s five-star grand ballrooms to historic UNESCO Galle Fort courtyards and misty Nuwara Eliya tea estates.
            </p>
          </div>

          {/* Region Tabs */}
          <div className="flex flex-wrap gap-2">
            {regions.map((reg) => (
              <button
                key={reg}
                onClick={() => setSelectedRegion(reg)}
                className={`px-4 py-2 rounded-full text-xs font-medium tracking-wider uppercase transition-all ${
                  selectedRegion === reg
                    ? 'bg-[#D4AF37] text-black font-semibold shadow-lg'
                    : 'bg-[#13191E] text-slate-300 border border-slate-800 hover:border-[#D4AF37]/40 hover:text-[#D4AF37]'
                }`}
              >
                {reg}
              </button>
            ))}
          </div>
        </div>

        {/* Venues Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVenues.map((venue, idx) => (
            <motion.div
              key={venue.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={venue.imageUrl}
                    alt={venue.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14] via-transparent to-transparent opacity-90" />

                  {/* Rating Badge */}
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#080B0E]/80 backdrop-blur-md border border-[#D4AF37]/40 flex items-center gap-1.5 text-xs text-[#D4AF37] font-semibold">
                    <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                    <span>{venue.rating}</span>
                  </div>

                  {/* Category Pill */}
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#080B0E]/80 backdrop-blur-md border border-slate-700 text-[11px] text-slate-200 uppercase font-medium">
                    {venue.category}
                  </div>

                  {/* Location Info Overlay */}
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-slate-300">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span className="font-medium text-slate-200">{venue.region}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>Up to {venue.capacity}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif-luxury text-2xl font-semibold text-slate-100 group-hover:text-[#D4AF37] transition-colors">
                      {venue.name}
                    </h3>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded border border-[#D4AF37]/30 text-[#D4AF37] bg-[#D4AF37]/10 uppercase tracking-widest">
                      {venue.priceTier}
                    </span>
                  </div>

                  <p className="text-slate-400 text-xs sm:text-sm mt-3 line-clamp-2 font-light leading-relaxed">
                    {venue.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {venue.features.map((feat, i) => (
                      <span key={i} className="text-[10px] px-2.5 py-1 rounded-md bg-slate-800/80 text-slate-300 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-[#D4AF37]" />
                        <span>{feat}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-6 pt-0 border-t border-slate-800/60 mt-4 flex items-center gap-3">
                <button
                  onClick={() => onOpenCalculator(venue.name, venue.capacity)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-700 bg-[#13191E] text-slate-200 text-xs font-medium hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all"
                >
                  Estimate Budget
                </button>
                <button
                  onClick={() => onSelectVenueForInquiry(venue.name)}
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#9A7B1C] text-black text-xs font-semibold hover:opacity-95 transition-all flex items-center justify-center gap-1"
                >
                  <span>Select Venue</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
