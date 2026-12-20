import { useState, useEffect, useCallback } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, PenLine, ExternalLink, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS, SERVICES, CONTACT_INFO } from '../data/salonData';

const RATING_BREAKDOWN = [
  { stars: 5, percent: 92 },
  { stars: 4, percent: 6 },
  { stars: 3, percent: 2 },
  { stars: 2, percent: 0 },
  { stars: 1, percent: 0 },
];

export default function Testimonials() {
  const [reviews, setReviews] = useState(TESTIMONIALS);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [newReview, setNewReview] = useState({
    name: '',
    service: SERVICES[0].title,
    rating: 5,
    quote: '',
  });
  const [formError, setFormError] = useState('');

  const total = reviews.length;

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

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!newReview.name.trim() || !newReview.quote.trim()) {
      setFormError('Please enter your name and review.');
      return;
    }

    const created = {
      name: newReview.name.trim(),
      service: newReview.service,
      rating: newReview.rating,
      quote: newReview.quote.trim(),
    };

    setReviews((prev) => [created, ...prev]);
    setActiveIndex(0);
    setFormError('');
    setReviewSubmitted(true);
    setNewReview({
      name: '',
      service: SERVICES[0].title,
      rating: 5,
      quote: '',
    });

    setTimeout(() => {
      setShowReviewForm(false);
      setReviewSubmitted(false);
    }, 2200);
  };

  return (
    <section
      id="testimonials"
      className="py-16 sm:py-24 lg:py-28 bg-[#141414] border-t border-[#2E2E2E]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <span className="text-xs uppercase tracking-[0.22em] text-[#B3B3B3] font-medium">
            Client Stories
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Trusted by Kukatpally Families
          </h2>
        </div>

        {/* Review & Rating Summary System */}
        <div className="max-w-4xl mx-auto mb-12 rounded-3xl bg-[#1C1C1C] border border-[#2E2E2E] p-6 sm:p-8">
          <div className="grid md:grid-cols-12 gap-6 sm:gap-8 items-center">
            {/* Overall Score */}
            <div className="md:col-span-4 text-center md:text-left md:border-r md:border-[#2E2E2E] md:pr-6">
              <div className="inline-flex items-baseline gap-1.5">
                <span className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
                  4.9
                </span>
                <span className="text-sm text-[#8A8A8A]">/ 5.0</span>
              </div>
              <div className="mt-2 flex items-center justify-center md:justify-start gap-1">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-white text-white" />
                ))}
              </div>
              <p className="mt-2.5 text-xs uppercase tracking-[0.14em] text-[#B3B3B3]">
                Verified Client Rating
              </p>
              <p className="mt-1 text-xs text-[#8A8A8A]">
                Decorous by Poorna • Kukatpally
              </p>
            </div>

            {/* Star Distribution Bars */}
            <div className="md:col-span-5 space-y-2">
              {RATING_BREAKDOWN.map((row) => (
                <div key={row.stars} className="flex items-center gap-3 text-xs">
                  <span className="w-8 text-[#B3B3B3] font-medium shrink-0">
                    {row.stars}★
                  </span>
                  <div className="flex-1 h-2 rounded-full bg-[#141414] overflow-hidden border border-[#2E2E2E]">
                    <div
                      className="h-full bg-white rounded-full transition-all duration-500"
                      style={{ width: `${row.percent}%` }}
                    />
                  </div>
                  <span className="w-9 text-right text-[#8A8A8A] tabular-nums">
                    {row.percent}%
                  </span>
                </div>
              ))}
            </div>

            {/* Review Actions */}
            <div className="md:col-span-3 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => setShowReviewForm((prev) => !prev)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white text-[#0E0E0E] hover:bg-[#E5E5E5] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <PenLine className="w-4 h-4" />
                <span>{showReviewForm ? 'Close Form' : 'Write a Review'}</span>
              </button>
              <a
                href={CONTACT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full border border-[#2E2E2E] bg-[#141414] text-[#B3B3B3] hover:text-white hover:border-white/40 text-xs font-medium transition-colors"
              >
                <span>Google Reviews</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Inline Write-a-Review Form */}
          {showReviewForm && (
            <div className="mt-6 pt-6 border-t border-[#2E2E2E]">
              {reviewSubmitted ? (
                <div className="py-4 flex items-center justify-center gap-2.5 text-sm text-white">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Thank you! Your review has been added below.</span>
                </div>
              ) : (
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-3 gap-4">
                    <input
                      type="text"
                      placeholder="Your Name *"
                      value={newReview.name}
                      onChange={(e) => {
                        setNewReview((prev) => ({ ...prev, name: e.target.value }));
                        setFormError('');
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-[#141414] border border-[#2E2E2E] text-white placeholder-[#6B6B6B] text-sm focus:outline-none focus:border-white"
                    />
                    <select
                      value={newReview.service}
                      onChange={(e) =>
                        setNewReview((prev) => ({ ...prev, service: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded-xl bg-[#141414] border border-[#2E2E2E] text-white text-sm focus:outline-none focus:border-white"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                    <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#141414] border border-[#2E2E2E]">
                      <span className="text-xs text-[#B3B3B3]">Rating</span>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() =>
                              setNewReview((prev) => ({ ...prev, rating: star }))
                            }
                            aria-label={`Rate ${star} stars`}
                            className="p-0.5 cursor-pointer"
                          >
                            <Star
                              className={`w-4 h-4 ${
                                star <= newReview.rating
                                  ? 'fill-white text-white'
                                  : 'text-[#404040]'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <textarea
                    rows={2}
                    placeholder="Share your experience at Decorous by Poorna *"
                    value={newReview.quote}
                    onChange={(e) => {
                      setNewReview((prev) => ({ ...prev, quote: e.target.value }));
                      setFormError('');
                    }}
                    className="w-full px-4 py-3 rounded-xl bg-[#141414] border border-[#2E2E2E] text-white placeholder-[#6B6B6B] text-sm focus:outline-none focus:border-white resize-none"
                  />

                  {formError && <p className="text-xs text-white">{formError}</p>}

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-full bg-white text-[#0E0E0E] text-xs font-semibold uppercase tracking-wider hover:bg-[#E5E5E5] transition-colors cursor-pointer"
                    >
                      Post Review
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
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
              {reviews.map((review, index) => {
                const isActive = index === activeIndex;
                return (
                  <article
                    key={`${review.name}-${index}`}
                    className={`w-full shrink-0 p-6 sm:p-10 md:p-12 flex flex-col justify-between transition-opacity duration-700 ${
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

                    <p className="text-base sm:text-xl text-white/95 leading-relaxed font-normal min-h-[110px] sm:min-h-[96px] flex items-center">
                      &ldquo;{review.quote}&rdquo;
                    </p>

                    <div className="mt-8 pt-6 border-t border-[#2E2E2E]">
                      <p className="text-base font-semibold text-white">
                        {review.name}
                      </p>
                      <p className="text-xs uppercase tracking-[0.14em] text-[#8A8A8A] mt-1">
                        {review.service}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Slider Controls & Dots */}
          <div className="mt-6 flex items-center justify-between px-1">
            <div className="flex items-center gap-2" role="tablist" aria-label="Review slides">
              {reviews.map((review, idx) => (
                <button
                  key={`${review.name}-${idx}`}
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
