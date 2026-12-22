import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/salonData';

export default function Services({ onSelectService }) {
  return (
    <section id="services" className="py-24 sm:py-28 bg-[#0E0E0E] border-t border-[#2E2E2E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="text-xs uppercase tracking-[0.22em] text-[#B3B3B3] font-medium">
              Our Expertise
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Signature Services
            </h2>
          </div>
          <p className="text-[#B3B3B3] max-w-md text-sm sm:text-base leading-relaxed">
            Hair, beauty, bridal makeup, skincare, and pedicure &amp; manicure—curated for men,
            women, and children with uncompromising hygiene and skill.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group rounded-2xl bg-[#1C1C1C] border border-[#2E2E2E] hover:border-white/40 overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#141414]">
                <img
                  src={service.image}
                  alt={service.title}
                  className={`w-full h-full object-cover ${service.imagePosition || 'object-center'} transition-transform duration-500 group-hover:scale-105`}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C]/75 via-transparent to-transparent opacity-60" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] uppercase tracking-[0.14em] font-medium bg-[#0E0E0E]/80 text-white border border-[#2E2E2E]">
                  {service.category}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg font-semibold text-white group-hover:text-white transition-colors">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#B3B3B3] leading-relaxed flex-1">
                  {service.description}
                </p>

                <a
                  href="#booking"
                  onClick={() => onSelectService(service.title)}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-semibold text-white hover:text-[#B3B3B3] transition-colors"
                >
                  <span>Book Service</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
