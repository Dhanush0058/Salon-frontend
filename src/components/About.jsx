import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ABOUT_STATS } from '../data/salonData';

const ABOUT_SLIDES = [
  {
    image: '/images/about-salon.jpg',
    alt: 'Master stylist consulting with a client at Decorous by Poorna',
    eyebrow: 'Vivekananda Nagar Colony, Kukatpally',
    title: 'Crafted for Every Generation',
  },
  {
    image: '/images/branch-2.jpg',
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
                      className="w-full h-full object-cover"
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

            <div className="mt-6 space-y-4 text-[#B3B3B3] text-base sm:text-lg leading-relaxed">
              <p>
                Founded with a vision to bring editorial-grade grooming and beauty to Kukatpally,
                <span className="text-white font-medium"> Decorous by Poorna </span>
                is a sanctuary designed for the entire family. From precision haircuts and restorative
                hair rituals to luminous bridal makeovers, clinical facials, bespoke nail art, and
                fine-line tattoos, every service is delivered with unhurried attention.
              </p>
              <p>
                Our studio combines international salon formulations, hospital-grade hygiene, and
                personalized consultations—ensuring every man, woman, and child leaves feeling
                confident and refreshed.
              </p>
              <p>
                Expanding our commitment to accessible luxury, our{' '}
                <span className="text-white font-medium">Maturusri Nagar branch</span> brings the
                same signature craftsmanship, modern interiors, expert stylists, and full suite of
                hair, beauty, bridal, nail, and grooming services closer to families in and around
                Maturusri Nagar and Miyapur.
              </p>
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
