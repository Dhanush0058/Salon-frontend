import { Calendar, Phone, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../data/salonData';
import { useCallHandler } from './CallToastProvider';
import { InstagramIcon, FacebookIcon } from './SocialIcons';

export default function Hero() {
  const handleCallClick = useCallHandler();
  return (
    <section
      id="home"
      className="relative min-h-[calc(100svh-5rem)] flex items-center justify-center overflow-hidden bg-[#0E0E0E]"
    >
      {/* Full-bleed background video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="/images/hero-salon.jpg"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-45 scale-[1.01]"
      >
        <source src="/videos/hero-salon.mp4" type="video/mp4" />
      </video>

      {/* High-contrast monochrome dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0E0E0E]/85 via-[#0E0E0E]/65 to-[#0E0E0E]" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-28 lg:py-32 text-center">
        <h1 className="sr-only">Decorous by Poorna — Unisex Family Salon</h1>

        <div className="mx-auto w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full overflow-hidden border border-[#2E2E2E]/70 bg-[#141414]/50 opacity-70 hover:opacity-95 transition-opacity duration-300 shadow-2xl shadow-black/60">
          <img
            src="/logo.png"
            alt="Decorous by Poorna — Unisex Family Salon"
            className="w-full h-full object-cover scale-[1.03]"
          />
        </div>

        {/* Branches below logo */}
        <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 px-5 py-2 rounded-full border border-[#2E2E2E] bg-[#141414]/80 backdrop-blur-sm">
          <span className="text-xs uppercase tracking-[0.18em] text-[#8A8A8A]">
            Our Branches:
          </span>
          <span className="text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase text-white">
            Kukatpally
          </span>
          <span className="text-[#525252]" aria-hidden="true">•</span>
          <span className="text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase text-white">
            Maturusri Nagar
          </span>
        </div>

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

        {/* Social Links */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <a
            href={CONTACT_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 rounded-full border border-[#2E2E2E] bg-[#141414]/85 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white hover:text-[#0E0E0E] hover:border-white transition-all duration-200"
            aria-label="Instagram"
            title="Follow us on Instagram"
          >
            <InstagramIcon className="w-4 h-4" />
          </a>
          <a
            href={CONTACT_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 rounded-full border border-[#2E2E2E] bg-[#141414]/85 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white hover:text-[#0E0E0E] hover:border-white transition-all duration-200"
            aria-label="Facebook"
            title="Follow us on Facebook"
          >
            <FacebookIcon className="w-4 h-4" />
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
