import React from 'react';
import { Sparkles, MapPin, Phone, Mail, Instagram, Facebook, Linkedin } from 'lucide-react';
import PoweredBy from './PoweredBy';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050709] text-slate-400 py-16 px-4 sm:px-6 lg:px-8 border-t border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full border border-[#D4AF37]/50 bg-[#13191E] flex items-center justify-center text-[#D4AF37]">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <span className="font-serif-luxury text-xl font-semibold tracking-widest text-slate-100 uppercase">
                  ROYAL GALA
                </span>
                <span className="block text-[10px] tracking-[0.25em] text-[#D4AF37] uppercase -mt-1">
                  Sri Lanka • Luxury Events
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-400 font-light leading-relaxed">
              Sri Lanka’s premier luxury event design & production atelier. Crafting transcendent galas, royal Poruwa weddings, and high-society gatherings.
            </p>
          </div>

          {/* Sri Lanka Ateliers */}
          <div>
            <h4 className="font-serif-luxury text-lg font-semibold text-slate-100 mb-4 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#D4AF37]" />
              <span>Sri Lanka Ateliers</span>
            </h4>
            <ul className="text-xs space-y-3 font-light">
              <li>
                <strong className="text-slate-200 block font-normal">Colombo Flagship:</strong>
                No. 48 Ward Place, Colombo 07, Sri Lanka
              </li>
              <li>
                <strong className="text-slate-200 block font-normal">Galle Fort Heritage Suite:</strong>
                14 Church Street, Fort, Galle
              </li>
              <li>
                <strong className="text-slate-200 block font-normal">Southern Coast Concierge:</strong>
                Goyambokka Estate, Tangalle
              </li>
            </ul>
          </div>

          {/* Direct Concierge Contact */}
          <div>
            <h4 className="font-serif-luxury text-lg font-semibold text-slate-100 mb-4 flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#D4AF37]" />
              <span>Direct VVIP Line</span>
            </h4>
            <ul className="text-xs space-y-3 font-light">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                <a href="tel:+94112345678" className="hover:text-[#D4AF37] transition-colors">+94 (11) 234 5678</a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                <a href="https://wa.me/94771234567" className="hover:text-[#D4AF37] transition-colors">+94 77 123 4567 (WhatsApp)</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
                <a href="mailto:concierge@royalgala.lk" className="hover:text-[#D4AF37] transition-colors">concierge@royalgala.lk</a>
              </li>
            </ul>
          </div>

          {/* Social & Legacy */}
          <div>
            <h4 className="font-serif-luxury text-lg font-semibold text-slate-100 mb-4">
              Follow Our Legacy
            </h4>
            <div className="flex items-center gap-3 mb-6">
              <a href="#" className="w-9 h-9 rounded-full border border-slate-800 bg-[#13191E] flex items-center justify-center text-slate-300 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full border border-slate-800 bg-[#13191E] flex items-center justify-center text-slate-300 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full border border-slate-800 bg-[#13191E] flex items-center justify-center text-slate-300 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>

            <p className="text-[11px] text-slate-500 font-light">
              © {new Date().getFullYear()} Royal Gala Sri Lanka. All Rights Reserved. Inspired by devent.lk.
            </p>
          </div>
        </div>

        {/* Powered By Stack Unleash */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-slate-500 font-light">
            © {new Date().getFullYear()} Royal Gala. All rights reserved.
          </p>
          <PoweredBy align="center" className="py-0" />
        </div>
      </div>
    </footer>
  );
};
