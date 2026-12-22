import { CONTACT_INFO, NAV_LINKS, SERVICES } from '../data/salonData';
import { InstagramIcon, FacebookIcon } from './SocialIcons';
import { useCallHandler } from './CallToastProvider';

export default function Footer() {
  const handleCallClick = useCallHandler();
  return (
    <footer className="bg-[#0E0E0E] border-t border-[#2E2E2E] pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#2E2E2E]">
          {/* Brand Logo & Tagline */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#home" className="inline-flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-full overflow-hidden border border-[#2E2E2E] bg-[#141414] shrink-0">
                <img
                  src="/logo.png"
                  alt="Decorous by Poorna Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-lg font-bold text-white tracking-tight">
                  Decorous by Poorna
                </p>
                <p className="text-xs uppercase tracking-[0.18em] text-[#B3B3B3]">
                  Unisex Family Salon
                </p>
              </div>
            </a>
            <p className="text-sm text-[#B3B3B3] leading-relaxed max-w-sm">
              {CONTACT_INFO.tagline}. Luxury grooming, beauty, bridal artistry, and skincare in
              Kukatpally &amp; Maturusri Nagar, Hyderabad.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#B3B3B3] hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services List */}
          <div className="lg:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-white mb-4">
              Services
            </h3>
            <ul className="space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-sm text-[#B3B3B3] hover:text-white transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-white mb-4">
              Contact Info
            </h3>
            <ul className="space-y-3 text-sm text-[#B3B3B3]">
              <li>
                <span className="block text-xs uppercase tracking-wider text-[#6B6B6B]">
                  Phone
                </span>
                <a href={CONTACT_INFO.phoneHref} onClick={handleCallClick} className="text-white hover:underline">
                  {CONTACT_INFO.phone}
                </a>
              </li>
              <li>
                <span className="block text-xs uppercase tracking-wider text-[#6B6B6B]">
                  Email
                </span>
                <a href={CONTACT_INFO.emailHref} className="text-white hover:underline break-all">
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li>
                <span className="block text-xs uppercase tracking-wider text-[#6B6B6B]">
                  Location
                </span>
                <span>{CONTACT_INFO.address}</span>
              </li>
              <li>
                <span className="block text-xs uppercase tracking-wider text-[#6B6B6B]">
                  Hours
                </span>
                <span>{CONTACT_INFO.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8A8A8A]">
          <p>© 2026 Decorous by Poorna. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-[#2E2E2E] bg-[#141414] flex items-center justify-center text-[#B3B3B3] hover:text-[#0E0E0E] hover:bg-white hover:border-white transition-all duration-200"
              aria-label="Instagram"
              title="Instagram"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
            <a
              href={CONTACT_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-[#2E2E2E] bg-[#141414] flex items-center justify-center text-[#B3B3B3] hover:text-[#0E0E0E] hover:bg-white hover:border-white transition-all duration-200"
              aria-label="Facebook"
              title="Facebook"
            >
              <FacebookIcon className="w-4 h-4" />
            </a>
            <a
              href={CONTACT_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Google Maps
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
