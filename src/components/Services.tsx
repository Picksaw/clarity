import React, { useState } from 'react';
import { CLINIC_CONFIG } from '../config/clinicConfig';
import { ArrowLeft, Plus } from 'lucide-react';

interface ServicesProps {
  onNavigate?: (targetId: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onNavigate }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const services = [
    {
      num: '۰۱',
      numEn: '01',
      name: CLINIC_CONFIG.SERVICE_01_NAME,
      desc: CLINIC_CONFIG.SERVICE_01_DESCRIPTION,
      tag: 'سفارشی و متمرکز',
    },
    {
      num: '۰۲',
      numEn: '02',
      name: CLINIC_CONFIG.SERVICE_02_NAME,
      desc: CLINIC_CONFIG.SERVICE_02_DESCRIPTION,
      tag: 'احیا و طراوت',
    },
    {
      num: '۰۳',
      numEn: '03',
      name: CLINIC_CONFIG.SERVICE_03_NAME,
      desc: CLINIC_CONFIG.SERVICE_03_DESCRIPTION,
      tag: 'هماهنگی و تقارن',
    },
    {
      num: '۰۴',
      numEn: '04',
      name: CLINIC_CONFIG.SERVICE_04_NAME,
      desc: CLINIC_CONFIG.SERVICE_04_DESCRIPTION,
      tag: 'سلامت پایدار',
    },
    {
      num: '۰۵',
      numEn: '05',
      name: CLINIC_CONFIG.SERVICE_05_NAME,
      desc: CLINIC_CONFIG.SERVICE_05_DESCRIPTION,
      tag: 'راهنمایی اختصاصی',
    },
  ];

  const handleConsultClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('#contact');
    } else {
      const el = document.querySelector('#contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="services"
      className="py-20 lg:py-28 relative bg-[#F7FAFC]"
      aria-label="بخش خدمات کلینیک کلاریتی"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        
        {/* Section Header (Persian RTL) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 lg:pb-16 border-b border-[#CFE8F3]">
          <div className="space-y-3 max-w-xl text-right">
            <span className="text-xs font-semibold text-[#69767C] tracking-wider uppercase">
              SERVICES & CARE
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#203A43] tracking-tight">
              خدمات کلاریتی
            </h2>
            <p className="text-sm sm:text-base text-[#69767C] leading-relaxed">
              خدماتی طراحی‌شده برای مراقبت، زیبایی و سلامت با رویکردی دقیق و شخصی.
            </p>
          </div>

          <div className="text-right shrink-0">
            <a
              href="#contact"
              onClick={handleConsultClick}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#203A43] hover:text-[#203A43]/80 group"
            >
              <span>مشاوره درباره خدمات</span>
              <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
            </a>
          </div>
        </div>

        {/* Vertical Editorial List (NOT a 3-column card grid) */}
        <div className="divide-y divide-[#CFE8F3]/60">
          {services.map((service, index) => {
            const isHovered = hoveredIndex === index;

            return (
              <div
                key={service.numEn}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`group relative transition-all duration-300 py-8 lg:py-10 px-4 sm:px-6 rounded-2xl ${
                  isHovered ? 'bg-[#FFFDFC] shadow-[0_8px_30px_rgba(32,58,67,0.04)]' : 'bg-transparent'
                }`}
              >
                {/* Subtle animated highlight line on right border */}
                <div
                  className={`absolute right-0 top-1/2 -translate-y-1/2 w-1 bg-[#D9A6AE] rounded-full transition-all duration-300 ${
                    isHovered ? 'h-3/4 opacity-100' : 'h-0 opacity-0'
                  }`}
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center">
                  
                  {/* Service Number & Category Tag */}
                  <div className="lg:col-span-3 flex items-center justify-between lg:justify-start gap-4">
                    <span className="font-latin text-2xl lg:text-3xl font-bold text-[#9FCFE0] group-hover:text-[#203A43] transition-colors duration-300">
                      {service.numEn}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#CFE8F3]/40 text-[#69767C] group-hover:bg-[#F0D8DC]/40 group-hover:text-[#203A43] transition-colors duration-300">
                      {service.tag}
                    </span>
                  </div>

                  {/* Service Title */}
                  <div className="lg:col-span-4 text-right">
                    <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#203A43] transition-transform duration-300 group-hover:translate-x-[-4px]">
                      {service.name}
                    </h3>
                  </div>

                  {/* Service Description */}
                  <div className="lg:col-span-4 text-right">
                    <p className="text-xs sm:text-sm text-[#69767C] leading-relaxed font-normal">
                      {service.desc}
                    </p>
                  </div>

                  {/* Arrow Action */}
                  <div className="lg:col-span-1 flex justify-end">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isHovered
                        ? 'bg-[#203A43] text-[#FFFDFC] -translate-x-1'
                        : 'bg-[#CFE8F3]/50 text-[#203A43]'
                    }`}>
                      <ArrowLeft className="w-4 h-4" />
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Informational Footnote */}
        <div className="mt-12 pt-6 border-t border-[#CFE8F3]/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#69767C]">
          <div className="flex items-center gap-2">
            <Plus className="w-3.5 h-3.5 text-[#9FCFE0]" />
            <span>تمامی برنامه‌های مراقبتی پس از ارزیابی اولیه در کلینیک تنظیم می‌گردند.</span>
          </div>
          <span className="text-[11px] font-latin">CLARITY CARE PROTOCOL</span>
        </div>

      </div>
    </section>
  );
};
