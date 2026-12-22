import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, ExternalLink } from 'lucide-react';
import { CONTACT_INFO, BRANCH_LOCATIONS } from '../data/salonData';
import { InstagramIcon, FacebookIcon } from './SocialIcons';
import { useCallHandler } from './CallToastProvider';

export default function Contact() {
  const handleCallClick = useCallHandler();
  const [activeBranchId, setActiveBranchId] = useState(BRANCH_LOCATIONS[0].id);
  const activeBranch =
    BRANCH_LOCATIONS.find((b) => b.id === activeBranchId) || BRANCH_LOCATIONS[0];
  return (
    <section id="contact" className="py-24 sm:py-28 bg-[#141414] border-t border-[#2E2E2E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.22em] text-[#B3B3B3] font-medium">
            Visit Us
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Contact &amp; Location
          </h2>
          <p className="mt-4 text-[#B3B3B3] text-sm sm:text-base">
            Conveniently located in Vivekananda Nagar Colony, Kukatpally, Hyderabad.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Details Card */}
          <div className="lg:col-span-5 rounded-3xl bg-[#1C1C1C] border border-[#2E2E2E] p-7 sm:p-9 flex flex-col justify-between">
            <div className="space-y-7">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#222222] border border-[#2E2E2E] flex items-center justify-center text-white shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#B3B3B3]">Phone</p>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    onClick={handleCallClick}
                    className="mt-1 block text-lg font-semibold text-white hover:text-[#B3B3B3] transition-colors"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#222222] border border-[#2E2E2E] flex items-center justify-center text-white shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#B3B3B3]">Email</p>
                  <a
                    href={CONTACT_INFO.emailHref}
                    className="mt-1 block text-base sm:text-lg font-semibold text-white hover:text-[#B3B3B3] transition-colors break-all"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#222222] border border-[#2E2E2E] flex items-center justify-center text-white shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs uppercase tracking-[0.16em] text-[#B3B3B3]">
                    Branches &amp; Locations
                  </p>
                  <div className="mt-2.5 space-y-3">
                    {BRANCH_LOCATIONS.map((branch) => {
                      const isSelected = branch.id === activeBranch.id;
                      return (
                        <div
                          key={branch.id}
                          onClick={() => setActiveBranchId(branch.id)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setActiveBranchId(branch.id);
                            }
                          }}
                          className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#141414] border-white/50'
                              : 'bg-[#141414]/60 border-[#2E2E2E] hover:border-white/30'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs uppercase tracking-[0.14em] font-semibold text-white">
                              {branch.label}
                            </span>
                            <a
                              href={branch.mapsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.12em] text-[#B3B3B3] hover:text-white transition-colors shrink-0"
                            >
                              <span>Directions</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                          <p className="mt-1 text-xs sm:text-sm text-[#B3B3B3] leading-relaxed">
                            {branch.address}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#222222] border border-[#2E2E2E] flex items-center justify-center text-white shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#B3B3B3]">Hours</p>
                  <p className="mt-1 text-base text-white font-medium">
                    {CONTACT_INFO.hours}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Action Buttons & Social Links */}
            <div className="mt-9 pt-7 border-t border-[#2E2E2E] space-y-5">
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={CONTACT_INFO.phoneHref}
                  onClick={handleCallClick}
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 py-3.5 px-3 sm:px-4 rounded-full bg-white text-[#0E0E0E] hover:bg-[#E5E5E5] text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>Call Now</span>
                </a>
                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 py-3.5 px-3 sm:px-4 rounded-full border border-[#2E2E2E] bg-[#222222] text-white hover:border-white/40 text-xs sm:text-sm font-medium transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-xs uppercase tracking-[0.16em] text-[#B3B3B3]">
                  Follow Us
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={CONTACT_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-[#2E2E2E] bg-[#141414] flex items-center justify-center text-white hover:bg-white hover:text-[#0E0E0E] hover:border-white transition-all duration-200"
                    aria-label="Instagram"
                    title="Follow us on Instagram"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={CONTACT_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-[#2E2E2E] bg-[#141414] flex items-center justify-center text-white hover:bg-white hover:text-[#0E0E0E] hover:border-white transition-all duration-200"
                    aria-label="Facebook"
                    title="Follow us on Facebook"
                  >
                    <FacebookIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Embedded Google Map with Branch Switcher */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-[#2E2E2E] bg-[#1C1C1C] flex flex-col min-h-[340px] sm:min-h-[420px] lg:min-h-full">
            <div className="p-3 sm:p-4 border-b border-[#2E2E2E] bg-[#141414] flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {BRANCH_LOCATIONS.map((branch) => {
                  const isSelected = branch.id === activeBranch.id;
                  return (
                    <button
                      key={branch.id}
                      type="button"
                      onClick={() => setActiveBranchId(branch.id)}
                      className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-white text-[#0E0E0E]'
                          : 'bg-[#1C1C1C] text-[#B3B3B3] border border-[#2E2E2E] hover:text-white'
                      }`}
                    >
                      {branch.shortName}
                    </button>
                  );
                })}
              </div>
              <a
                href={activeBranch.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-[#B3B3B3] hover:text-white transition-colors"
              >
                <span>Open in Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <iframe
              key={activeBranch.id}
              title={`Decorous by Poorna — ${activeBranch.shortName} Map`}
              src={activeBranch.mapsEmbedUrl}
              className="w-full flex-1 min-h-[300px] sm:min-h-[380px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
