import React, { useState } from 'react';
import { AVAILABLE_DECOR_ELEMENTS } from '../data/mockData';
import { DecorElement, PlacedElement } from '../types';
import { Layers, Plus, Trash2, Download, Sparkles, RefreshCw, CheckCircle2, Calendar } from 'lucide-react';
import { motion } from 'motion/react';

interface DecorFloorPlannerProps {
  onOpenInquiryWithLayout: (layoutSummary: string) => void;
}

export const DecorFloorPlanner: React.FC<DecorFloorPlannerProps> = ({ onOpenInquiryWithLayout }) => {
  const [placedElements, setPlacedElements] = useState<PlacedElement[]>([
    { ...AVAILABLE_DECOR_ELEMENTS[0], instanceId: 'inst-1', x: 4, y: 1 }, // Poruwa
    { ...AVAILABLE_DECOR_ELEMENTS[1], instanceId: 'inst-2', x: 2, y: 1 }, // Oil Lamp Left
    { ...AVAILABLE_DECOR_ELEMENTS[1], instanceId: 'inst-3', x: 8, y: 1 }, // Oil Lamp Right
    { ...AVAILABLE_DECOR_ELEMENTS[3], instanceId: 'inst-4', x: 3, y: 3 }, // Head Table
    { ...AVAILABLE_DECOR_ELEMENTS[2], instanceId: 'inst-5', x: 2, y: 5 }, // Round Table 1
    { ...AVAILABLE_DECOR_ELEMENTS[2], instanceId: 'inst-6', x: 7, y: 5 }, // Round Table 2
    { ...AVAILABLE_DECOR_ELEMENTS[6], instanceId: 'inst-7', x: 4, y: 5 }, // Dance floor center
  ]);

  const [selectedInstanceId, setSelectedInstanceId] = useState<string | null>(null);

  // Grid dimensions
  const GRID_COLS = 11;
  const GRID_ROWS = 8;

  const handleAddElement = (element: DecorElement) => {
    const newInstance: PlacedElement = {
      ...element,
      instanceId: `inst-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      x: Math.floor(Math.random() * (GRID_COLS - element.width)),
      y: Math.floor(Math.random() * (GRID_ROWS - element.height)),
    };
    setPlacedElements([...placedElements, newInstance]);
    setSelectedInstanceId(newInstance.instanceId);
  };

  const handleRemoveElement = (instanceId: string) => {
    setPlacedElements(placedElements.filter(e => e.instanceId !== instanceId));
    if (selectedInstanceId === instanceId) setSelectedInstanceId(null);
  };

  const handleClearAll = () => {
    setPlacedElements([]);
    setSelectedInstanceId(null);
  };

  // Compute stats
  const totalSeatedGuests = placedElements.reduce((acc, curr) => {
    if (curr.id === 'el-table-10') return acc + 10;
    if (curr.id === 'el-head-table') return acc + 12;
    return acc;
  }, 0);

  const hasPoruwa = placedElements.some(e => e.id === 'el-poruwa');
  const hasDanceFloor = placedElements.some(e => e.id === 'el-dance-floor');

  const handleSaveLayout = () => {
    const summary = `3D Stage Plan: ${placedElements.length} items placed (${totalSeatedGuests} seated guests, ${hasPoruwa ? 'Royal Poruwa Stage Included' : 'Standard Stage'}, ${hasDanceFloor ? 'Dance Floor Included' : 'No Dance Floor'})`;
    onOpenInquiryWithLayout(summary);
  };

  return (
    <section id="floorplan" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0B0F14] relative border-t border-[#D4AF37]/10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-[0.25em] text-[#D4AF37] uppercase">
            Interactive Visual Atelier
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-normal text-slate-100 mt-2">
            3D Spatial & Seating Planner
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-4 font-light">
            Design your custom Sri Lanka event floorplan in real-time. Position the Royal Poruwa, brass oil lamps, head tables, and dance floors.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Elements Selector Sidebar */}
          <div className="lg:col-span-4 glass-panel p-6 rounded-3xl flex flex-col gap-4">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <h3 className="font-serif-luxury text-xl font-semibold text-slate-100 flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#D4AF37]" />
                <span>Decor Catalogue</span>
              </h3>
              <button
                onClick={handleClearAll}
                className="text-xs text-slate-400 hover:text-red-400 transition-colors flex items-center gap-1"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            <div className="flex flex-col gap-3 max-h-[460px] overflow-y-auto pr-1">
              {AVAILABLE_DECOR_ELEMENTS.map((el) => (
                <div
                  key={el.id}
                  onClick={() => handleAddElement(el)}
                  className="p-3.5 rounded-xl border border-slate-800 bg-[#13191E] hover:border-[#D4AF37]/50 hover:bg-[#182027] transition-all cursor-pointer flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{el.icon}</span>
                    <div>
                      <h4 className="text-xs font-semibold text-slate-200 group-hover:text-[#D4AF37] transition-colors">
                        {el.name}
                      </h4>
                      <p className="text-[11px] text-slate-400 font-light">{el.description}</p>
                    </div>
                  </div>
                  <button className="p-1.5 rounded-full bg-slate-800 text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-black transition-all">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Layout Summary Stats Card */}
            <div className="mt-4 p-4 rounded-2xl bg-[#080B0E] border border-[#D4AF37]/30">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37] mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Live Spatial Specs</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-300">
                <div>Seated Capacity: <strong className="text-slate-100">{totalSeatedGuests} Guests</strong></div>
                <div>Placed Items: <strong className="text-slate-100">{placedElements.length}</strong></div>
                <div>Poruwa Stage: <strong className="text-[#D4AF37]">{hasPoruwa ? 'Active' : 'None'}</strong></div>
                <div>Dance Floor: <strong className="text-[#D4AF37]">{hasDanceFloor ? 'Active' : 'None'}</strong></div>
              </div>

              <button
                onClick={handleSaveLayout}
                className="w-full mt-4 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#9A7B1C] text-black font-semibold text-xs tracking-wider uppercase hover:opacity-95 shadow-md flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Attach Plan To Inquiry</span>
              </button>
            </div>
          </div>

          {/* Canvas Floor Grid */}
          <div className="lg:col-span-8 glass-panel p-6 sm:p-8 rounded-3xl relative">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-800 text-xs text-slate-400">
              <span className="uppercase tracking-widest text-[#D4AF37] font-semibold">Interactive Ballroom Floorplan Grid</span>
              <span>Grid scale: 1 cell = 2m x 2m</span>
            </div>

            {/* Interactive Stage Canvas */}
            <div className="relative w-full aspect-[11/7] bg-[#080B0E] rounded-2xl border border-slate-800 p-2 overflow-hidden shadow-inner grid grid-cols-11 grid-rows-8 gap-1">
              {/* Background Grid Cells */}
              {Array.from({ length: GRID_COLS * GRID_ROWS }).map((_, i) => (
                <div key={i} className="border border-slate-800/40 rounded-sm hover:border-[#D4AF37]/20 transition-colors" />
              ))}

              {/* Placed Elements Rendered On Top */}
              {placedElements.map((el) => {
                const isSelected = selectedInstanceId === el.instanceId;
                return (
                  <motion.div
                    key={el.instanceId}
                    layout
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedInstanceId(el.instanceId);
                    }}
                    style={{
                      gridColumnStart: el.x + 1,
                      gridColumnEnd: `span ${el.width}`,
                      gridRowStart: el.y + 1,
                      gridRowEnd: `span ${el.height}`,
                    }}
                    className={`relative rounded-xl p-2 flex flex-col items-center justify-center cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-[#D4AF37]/25 border-2 border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.4)] z-20'
                        : 'bg-[#13191E]/90 border border-[#D4AF37]/40 hover:border-[#D4AF37] z-10'
                    }`}
                  >
                    <span className="text-xl sm:text-2xl">{el.icon}</span>
                    <span className="text-[10px] font-medium text-slate-100 text-center truncate max-w-full">
                      {el.name}
                    </span>

                    {isSelected && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemoveElement(el.instanceId);
                        }}
                        className="absolute -top-2 -right-2 p-1 rounded-full bg-red-600 text-white shadow-md hover:bg-red-700"
                        title="Remove"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
              <p>💡 Tip: Click any placed element to select or remove it from the ballroom floor.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
