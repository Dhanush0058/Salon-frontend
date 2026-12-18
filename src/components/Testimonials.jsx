import { useState, useEffect, useCallback } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS, TESTIMONIAL_STATS } from '../data/salonData';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const total = TESTIMONIALS.length;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(goNext, 5500);
    return () => clearInterval(timer);
  }, [isPaused, goNext]);

  return (
    <section
      id="testimonials"
      className="py-24 sm:py-28 bg-[#141414] border-t border-[#2E2E2E]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-[0.22em] text-[#B3B3B3] font-medium">
            Client Stories
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Trusted by Kukatpally Families
          </h2>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-14">
          {TESTIMONIAL_STATS.map((stat) => (
            <div
              key={stat.label}
              className="p-6 rounded-2xl bg-[#1C1C1C] border border-[#2E2E2E] text-center"
            >
              <div className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                {stat.value}
              </div>
              <div className="mt-1.5 text-xs sm:text-sm uppercase tracking-[0.16em] text-[#B3B3B3]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* One-by-One Animated Review Slider */}
        <div
          className="max-w-3xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          <div className="overflow-hidden rounded-3xl border border-[#2E2E2E] bg-[#1C1C1C] shadow-2xl shadow-black/40 relative">
            {/* Subtle reading progress indicator */}
            <div className="h-[2px] w-full bg-[#2E2E2E]">
              <div
                key={`${activeIndex}-${isPaused ? 'paused' : 'playing'}`}
                className="h-full bg-white/80 origin-left"
                style={{
                  animation: isPaused ? 'none' : 'reviewProgress 5.5s linear forwards',
                  width: isPaused ? '100%' : undefined,
                  opacity: isPaused ? 0.35 : 1,
                }}
              />
            </div>
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {TESTIMONIALS.map((review, index) => {
                const isActive = index === activeIndex;
                return (
                  <article
                    key={review.name}
                    className={`w-full shrink-0 p-8 sm:p-12 flex flex-col justify-between transition-opacity duration-700 ${
                      isActive ? 'opacity-100' : 'opacity-40'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-6">
                      <div
                        className="flex items-center gap-1.5"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: review.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="w-4 h-4 fill-white text-white"
                          />
                        ))}
                      </div>
                      <Quote className="w-7 h-7 text-[#404040]" />
                    </div>

                    <p className="text-lg sm:text-xl text-white/95 leading-relaxed font-normal min-h-[96px] flex items-center">
                      &ldquo;{review.quote}&rdquo;
                    </p>

                    <div className="mt-8 pt-6 border-t border-[#2E2E2E] flex items-center justify-between">
                      <div>
                        <p className="text-base font-semibold text-white">
                          {review.name}
                        </p>
                        <p className="text-xs uppercase tracking-[0.14em] text-[#8A8A8A] mt-1">
                          {review.service}
                        </p>
                      </div>
                      <span className="text-xs font-mono text-[#6B6B6B]">
                        0{index + 1} / 0{total}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Slider Controls & Dots */}
          <div className="mt-6 flex items-center justify-between px-1">
            <div className="flex items-center gap-2" role="tablist" aria-label="Review slides">
              {TESTIMONIALS.map((review, idx) => (
                <button
                  key={review.name}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Show review by ${review.name}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeIndex
                      ? 'w-8 bg-white'
                      : 'w-2 bg-[#2E2E2E] hover:bg-[#525252]'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous review"
                className="w-10 h-10 rounded-full border border-[#2E2E2E] bg-[#1C1C1C] text-white flex items-center justify-center hover:bg-white hover:text-[#0E0E0E] hover:border-white transition-all duration-200 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next review"
                className="w-10 h-10 rounded-full border border-[#2E2E2E] bg-[#1C1C1C] text-white flex items-center justify-center hover:bg-white hover:text-[#0E0E0E] hover:border-white transition-all duration-200 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
