import React, { useState, useRef } from 'react';
import { Sparkles, MoveHorizontal } from 'lucide-react';
import { BEFORE_AFTER_ITEMS } from '../data/content';

export const BeforeAfterShowcase: React.FC = () => {
  const [activeItemIndex, setActiveItemIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentItem = BEFORE_AFTER_ITEMS[activeItemIndex];

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 5) percentage = 5;
    if (percentage > 95) percentage = 95;
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  return (
    <section id="transformations" className="py-24 bg-[#111111] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#D4AF37]/40 bg-[#1A1A1A] text-[#D4AF37] text-xs font-semibold tracking-wider uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Dramatic Results</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-montserrat tracking-tight mb-4">
            Before & After <span className="text-[#D4AF37]">Showcase</span>
          </h2>
          <p className="text-[#EAEAEA]/80 text-base sm:text-lg font-light leading-relaxed">
            Drag the interactive slider below to reveal the royal transformation delivered by our cleaning specialists.
          </p>

          {/* Selector Tabs */}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {BEFORE_AFTER_ITEMS.map((item, index) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveItemIndex(index);
                  setSliderPosition(50);
                }}
                className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  activeItemIndex === index
                    ? 'bg-[#D4AF37] text-[#111111] shadow-lg shadow-[#D4AF37]/20 scale-105'
                    : 'bg-[#1A1A1A] text-[#EAEAEA]/80 border border-white/10 hover:border-[#D4AF37]/40'
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>

        {/* Split Image Comparison Card */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#1A1A1A] rounded-2xl p-4 sm:p-6 border border-[#D4AF37]/30 shadow-2xl shadow-black">
            
            <div
              ref={containerRef}
              onMouseDown={() => setIsDragging(true)}
              onMouseUp={() => setIsDragging(false)}
              onMouseLeave={() => setIsDragging(false)}
              onMouseMove={handleMouseMove}
              onTouchStart={() => setIsDragging(true)}
              onTouchEnd={() => setIsDragging(false)}
              onTouchMove={handleTouchMove}
              className="relative h-[380px] sm:h-[500px] rounded-xl overflow-hidden select-none cursor-ew-resize touch-none border border-white/10"
            >
              {/* After Image (Background) */}
              <img
                src={currentItem.afterImage}
                alt={`${currentItem.title} After`}
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />

              {/* After Label Badge */}
              <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md text-[#D4AF37] font-bold text-xs uppercase tracking-wider px-3 py-1.5 rounded-lg border border-[#D4AF37]/40 z-10">
                After: Royal Clean
              </div>

              {/* Before Image (Clipped Overlay) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${sliderPosition}%` }}
              >
                <img
                  src={currentItem.beforeImage}
                  alt={`${currentItem.title} Before`}
                  className="absolute inset-0 w-full h-full object-cover max-w-none"
                  style={{ width: containerRef.current ? `${containerRef.current.offsetWidth}px` : '100%' }}
                  referrerPolicy="no-referrer"
                />
                
                {/* Before Label Badge */}
                <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md text-white/80 font-bold text-xs uppercase tracking-wider px-3 py-1.5 rounded-lg border border-white/20 z-10">
                  Before
                </div>
              </div>

              {/* Vertical Slider Handle Line */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-[#D4AF37] shadow-[0_0_15px_#D4AF37] z-20 cursor-ew-resize"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#111111] border-2 border-[#D4AF37] text-[#D4AF37] flex items-center justify-center shadow-2xl">
                  <MoveHorizontal className="w-5 h-5" />
                </div>
              </div>

            </div>

            {/* Transformation Info Footer */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
              <div>
                <span className="text-xs text-[#D4AF37] font-bold tracking-wider uppercase">
                  {currentItem.category} Transformation
                </span>
                <h3 className="text-xl font-bold text-white font-montserrat">{currentItem.title}</h3>
                <p className="text-sm text-[#EAEAEA]/80">{currentItem.description}</p>
              </div>
              <div className="text-xs text-white/50 bg-[#222222] px-3 py-1.5 rounded-lg border border-white/5">
                👈 Drag slider to compare
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
