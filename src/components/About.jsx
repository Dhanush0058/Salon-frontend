import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { ABOUT_STATS } from '../data/salonData';

const ABOUT_SLIDES = [
  {
    image: '/images/og-salon-1.jpg',
    imagePosition: 'object-top',
    alt: 'Decorous by Poorna Kukatpally main styling floor with illuminated mirrors',
    eyebrow: 'Vivekananda Nagar Colony, Kukatpally',
    title: 'Crafted for Every Generation',
  },
  {
    image: '/images/branch-2.jpg',
    imagePosition: 'object-center',
    alt: 'Decorous by Poorna Unisex Family Salon — Maturusri Nagar branch storefront',
    eyebrow: 'Maturusri Nagar Branch • Decorous by Poorna',
    title: 'Unisex Family Salon',
  },
];

export default function About() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const total = ABOUT_SLIDES.length;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(goNext, 5000);
    return () => clearInterval(timer);
  }, [isPaused, goNext]);

  return (
    <section id="about" className="py-16 sm:py-24 lg:py-28 bg-[#141414] border-t border-[#2E2E2E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Editorial Sliding Image Card (Branch 1 & Branch 2) */}
          <div
            className="lg:col-span-5"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
          >
            <div className="relative rounded-2xl overflow-hidden border border-[#2E2E2E] bg-[#1C1C1C] aspect-[4/5]">
              {/* Subtle auto-slide progress bar */}
              <div className="absolute top-0 inset-x-0 z-20 h-[2px] bg-[#2E2E2E]/80">
                <div
                  key={`${activeIndex}-${isPaused ? 'paused' : 'playing'}`}
                  className="h-full bg-white/80 origin-left"
                  style={{
                    animation: isPaused ? 'none' : 'reviewProgress 5s linear forwards',
                    width: isPaused ? '100%' : undefined,
                    opacity: isPaused ? 0.35 : 1,
                  }}
                />
              </div>

              {/* Sliding Track */}
              <div
                className="flex h-full transition-transform duration-700 ease-out"
                style={{ transform: `translateX(-${activeIndex * 100}%)` }}
              >
                {ABOUT_SLIDES.map((slide) => (
                  <div key={slide.title} className="relative w-full h-full shrink-0">
                    <img
                      src={slide.image}
                      alt={slide.alt}
                      className={`w-full h-full object-cover ${slide.imagePosition || 'object-center'}`}
                      loading="lazy"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#0E0E0E]/95 via-[#0E0E0E]/55 to-transparent">
                      <p className="text-xs uppercase tracking-[0.2em] text-[#B3B3B3]">
                        {slide.eyebrow}
                      </p>
                      <p className="text-lg font-semibold text-white mt-1">
                        {slide.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Slider Controls & Dots */}
            <div className="mt-4 flex items-center justify-between px-1">
              <div className="flex items-center gap-2" role="tablist" aria-label="Studio slides">
                {ABOUT_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.title}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`Show ${slide.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeIndex
                        ? 'w-8 bg-white'
                        : 'w-2 bg-[#2E2E2E] hover:bg-[#525252]'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous studio image"
                  className="w-9 h-9 rounded-full border border-[#2E2E2E] bg-[#1C1C1C] text-white flex items-center justify-center hover:bg-white hover:text-[#0E0E0E] hover:border-white transition-all duration-200 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next studio image"
                  className="w-9 h-9 rounded-full border border-[#2E2E2E] bg-[#1C1C1C] text-white flex items-center justify-center hover:bg-white hover:text-[#0E0E0E] hover:border-white transition-all duration-200 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Story & 4-Stat Grid */}
          <div className="lg:col-span-7">
            <span className="text-xs uppercase tracking-[0.22em] text-[#B3B3B3] font-medium">
              Our Story
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Where Timeless Craft Meets Modern Luxury
            </h2>

            <p className="mt-5 text-[#B3B3B3] text-base sm:text-lg leading-relaxed">
              <span className="text-white font-medium">Decorous by Poorna</span> brings
              editorial-grade hair, beauty, bridal makeup, skincare, and grooming to the entire
              family—combining international formulations, hospital-grade hygiene, and personalized
              consultations.
            </p>

            {/* Highlighted Branches */}
            <div className="mt-7 grid sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setActiveIndex(0)}
                className={`text-left p-5 rounded-2xl border transition-all duration-200 cursor-pointer ${
                  activeIndex === 0
                    ? 'bg-[#1C1C1C] border-white/60'
                    : 'bg-[#1C1C1C]/70 border-[#2E2E2E] hover:border-white/30'
                }`}
              >
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#B3B3B3]">
                  <MapPin className="w-3.5 h-3.5 text-white" />
                  <span>Branch 01</span>
                </div>
                <h3 className="mt-2 text-base font-semibold text-white">Kukatpally</h3>
                <p className="mt-1 text-xs sm:text-sm text-[#B3B3B3] leading-relaxed">
                  Our flagship studio in Vivekananda Nagar Colony—crafted for all-day family
                  grooming &amp; makeovers.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setActiveIndex(1)}
                className={`text-left p-5 rounded-2xl border transition-all duration-200 cursor-pointer ${
                  activeIndex === 1
                    ? 'bg-[#1C1C1C] border-white/60'
                    : 'bg-[#1C1C1C]/70 border-[#2E2E2E] hover:border-white/30'
                }`}
              >
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#B3B3B3]">
                  <MapPin className="w-3.5 h-3.5 text-white" />
                  <span>Branch 02</span>
                </div>
                <h3 className="mt-2 text-base font-semibold text-white">Maturusri Nagar</h3>
                <p className="mt-1 text-xs sm:text-sm text-[#B3B3B3] leading-relaxed">
                  Bringing our signature stylists, modern interiors, and full salon suite closer to
                  Maturusri Nagar &amp; Miyapur.
                </p>
              </button>
            </div>

            {/* 4-Stat Grid */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {ABOUT_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 sm:p-5 rounded-xl bg-[#1C1C1C] border border-[#2E2E2E] hover:border-white/30 transition-colors duration-200"
                >
                  <div className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs sm:text-sm text-[#B3B3B3] font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
