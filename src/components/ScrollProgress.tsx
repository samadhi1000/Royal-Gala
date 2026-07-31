import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export const ScrollProgress: React.FC = () => {
  const [scrollPercentage, setScrollPercentage] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollPercentage((window.scrollY / totalHeight) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-center gap-4 pointer-events-auto">
      {/* Vertical Progress Bar */}
      <div className="w-1 h-32 bg-slate-800/80 rounded-full overflow-hidden relative border border-[#D4AF37]/30">
        <motion.div
          className="w-full bg-gradient-to-b from-[#D4AF37] to-[#E6C875] rounded-full"
          style={{ height: `${scrollPercentage}%` }}
        />
      </div>

      {/* Percentage Indicator */}
      <span className="text-[9px] font-mono tracking-widest text-[#D4AF37] opacity-80">
        {Math.round(scrollPercentage)}%
      </span>
    </div>
  );
};
