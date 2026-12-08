import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

interface HeroSectionProps {
  onOrderNow: () => void;
  onOurStory: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOrderNow, onOurStory }) => {
  const { language } = useLanguage();

  const content = {
    th: {
      headline: "เวลาของทุกคนมีค่า",
      subheadline: "สัมผัสความสุขและรสชาติกาแฟคั่วสดระดับพรีเมียม สั่งล่วงหน้า รับไว ไม่ต้องรอคิว พร้อมเบเกอรี่โฮมเมดอบใหม่ทุกวัน",
      ctaOrder: "สั่งเครื่องดื่มเลย",
      ctaStory: "เรื่องราวของเรา",
      badge: "คาเฟ่สุดพรีเมียม สั่งไว ได้ทันใจ",
      hours: "เปิดให้บริการทุกวัน 07:00 - 18:00 น."
    },
    en: {
      headline: "Everyone's Time is Valuable",
      subheadline: "Experience premium freshly roasted coffee and homemade bakery crafted for your precious moments. Fast pre-ordering with zero wait time.",
      ctaOrder: "Order Now",
      ctaStory: "Our Story",
      badge: "Premium Café Experience & Instant Pickup",
      hours: "Open Daily 07:00 AM - 06:00 PM"
    },
    zh: {
      headline: "每个人的时间都很宝贵",
      subheadline: "品尝精选优质现烘咖啡与每日鲜制手作烘焙，为您珍贵时刻献上极致美味。急速预点单，免去排队烦恼。",
      ctaOrder: "立即点单",
      ctaStory: "品牌故事",
      badge: "高端咖啡体验 · 极速自取",
      hours: "每日营业 07:00 - 18:00"
    }
  };

  const t = content[language] || content.th;

  return (
    <section className="relative w-full min-h-[82vh] flex items-center justify-center bg-gradient-to-b from-[#F7F3EE] via-[#F3EDE2] to-[#ECE3D2] pt-24 pb-16 overflow-hidden">
      {/* Decorative ambient background blur orbs */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-[#D4A373]/20 rounded-full blur-3xl pointer-events-none animate-float-slow"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#1E3A8A]/10 rounded-full blur-3xl pointer-events-none animate-float-fast"></div>

      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text / CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full liquid-glass text-[#1E3A8A] font-bold text-xs sm:text-sm mb-6 shadow-sm border border-[#1E3A8A]/20">
              <span className="w-2 h-2 rounded-full bg-[#1E3A8A] animate-ping"></span>
              {t.badge}
            </div>

            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black text-[#1E1E1E] tracking-tight leading-[1.1] mb-6">
              {t.headline}
            </h1>

            <p className="text-base sm:text-xl text-[#4A4A4A] font-medium leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0">
              {t.subheadline}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-8">
              <button
                onClick={onOrderNow}
                className="w-full sm:w-auto px-8 py-4 bg-[#1E3A8A] hover:bg-[#152a6b] text-white font-extrabold text-base rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-3 group"
              >
                <span>{t.ctaOrder}</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>

              <button
                onClick={onOurStory}
                className="w-full sm:w-auto px-8 py-4 liquid-glass hover:bg-white/80 text-[#1E1E1E] font-extrabold text-base rounded-2xl shadow-md transition-all duration-300 transform hover:-translate-y-0.5 border border-stone-300/60"
              >
                {t.ctaStory}
              </button>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-3 text-sm text-stone-600 font-semibold">
              <svg className="w-5 h-5 text-[#D4A373]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{t.hours}</span>
            </div>
          </div>

          {/* Right Visual Card / Café Showcase */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md liquid-glass p-6 sm:p-8 rounded-3xl shadow-2xl relative border border-white/80">
              <div className="absolute -top-4 -right-4 bg-[#D4A373] text-white text-xs font-black px-4 py-2 rounded-full shadow-lg transform rotate-6">
                Café Amazon Inspired
              </div>

              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-inner bg-gradient-to-br from-amber-100 to-[#D4A373]/30 relative flex items-center justify-center">
                {/* Decorative illustration / badge */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-24 h-24 rounded-full bg-[#1E3A8A] flex items-center justify-center text-white shadow-xl mb-4 animate-float-slow">
                    <span className="text-4xl font-black">☕</span>
                  </div>
                  <h3 className="text-2xl font-black text-[#1E1E1E] mb-2">Porto Coffee Studio</h3>
                  <p className="text-xs text-stone-600 font-medium">
                    Artisan Roasters & Trilingual Smart Ordering Platform
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                <div className="bg-white/70 p-3 rounded-xl border border-stone-200/50">
                  <span className="block text-lg font-black text-[#1E3A8A]">100%</span>
                  <span className="text-[10px] text-stone-500 font-bold uppercase">Arabica</span>
                </div>
                <div className="bg-white/70 p-3 rounded-xl border border-stone-200/50">
                  <span className="block text-lg font-black text-[#1E3A8A]">5 Min</span>
                  <span className="text-[10px] text-stone-500 font-bold uppercase">Fast Pickup</span>
                </div>
                <div className="bg-white/70 p-3 rounded-xl border border-stone-200/50">
                  <span className="block text-lg font-black text-[#1E3A8A]">3 Lang</span>
                  <span className="text-[10px] text-stone-500 font-bold uppercase">TH / EN / ZH</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
