import { useState } from 'react';
import { X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/salonData';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="gallery" className="py-24 sm:py-28 bg-[#0E0E0E] border-t border-[#2E2E2E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="text-xs uppercase tracking-[0.22em] text-[#B3B3B3] font-medium">
              Portfolio &amp; Space
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Inside Our Studio
            </h2>
          </div>
          <p className="text-[#B3B3B3] max-w-md text-sm sm:text-base leading-relaxed">
            A glimpse into our Kukatpally salon interior, hair styling, bridal makeovers, men&apos;s
            grooming, skincare, nail artistry, and tattoo studio.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[280px] sm:auto-rows-[320px]">
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedImage(item)}
              className={`group relative rounded-2xl overflow-hidden border border-[#2E2E2E] bg-[#1C1C1C] text-left focus:outline-none focus:ring-2 focus:ring-white/60 ${item.span}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E]/90 via-[#0E0E0E]/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#B3B3B3]">
                  {item.category}
                </span>
                <p className="text-base font-semibold text-white mt-0.5">{item.title}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.title}
        >
          <div
            className="relative max-w-4xl w-full rounded-2xl overflow-hidden border border-[#2E2E2E] bg-[#141414]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#0E0E0E]/80 border border-[#2E2E2E] text-white flex items-center justify-center hover:bg-white hover:text-[#0E0E0E] transition-colors"
              aria-label="Close preview"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="w-full max-h-[78vh] object-contain bg-[#0E0E0E]"
            />
            <div className="p-4 sm:p-5 border-t border-[#2E2E2E] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#B3B3B3]">
                  {selectedImage.category}
                </p>
                <h3 className="text-base sm:text-lg font-semibold text-white">{selectedImage.title}</h3>
              </div>
              <a
                href="#booking"
                onClick={() => setSelectedImage(null)}
                className="w-full sm:w-auto text-center px-5 py-2.5 rounded-full bg-white text-[#0E0E0E] text-xs font-semibold uppercase tracking-wider hover:bg-[#E5E5E5] transition-colors"
              >
                Book Now
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
