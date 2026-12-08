import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

export const BrandStorySection: React.FC = () => {
  const { language } = useLanguage();

  const content = {
    th: {
      title: "เวลาของทุกคนมีค่า",
      subtitle: "แนวคิดเบื้องหลัง Porto Coffee ที่ออกแบบมาเพื่อให้ทุกแก้วมีความหมาย รวดเร็ว และตอบโจทย์ไลฟ์สไตล์ยุคใหม่",
      pillars: [
        {
          title: "รับไวไม่ต้องรอคิว",
          desc: "ระบบสั่งล่วงหน้าอัจฉริยะ ให้คุณสั่งเครื่องดื่มล่วงหน้าแล้วมารับที่ร้านได้ทันทีโดยไม่ต้องเสียเวลาต่อคิว",
          icon: "⚡"
        },
        {
          title: "ปรับรสชาติได้ดั่งใจ",
          desc: "ไม่ว่าจะเป็นระดับความหวาน 0-100%, ชนิดของนม, ขนาดแก้ว หรือท็อปปิ้งพิเศษ คุณสามารถเลือกสรรได้เองทุกแก้ว",
          icon: "🎯"
        },
        {
          title: "ใส่ใจทุกรายละเอียด",
          desc: "คัดสรรเมล็ดกาแฟอาราบิก้าคุณภาพสูง คั่วสดใหม่ และเบเกอรี่โฮมเมดที่อบด้วยความพิถีพิถันในทุกขั้นตอน",
          icon: "☕"
        }
      ]
    },
    en: {
      title: "Everyone's Time is Valuable",
      subtitle: "The philosophy behind Porto Coffee — engineered to make every cup meaningful, ultra-fast, and tailored for modern lives.",
      pillars: [
        {
          title: "Fast Pickup & Zero Wait",
          desc: "Smart pre-order workflow lets you order ahead and pick up instantly without wasting precious minutes in queues.",
          icon: "⚡"
        },
        {
          title: "Custom Taste Profile",
          desc: "Customize sweetness levels (0-100%), milk types, cup sizes, and extra shots precisely to your preference.",
          icon: "🎯"
        },
        {
          title: "Craft & Care in Every Cup",
          desc: "Selected finest Arabica beans, freshly roasted daily, paired with homemade bakery baked with utmost care.",
          icon: "☕"
        }
      ]
    },
    zh: {
      title: "每个人的时间都很宝贵",
      subtitle: "Porto Coffee 的核心理念——让每一杯咖啡都充满意义、快捷高效，完美契合现代快节奏生活。",
      pillars: [
        {
          title: "极速自取 免排队",
          desc: "智能预点单系统让您提前下单，到店即可直接取走，告别排队等候烦恼。",
          icon: "⚡"
        },
        {
          title: "口味随心定制",
          desc: "0-100% 甜度调节、奶品选择、杯型与加料随心搭配，每一杯都专属于您。",
          icon: "🎯"
        },
        {
          title: "匠心烘焙 精致细作",
          desc: "严选顶级阿拉比卡咖啡豆每日新鲜烘焙，搭配手工精制烘焙点心，品质始终如一。",
          icon: "☕"
        }
      ]
    }
  };

  const t = content[language] || content.th;

  return (
    <section className="w-full py-20 bg-[#F7F3EE] relative overflow-hidden">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-[#D4A373] font-black px-3 py-1 rounded-full bg-amber-100/60 mb-3 inline-block">
            Our Philosophy
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-[#1E1E1E] tracking-tight mb-4">
            {t.title}
          </h2>
          <p className="text-base sm:text-lg text-stone-600 font-medium leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* 3 Liquid Glass Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.pillars.map((pillar, index) => (
            <div 
              key={index} 
              className="liquid-glass p-8 rounded-3xl shadow-xl border border-white/80 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#1E3A8A]/10 flex items-center justify-center text-3xl mb-6 shadow-inner">
                  {pillar.icon}
                </div>
                <h3 className="text-xl font-black text-[#1E1E1E] mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm text-stone-600 font-medium leading-relaxed">
                  {pillar.desc}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-stone-200/50 flex items-center justify-between text-xs font-bold text-[#1E3A8A]">
                <span>Porto Coffee Standards</span>
                <span>→</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
