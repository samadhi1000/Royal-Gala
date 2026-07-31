import React, { useState } from 'react';
import { PORTFOLIO_ITEMS } from '../data/mockData';
import { PortfolioItem, EventCategory } from '../types';
import { MapPin, Users, Calendar, Sparkles, X, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PortfolioShowcaseProps {
  onOpenInquiry: (presetVenue?: string) => void;
}

export const PortfolioShowcase: React.FC<PortfolioShowcaseProps> = ({ onOpenInquiry }) => {
  const [activeCategory, setActiveCategory] = useState<EventCategory>('all');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [currentPhotoIdx, setCurrentPhotoIdx] = useState(0);

  const filteredItems = activeCategory === 'all'
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter(item => item.category === activeCategory);

  const handleOpenLightbox = (item: PortfolioItem) => {
    setSelectedItem(item);
    setCurrentPhotoIdx(0);
  };

  const handleNextPhoto = () => {
    if (!selectedItem) return;
    setCurrentPhotoIdx((prev) => (prev + 1) % selectedItem.galleryUrls.length);
  };

  const handlePrevPhoto = () => {
    if (!selectedItem) return;
    setCurrentPhotoIdx((prev) => (prev - 1 + selectedItem.galleryUrls.length) % selectedItem.galleryUrls.length);
  };

  const categories: { label: string; value: EventCategory }[] = [
    { label: 'All Masterpieces', value: 'all' },
    { label: 'Royal Weddings', value: 'wedding' },
    { label: 'Opulent Galas', value: 'gala' },
    { label: 'Destination Soirées', value: 'destination' },
    { label: 'Corporate Summits', value: 'corporate' },
  ];

  return (
    <section id="portfolio" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#080B0E] relative border-t border-[#D4AF37]/10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-[0.25em] text-[#D4AF37] uppercase">
            Curated Portfolio
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-normal text-slate-100 mt-2">
            Signature Celebrations Across Sri Lanka
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-4 font-light">
            An exclusive gallery of custom royal weddings, black-tie charity galas, and high-country estate gatherings executed with flawlessness.
          </p>

          {/* Filter Tabs */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`px-4 py-2 rounded-full text-xs font-medium tracking-wider uppercase transition-all duration-300 ${
                  activeCategory === cat.value
                    ? 'bg-[#D4AF37] text-black shadow-[0_0_15px_rgba(212,175,55,0.3)] font-semibold'
                    : 'bg-[#13191E] text-slate-300 border border-slate-800 hover:border-[#D4AF37]/40 hover:text-[#D4AF37]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel glass-panel-hover rounded-2xl overflow-hidden group flex flex-col justify-between"
            >
              <div className="relative aspect-[4/3] overflow-hidden cursor-pointer" onClick={() => handleOpenLightbox(item)}>
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080B0E] via-transparent to-transparent opacity-80" />

                {/* Badges */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#080B0E]/80 backdrop-blur-md border border-[#D4AF37]/30 text-[11px] font-medium text-[#D4AF37] uppercase tracking-wider">
                    {item.category}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#080B0E]/80 backdrop-blur-md border border-slate-700 text-[11px] font-medium text-slate-300">
                    {item.year}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-300">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span className="truncate max-w-[180px]">{item.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>{item.guests} Guests</span>
                  </div>
                </div>

                {/* Quick View Overlay Button */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button className="px-4 py-2 rounded-full bg-[#D4AF37] text-black font-semibold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg">
                    <Eye className="w-4 h-4" />
                    <span>Inspect Gallery</span>
                  </button>
                </div>
              </div>

              {/* Item Details */}
              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="font-serif-luxury text-2xl font-semibold text-slate-100 group-hover:text-[#D4AF37] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm mt-2 line-clamp-2 font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {item.highlights.slice(0, 2).map((h, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-slate-800/60 text-slate-300 border border-slate-700/50">
                        {h}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => handleOpenLightbox(item)}
                    className="text-xs font-semibold text-[#D4AF37] hover:underline flex items-center gap-1"
                  >
                    Details &rarr;
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
          >
            <div className="relative w-full max-w-5xl bg-[#13191E] border border-[#D4AF37]/30 rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row max-h-[90vh]">
              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/60 text-slate-200 hover:text-[#D4AF37] hover:bg-black transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Photo View / Carousel */}
              <div className="relative lg:w-3/5 bg-black flex items-center justify-center min-h-[300px] sm:min-h-[450px]">
                <img
                  src={selectedItem.galleryUrls[currentPhotoIdx] || selectedItem.imageUrl}
                  alt={selectedItem.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />

                {selectedItem.galleryUrls.length > 1 && (
                  <>
                    <button
                      onClick={handlePrevPhoto}
                      className="absolute left-4 p-2 rounded-full bg-black/60 text-white hover:bg-[#D4AF37] hover:text-black transition-all"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button
                      onClick={handleNextPhoto}
                      className="absolute right-4 p-2 rounded-full bg-black/60 text-white hover:bg-[#D4AF37] hover:text-black transition-all"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>

                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
                      {selectedItem.galleryUrls.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentPhotoIdx(idx)}
                          className={`w-2.5 h-2.5 rounded-full transition-all ${
                            currentPhotoIdx === idx ? 'bg-[#D4AF37] w-6' : 'bg-white/40'
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Event Details Sidebar */}
              <div className="lg:w-2/5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-[#D4AF37]">
                    {selectedItem.category} • {selectedItem.year}
                  </span>
                  <h3 className="font-serif-luxury text-3xl font-semibold text-slate-100 mt-1">
                    {selectedItem.title}
                  </h3>

                  <div className="mt-4 flex flex-col gap-2 text-sm text-slate-300 border-y border-slate-800 py-3">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#D4AF37]" />
                      <span>{selectedItem.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-[#D4AF37]" />
                      <span>{selectedItem.guests} VIP Attendees</span>
                    </div>
                  </div>

                  <p className="mt-4 text-slate-300 text-sm font-light leading-relaxed">
                    {selectedItem.description}
                  </p>

                  <div className="mt-6">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37] mb-2">
                      Key Highlights & Features
                    </h4>
                    <ul className="grid grid-cols-1 gap-2">
                      {selectedItem.highlights.map((h, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs text-slate-300">
                          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-800 flex flex-col gap-3">
                  <button
                    onClick={() => {
                      const vName = selectedItem.location;
                      setSelectedItem(null);
                      onOpenInquiry(vName);
                    }}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#9A7B1C] text-black font-semibold text-xs tracking-wider uppercase hover:opacity-95 shadow-lg flex items-center justify-center gap-2"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Inquire Similar Event</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
