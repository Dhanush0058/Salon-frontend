import { Calendar, Phone, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../data/salonData';
import { useCallHandler } from './CallToastProvider';

export default function Hero() {
  const handleCallClick = useCallHandler();
  return (
    <section
      id="home"
      className="relative min-h-[calc(100svh-5rem)] flex items-center justify-center overflow-hidden bg-[#0E0E0E]"
    >
      {/* Full-bleed background image */}
      <img
        src="/images/hero-salon.jpg"
        alt="Decorous by Poorna luxury unisex salon interior in Kukatpally"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-45 scale-[1.01]"
      />

      {/* High-contrast monochrome dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0E0E0E]/85 via-[#0E0E0E]/65 to-[#0E0E0E]" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-28 lg:py-32 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full border border-[#2E2E2E] bg-[#141414]/80 backdrop-blur-sm mb-6 sm:mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" />
          <span className="text-[11px] sm:text-sm font-medium tracking-[0.12em] sm:tracking-[0.16em] uppercase text-[#B3B3B3]">
            Premium Unisex Family Salon in Kukatpally
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1] sm:leading-[1.08] max-w-4xl mx-auto">
          Luxury Grooming &amp; Beauty for the Entire Family
        </h1>

        <p className="mt-6 text-base sm:text-lg text-[#B3B3B3] max-w-2xl mx-auto leading-relaxed">
          Precision hair artistry, bridal makeovers, clinical skincare, bespoke nail design, and
          fine-line tattoos—crafted under one roof in Vivekananda Nagar Colony.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#booking"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white text-[#0E0E0E] hover:bg-[#E5E5E5] active:scale-[0.98] px-8 py-4 rounded-full text-sm sm:text-base font-semibold transition-all duration-200 shadow-lg shadow-black/40"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Appointment</span>
          </a>

          <a
            href={CONTACT_INFO.phoneHref}
            onClick={handleCallClick}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 border border-[#2E2E2E] bg-[#1C1C1C]/90 hover:bg-[#222222] hover:border-white/40 text-white px-7 py-4 rounded-full text-sm sm:text-base font-medium transition-all duration-200"
          >
            <Phone className="w-4 h-4" />
            <span>Call Now</span>
          </a>

          <a
            href={CONTACT_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 border border-[#2E2E2E] bg-[#141414]/90 hover:bg-[#222222] hover:border-white/40 text-white px-7 py-4 rounded-full text-sm sm:text-base font-medium transition-all duration-200"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Bottom Badges */}
        <div className="mt-16 pt-8 border-t border-[#2E2E2E]/80 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs sm:text-sm tracking-[0.14em] uppercase text-[#B3B3B3]">
          <span className="text-white/90 font-medium">Expert Stylists</span>
          <span className="text-[#525252]" aria-hidden="true">•</span>
          <span className="text-white/90 font-medium">Premium Products</span>
          <span className="text-[#525252]" aria-hidden="true">•</span>
          <span className="text-white/90 font-medium">Hygienic Environment</span>
        </div>
      </div>
    </section>
  );
}
