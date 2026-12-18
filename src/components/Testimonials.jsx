import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS, TESTIMONIAL_STATS } from '../data/salonData';

export default function Testimonials() {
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
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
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

        {/* 4 Client Review Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((review) => (
            <article
              key={review.name}
              className="p-7 rounded-2xl bg-[#1C1C1C] border border-[#2E2E2E] hover:border-white/30 transition-colors duration-300 flex flex-col"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-white text-white"
                    />
                  ))}
                </div>
                <Quote className="w-5 h-5 text-[#404040]" />
              </div>

              <p className="text-sm text-[#B3B3B3] leading-relaxed flex-1">
                &ldquo;{review.quote}&rdquo;
              </p>

              <div className="mt-6 pt-5 border-t border-[#2E2E2E]">
                <p className="text-sm font-semibold text-white">{review.name}</p>
                <p className="text-xs text-[#8A8A8A] mt-0.5">{review.service}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
