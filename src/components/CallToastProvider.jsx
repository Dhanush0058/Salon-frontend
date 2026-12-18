import { createContext, useContext, useState, useCallback, useRef } from 'react';
import { Check, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/salonData';

const CallToastContext = createContext(() => {});

export function useCallHandler() {
  return useContext(CallToastContext);
}

export function CallToastProvider({ children }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  const handleCallClick = useCallback(() => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(CONTACT_INFO.phone).catch(() => {});
    }

    setCopied(true);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      setCopied(false);
    }, 3200);
  }, []);

  return (
    <CallToastContext.Provider value={handleCallClick}>
      {children}

      {/* Sleek monochrome clipboard confirmation toast */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-4 left-4 right-4 sm:left-auto sm:right-5 sm:bottom-5 z-50 transition-all duration-300 ${
          copied
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#1C1C1C] border border-[#2E2E2E] shadow-2xl shadow-black/70 text-white">
          <div className="w-8 h-8 rounded-full bg-white text-[#0E0E0E] flex items-center justify-center shrink-0">
            <Check className="w-4 h-4" />
          </div>
          <div className="text-xs sm:text-sm">
            <p className="font-semibold text-white flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5" />
              <span>Copied {CONTACT_INFO.phone}</span>
            </p>
            <p className="text-[#B3B3B3] text-[11px]">
              Ready to paste &amp; call if your device has no dialer
            </p>
          </div>
        </div>
      </div>
    </CallToastContext.Provider>
  );
}
