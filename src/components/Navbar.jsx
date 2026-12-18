import { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { CONTACT_INFO, NAV_LINKS } from '../data/salonData';
import { useCallHandler } from './CallToastProvider';

export default function Navbar() {
  const handleCallClick = useCallHandler();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0E0E0E]/95 backdrop-blur-md border-b border-[#2E2E2E] shadow-lg shadow-black/40'
          : 'bg-[#0E0E0E]/85 backdrop-blur-sm border-b border-[#2E2E2E]/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Circular Logo & Brand */}
          <a
            href="#home"
            className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none min-w-0"
            aria-label="Decorous by Poorna Home"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border border-[#2E2E2E] bg-[#141414] shrink-0 transition-transform duration-300 group-hover:scale-105">
              <img
                src="/logo.png"
                alt="Decorous by Poorna Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-sm sm:text-lg font-bold tracking-tight text-white leading-none truncate">
                DECOROUS
              </span>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#B3B3B3] mt-1">
                by Poorna
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#B3B3B3] hover:text-white transition-colors duration-200 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-white after:transition-all after:duration-200 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
              href={CONTACT_INFO.phoneHref}
              onClick={handleCallClick}
              className="inline-flex items-center gap-1.5 sm:gap-2 bg-white text-[#0E0E0E] hover:bg-[#E5E5E5] active:scale-[0.98] px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 shadow-sm"
            >
              <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Call Now</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-lg border border-[#2E2E2E] bg-[#1C1C1C] text-white hover:bg-[#222222] transition-colors"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#2E2E2E] bg-[#141414]">
          <nav className="px-4 py-5 flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-3 rounded-lg text-base font-medium text-[#B3B3B3] hover:text-white hover:bg-[#1C1C1C] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#booking"
              onClick={() => setMobileOpen(false)}
              className="mt-3 text-center px-4 py-3 rounded-lg border border-[#2E2E2E] bg-[#1C1C1C] text-white text-sm font-semibold hover:bg-[#222222] transition-colors"
            >
              Book Appointment
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
