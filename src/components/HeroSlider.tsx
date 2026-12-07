import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, Bell } from 'lucide-react';
import { HERO_SLIDES } from '../data/collegeData';
import type { PageId } from '../types/college';

interface HeroSliderProps {
  onNavigate: (pageId: PageId) => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ onNavigate }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isPaused || prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const activeSlide = HERO_SLIDES[currentIndex];

  return (
    <section
      aria-label="Balurghat College campus showcase"
      className="relative w-full min-h-[460px] sm:h-[520px] lg:h-[560px] overflow-hidden bg-[#102F70] flex items-center"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slides with smooth opacity fade */}
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          aria-hidden={idx !== currentIndex}
          className={`absolute inset-0 transition-opacity duration-700 ease-out ${
            idx === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.alt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          {/* Measured gradient scrim for WCAG AA+ contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#102F70]/92 via-[#102F70]/65 to-[#102F70]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#102F70]/90 via-transparent to-[#102F70]/25" />
        </div>
      ))}

      {/* Foreground Hero Content */}
      <div className="relative z-20 max-w-[1400px] w-full mx-auto px-14 sm:px-20 lg:px-24 pt-10 pb-16 sm:py-12 flex items-center">
        <div className="max-w-2xl text-white">
          <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#7CD6FA] mb-2">
            {activeSlide.eyebrow}
          </p>
          <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white">
            {activeSlide.title}
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-white/90 leading-relaxed max-w-xl">
            {activeSlide.subtitle}
          </p>

          <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate(activeSlide.primaryCtaPage)}
              className="bg-college-gradient hover:brightness-110 text-white font-semibold text-xs sm:text-sm px-4 sm:px-5 py-2.5 sm:py-3 rounded-md shadow-md inline-flex items-center gap-2 transition-all cursor-pointer border border-white/20"
            >
              <span>{activeSlide.primaryCtaLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('notices')}
              className="bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white font-semibold text-xs sm:text-sm px-4 sm:px-5 py-2.5 sm:py-3 rounded-md border border-white/35 inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Bell className="w-4 h-4" aria-hidden="true" />
              <span>Latest Notices</span>
            </button>
          </div>
        </div>
      </div>

      {/* Previous / Next Controls */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous slide"
        className="absolute left-2.5 sm:left-5 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#102F70]/80 hover:bg-[#078DBD] text-white border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={handleNext}
        aria-label="Next slide"
        className="absolute right-2.5 sm:right-5 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#102F70]/80 hover:bg-[#078DBD] text-white border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" aria-hidden="true" />
      </button>

      {/* Slide Indicator Controls */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5 bg-[#102F70]/65 px-3 py-1.5 rounded-full border border-white/20">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setCurrentIndex(idx)}
            aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
            aria-current={idx === currentIndex ? 'true' : undefined}
            className={`h-2.5 rounded-full transition-all cursor-pointer ${
              idx === currentIndex ? 'w-7 bg-[#5CC8F0]' : 'w-2.5 bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </section>
  );
};
