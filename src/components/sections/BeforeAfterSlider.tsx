'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Sparkles, SlidersHorizontal } from 'lucide-react';

export function BeforeAfterSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <section className="py-16 bg-neutral-100 dark:bg-neutral-800/60 border-y border-neutral-200 dark:border-neutral-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary dark:text-primary-light text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Concept Demo</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-neutral-900 dark:text-white">
            See The Oakline Transformation
          </h2>
          <p className="mt-3 text-base text-neutral-600 dark:text-neutral-300">
            Drag the slider below to compare a concept before-and-after landscape redesign.
          </p>
        </div>

        {/* Interactive Comparison Container */}
        <div className="relative max-w-4xl mx-auto aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl border border-neutral-200 dark:border-neutral-700 select-none">
          {/* After Image (Full Background) */}
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1600&q=80"
              alt="Sample Landscape Redesign After"
              fill
              className="object-cover"
              sizes="(max-width: 1200px) 100vw, 1200px"
              priority
            />
            <div className="absolute bottom-4 right-4 bg-emerald-600/90 text-white font-bold text-xs uppercase px-3 py-1.5 rounded-md shadow-md backdrop-blur-sm">
              After (Concept Redesign)
            </div>
          </div>

          {/* Before Image (Clipped) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
          >
            <Image
              src="https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?auto=format&fit=crop&w=1600&q=80"
              alt="Sample Landscape Redesign Before"
              fill
              className="object-cover"
              sizes="(max-width: 1200px) 100vw, 1200px"
              priority
            />
            <div className="absolute bottom-4 left-4 bg-neutral-900/80 text-white font-bold text-xs uppercase px-3 py-1.5 rounded-md shadow-md backdrop-blur-sm">
              Before (Existing Lawn)
            </div>
          </div>

          {/* Slider Divider Line */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] z-20 pointer-events-none"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white dark:bg-neutral-900 shadow-xl border-2 border-primary flex items-center justify-center text-primary dark:text-primary-light">
              <SlidersHorizontal className="w-5 h-5" />
            </div>
          </div>

          {/* Invisible Drag Range Input */}
          <input
            type="range"
            min="0"
            max="100"
            value={sliderPosition}
            onChange={handleSliderChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
            aria-label="Before and after comparison slider"
          />
        </div>
      </div>
    </section>
  );
}