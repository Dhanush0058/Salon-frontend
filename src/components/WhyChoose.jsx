import {
  Scissors,
  Sparkles,
  ShieldCheck,
  MessageSquareHeart,
  SlidersHorizontal,
  Users,
} from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/salonData';

const ICON_MAP = {
  Scissors,
  Sparkles,
  ShieldCheck,
  MessageSquareHeart,
  SlidersHorizontal,
  Users,
};

export default function WhyChoose() {
  return (
    <section className="py-24 sm:py-28 bg-[#141414] border-t border-[#2E2E2E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.22em] text-[#B3B3B3] font-medium">
            The Decorous Standard
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Why Choose Decorous
          </h2>
          <p className="mt-4 text-[#B3B3B3] text-sm sm:text-base leading-relaxed">
            Every detail—from sterilized tools to bespoke consultations—is engineered for
            comfort, precision, and lasting results.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Sparkles;
            return (
              <div
                key={item.title}
                className="group p-7 rounded-2xl bg-[#1C1C1C] border border-[#2E2E2E] hover:border-white/40 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#222222] border border-[#2E2E2E] flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#0E0E0E] transition-colors duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono text-[#6B6B6B]">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2.5 text-sm text-[#B3B3B3] leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
