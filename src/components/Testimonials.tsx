import React from 'react';
import { TESTIMONIALS } from '../data/mockData';
import { Star, Quote, Award } from 'lucide-react';
import { motion } from 'motion/react';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#080B0E] relative border-t border-[#D4AF37]/10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-[0.25em] text-[#D4AF37] uppercase">
            Client Acclaim
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-normal text-slate-100 mt-2">
            Words From Our Distinguished Patrons
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-4 font-light">
            Trusted by diplomats, business visionaries, and international couples seeking world-class luxury in Sri Lanka.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel glass-panel-hover rounded-3xl p-8 flex flex-col justify-between relative"
            >
              <Quote className="w-10 h-10 text-[#D4AF37]/20 absolute top-6 right-6" />

              <div>
                <div className="flex items-center gap-1 text-[#D4AF37] mb-4">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                  ))}
                </div>

                <p className="text-slate-200 text-sm font-light leading-relaxed italic">
                  "{item.quote}"
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-800 flex items-center gap-4">
                <img
                  src={item.avatarUrl}
                  alt={item.clientName}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border border-[#D4AF37]/40"
                />
                <div>
                  <h4 className="font-serif-luxury text-lg font-semibold text-slate-100">
                    {item.clientName}
                  </h4>
                  <p className="text-xs text-[#D4AF37] font-medium">
                    {item.eventTitle} • {item.location}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
