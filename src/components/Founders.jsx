const FOUNDERS = [
  {
    role: 'Founder',
    name: 'Poorna Chander',
    subtitle: 'Celebrity Hairstylist • 20+ Years Experience',
    lead: 'Behind every great hairstyle is an artist who understands the beauty of individuality.',
    image: '/images/about-salon.jpg',
    imageAlt: 'Poorna Chander — Founder of Decorous by Poorna',
    bio: [
      'Mr. Poorna Chander is a celebrity hairstylist with more than two decades of professional experience. His journey in the hairstyling industry has been driven by creativity, dedication, and a deep understanding of modern hair trends.',
      'His expertise, attention to detail, and passion for transforming looks have helped him establish Decorous by Poorna as a premium salon brand.',
    ],
    quote:
      'Every individual has a unique style. Our goal is to bring it out with confidence, creativity, and perfection.',
  },
  {
    role: 'Co-Founder',
    name: 'Deepika Poorna',
    subtitle: 'Professional Makeup Artist • 10 Years Experience',
    lead: 'Beauty, Creativity and Confidence – Bringing Out the Best in Every Woman.',
    image: '/images/service-bridal.jpg',
    imageAlt: 'Deepika Poorna — Co-Founder of Decorous by Poorna',
    bio: [
      'Behind every successful beauty brand is a vision built with passion, dedication, and creativity. At Decorous by Poorna, that vision comes from the combined efforts of its founders, Poorna Chander and Deepika Poorna, who share a passion for beauty, styling, and customer satisfaction.',
      'As the co-founder of Decorous by Poorna, she plays an important role in building the brand and delivering exceptional beauty experiences. With 10 years of professional experience as a makeup artist, she brings creativity, skill, and a deep understanding of beauty trends to the salon.',
    ],
    quote: null,
  },
];

export default function Founders() {
  return (
    <section id="founders" className="py-16 sm:py-24 lg:py-28 bg-[#0E0E0E] border-t border-[#2E2E2E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs uppercase tracking-[0.22em] text-[#B3B3B3] font-medium">
            The Visionaries
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Founder &amp; Co-Founder
          </h2>
        </div>

        {/* Left-to-Right 2-Column Founder & Co-Founder Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {FOUNDERS.map((person) => (
            <article
              key={person.name}
              className="rounded-3xl bg-[#1C1C1C] border border-[#2E2E2E] p-6 sm:p-8 lg:p-9 flex flex-col justify-between hover:border-white/30 transition-colors duration-300"
            >
              <div>
                {/* Left-aligned portrait image + Name & Role */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-5 pb-6 border-b border-[#2E2E2E]">
                  <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border border-[#2E2E2E] bg-[#141414] shrink-0">
                    <img
                      src={person.image}
                      alt={person.imageAlt}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full border border-[#2E2E2E] bg-[#141414] text-[11px] uppercase tracking-[0.18em] text-[#B3B3B3] font-medium">
                      {person.role}
                    </span>
                    <h3 className="mt-2.5 text-2xl sm:text-3xl font-bold text-white">
                      {person.name}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#B3B3B3]">
                      {person.subtitle}
                    </p>
                  </div>
                </div>

                {/* Description below image */}
                <div className="mt-6 space-y-4">
                  <p className="text-base sm:text-lg font-medium text-white leading-snug">
                    {person.lead}
                  </p>
                  {person.bio.map((paragraph, idx) => (
                    <p key={idx} className="text-sm sm:text-base text-[#B3B3B3] leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {person.quote && (
                <blockquote className="mt-6 pt-5 border-t border-[#2E2E2E] text-sm sm:text-base italic text-white/90 leading-relaxed">
                  &ldquo;{person.quote}&rdquo;
                </blockquote>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
