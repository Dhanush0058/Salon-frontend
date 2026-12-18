import { ABOUT_STATS } from '../data/salonData';

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-28 bg-[#141414] border-t border-[#2E2E2E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Image */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-[#2E2E2E] bg-[#1C1C1C] aspect-[4/5]">
              <img
                src="/images/about-salon.jpg"
                alt="Master stylist consulting with a client at Decorous by Poorna"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#0E0E0E]/90 via-[#0E0E0E]/40 to-transparent">
                <p className="text-xs uppercase tracking-[0.2em] text-[#B3B3B3]">
                  Vivekananda Nagar Colony, Kukatpally
                </p>
                <p className="text-lg font-semibold text-white mt-1">
                  Crafted for Every Generation
                </p>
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
            </div>

            {/* 4-Stat Grid */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {ABOUT_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="p-5 rounded-xl bg-[#1C1C1C] border border-[#2E2E2E] hover:border-white/30 transition-colors duration-200"
                >
                  <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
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
