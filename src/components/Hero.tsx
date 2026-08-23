import React, { useEffect, useRef } from 'react';
import { CLINIC_CONFIG, CLINIC_IMAGES } from '../config/clinicConfig';
import { ArrowLeft, PhoneCall, Sparkles } from 'lucide-react';
import { OptimizedImage } from './OptimizedImage';
import gsap from 'gsap';

interface HeroProps {
  onNavigate?: (targetId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const heroRef = useRef<HTMLElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);
  const floatingCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) return;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.9 } });

      // Staggered initial reveal
      tl.fromTo(
        badgeRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.7 }
      )
        .fromTo(
          headlineRef.current?.children || [],
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, stagger: 0.12, duration: 0.8 },
          '-=0.4'
        )
        .fromTo(
          descRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.5'
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.5'
        )
        .fromTo(
          imageWrapperRef.current,
          { opacity: 0, scale: 0.97 },
          { opacity: 1, scale: 1, duration: 0.9, ease: 'power2.out' },
          '-=0.8'
        )
        .fromTo(
          floatingCardRef.current,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.3'
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleCtaClick = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(target);
    } else {
      const el = document.querySelector(target);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden"
      aria-label="بخش معرفی کلینیک کلاریتی"
    >
      {/* Soft atmospheric background accents */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-[#CFE8F3]/30 via-[#F0D8DC]/20 to-transparent pointer-events-none -z-10 blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Right Column: Hero Headline & CTAs (Persian RTL) */}
          <div className="lg:col-span-7 flex flex-col items-start text-right space-y-6 lg:space-y-8 z-10">
            
            {/* Small Floating Information Label */}
            <div
              ref={badgeRef}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#CFE8F3]/60 border border-[#9FCFE0]/50 text-xs font-semibold text-[#203A43] tracking-wide shadow-2xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#203A43]/80" />
              <span className="font-latin tracking-wider uppercase text-[11px]">
                {CLINIC_CONFIG.CLINIC_BADGE}
              </span>
            </div>

            {/* Confident Persian Headline */}
            <h1
              ref={headlineRef}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.4rem] font-extrabold text-[#203A43] leading-[1.3] lg:leading-[1.25] tracking-tight"
            >
              <span className="block">زیباییِ طبیعی</span>
              <span className="block text-[#203A43]/85 font-bold">از دقت شروع می‌شود.</span>
            </h1>

            {/* Supporting Text */}
            <p
              ref={descRef}
              className="text-base sm:text-lg text-[#69767C] max-w-xl leading-relaxed font-normal"
            >
              مراقبتی حرفه‌ای با تمرکز بر جزئیات، آرامش و نتیجه‌ای متناسب با ویژگی‌های هر فرد.
            </p>

            {/* Call to Actions */}
            <div
              ref={ctaRef}
              className="pt-2 flex flex-wrap items-center gap-4 w-full sm:w-auto"
            >
              {/* Primary CTA */}
              <a
                href="#services"
                onClick={(e) => handleCtaClick(e, '#services')}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#203A43] text-[#FFFDFC] text-sm font-semibold hover:bg-[#203A43]/90 transition-all duration-200 shadow-sm hover:shadow-md"
              >
                <span>مشاهده خدمات</span>
                <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
              </a>

              {/* Secondary CTA */}
              <a
                href="#contact"
                onClick={(e) => handleCtaClick(e, '#contact')}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#FFFDFC] text-[#203A43] border border-[#CFE8F3] hover:border-[#D9A6AE] hover:bg-[#F0D8DC]/20 text-sm font-semibold transition-all duration-200"
              >
                <PhoneCall className="w-4 h-4 text-[#69767C] group-hover:text-[#203A43]" />
                <span>تماس با کلینیک</span>
              </a>
            </div>

            {/* Clinic Tagline highlight */}
            <div className="pt-3 flex items-center gap-3 text-xs text-[#69767C]/90 font-medium">
              <span className="w-2 h-2 rounded-full bg-[#D9A6AE]" />
              <span>{CLINIC_CONFIG.CLINIC_TAGLINE}</span>
            </div>
          </div>

          {/* Left Column: Rounded & Controlled Image Composition */}
          <div className="lg:col-span-5 min-w-0 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-none">
              
              {/* Soft decorative background glow / halo */}
              <div className="absolute -inset-3 sm:-inset-4 bg-gradient-to-tr from-[#CFE8F3]/60 via-[#F0D8DC]/40 to-transparent rounded-[36px] blur-xl opacity-70 -z-10" />

              {/* Main Image Container with rounded shape and controlled aspect ratio */}
              <div
                ref={imageWrapperRef}
                className="relative w-full overflow-hidden rounded-[24px] sm:rounded-[28px] bg-[#FFFDFC] border border-[#CFE8F3] shadow-[0_16px_40px_rgba(32,58,67,0.06)] aspect-[4/5] sm:aspect-[5/6] lg:aspect-[4/5] animate-ambient-float transform-gpu"
              >
                <OptimizedImage
                  src={CLINIC_IMAGES.hero.src}
                  webpSrc={CLINIC_IMAGES.hero.webpSrc}
                  fallbackSrc={CLINIC_IMAGES.hero.fallbackSrc}
                  alt={CLINIC_IMAGES.hero.alt}
                  priority={true}
                  className="w-full h-full object-cover object-center transform hover:scale-102 transition-transform duration-500 ease-out"
                />

                {/* Subtle soft vignette overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#203A43]/30 via-transparent to-transparent pointer-events-none z-20" />
              </div>

              {/* Floating micro-badge overlay */}
              <div
                ref={floatingCardRef}
                className="absolute -bottom-4 -right-2 sm:-bottom-5 sm:-right-4 p-3.5 sm:p-4 rounded-2xl bg-[#FFFDFC]/95 backdrop-blur-md border border-[#CFE8F3] shadow-[0_10px_25px_rgba(32,58,67,0.08)] max-w-[200px] sm:max-w-[220px] z-30"
              >
                <p className="text-[11px] font-semibold text-[#203A43]">
                  طبیعی، علمی و شخصی‌سازی شده
                </p>
                <p className="text-[10px] text-[#69767C] mt-0.5">
                  فضای اختصاصی مشاوره و مراقبت
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
