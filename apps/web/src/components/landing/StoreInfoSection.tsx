import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

export const StoreInfoSection: React.FC = () => {
  const { language } = useLanguage();

  const content = {
    th: {
      title: "จุดบริการรับสินค้าและเวลาทำการ",
      subtitle: "แวะมาสัมผัสความหอมกรุ่นของกาแฟสดหรือเลือกรับสินค้าที่คุณสั่งล่วงหน้าได้อย่างสะดวกสบาย",
      locationTitle: "สาขาหลัก (Flagship Store)",
      address: "สุขุมวิท 24, คลองเตย, กรุงเทพมหานคร 10110",
      hoursTitle: "เวลาเปิดให้บริการ",
      hoursValue: "เปิดทุกวัน 07:00 น. - 18:00 น. (ไม่มีวันหยุด)",
      contactTitle: "ช่องทางติดต่อ",
      phone: "02-123-4567 / 081-987-6543",
      email: "hello@portocoffee.com",
      mapButton: "เปิดแผนที่นำทาง"
    },
    en: {
      title: "Pickup Location & Operating Hours",
      subtitle: "Visit our flagship store to enjoy freshly brewed coffee or conveniently pick up your pre-ordered drinks.",
      locationTitle: "Flagship Branch",
      address: "Sukhumvit 24, Klongtoei, Bangkok 10110",
      hoursTitle: "Opening Hours",
      hoursValue: "Open Daily 07:00 AM - 06:00 PM",
      contactTitle: "Contact Information",
      phone: "+66 2 123 4567 / +66 81 987 6543",
      email: "hello@portocoffee.com",
      mapButton: "Open Map Directions"
    },
    zh: {
      title: "门店自取点与营业时间",
      subtitle: "欢迎光临我们的旗舰店，品尝现磨香浓咖啡或便捷自取您的预点饮品。",
      locationTitle: "旗舰店地址",
      address: "素坤逸 24 巷, 孔堤区, 曼谷 10110",
      hoursTitle: "营业时间",
      hoursValue: "每日营业 07:00 - 18:00 (全年无休)",
      contactTitle: "联系方式",
      phone: "+66 2 123 4567 / +66 81 987 6543",
      email: "hello@portocoffee.com",
      mapButton: "查看地图导航"
    }
  };

  const t = content[language] || content.th;

  return (
    <section className="w-full py-20 bg-gradient-to-t from-[#F7F3EE] via-[#F3EDE2] to-[#F7F3EE]">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-[#1E3A8A] font-black px-3 py-1 rounded-full bg-blue-100/60 mb-3 inline-block">
            Store Info & Pickup
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1E1E1E] tracking-tight mb-4">
            {t.title}
          </h2>
          <p className="text-base text-stone-600 font-medium">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Location */}
          <div className="liquid-glass p-8 rounded-3xl shadow-xl border border-white/80 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#1E3A8A]/10 flex items-center justify-center text-xl mb-6 text-[#1E3A8A] font-bold">
                📍
              </div>
              <h3 className="text-lg font-black text-[#1E1E1E] mb-2">{t.locationTitle}</h3>
              <p className="text-sm text-stone-600 font-medium leading-relaxed mb-6">{t.address}</p>
            </div>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-3 bg-white hover:bg-stone-50 border border-stone-200 rounded-xl text-sm font-bold text-[#1E3A8A] transition-colors shadow-sm"
            >
              <span>{t.mapButton}</span>
              <span>↗</span>
            </a>
          </div>

          {/* Card 2: Hours */}
          <div className="liquid-glass p-8 rounded-3xl shadow-xl border border-white/80 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#D4A373]/10 flex items-center justify-center text-xl mb-6 text-[#D4A373] font-bold">
                ⏰
              </div>
              <h3 className="text-lg font-black text-[#1E1E1E] mb-2">{t.hoursTitle}</h3>
              <p className="text-sm text-stone-600 font-medium leading-relaxed mb-6">{t.hoursValue}</p>
            </div>
            <div className="py-3 bg-amber-50/80 rounded-xl text-center text-xs font-bold text-amber-900 border border-amber-200/50">
              ⚡ Instant Pre-order Available 24/7
            </div>
          </div>

          {/* Card 3: Contact */}
          <div className="liquid-glass p-8 rounded-3xl shadow-xl border border-white/80 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-green-500/10 flex items-center justify-center text-xl mb-6 text-green-700 font-bold">
                📞
              </div>
              <h3 className="text-lg font-black text-[#1E1E1E] mb-2">{t.contactTitle}</h3>
              <p className="text-sm text-stone-600 font-medium leading-relaxed mb-2">{t.phone}</p>
              <p className="text-sm text-stone-600 font-medium leading-relaxed mb-6">{t.email}</p>
            </div>
            <a
              href="tel:021234567"
              className="inline-flex items-center justify-center gap-2 w-full py-3 bg-[#1E3A8A] hover:bg-[#152a6b] rounded-xl text-sm font-bold text-white transition-colors shadow-md"
            >
              <span>Call Store</span>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
