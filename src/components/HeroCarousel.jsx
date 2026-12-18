import React, { useState, useEffect, useRef } from 'react';
import { PRODUCTS, productSearchName } from '../constants/products';
import { buildPath, handleLinkClick } from '../lib/routing';

const HERO_SLIDES = [
  {
    productId: 'barley',
    img: '/assets/hero-spirulina-barley.webp',
    imgPos: 'object-[50%_68%]',
    badgeTh: 'Signature · ขายดีอันดับ 1',
    badgeEn: 'Signature · Best Seller',
    captionTh: 'โยเกิร์ตปั่นสไปรูไรน่าสีฟ้า + มุกป๊อปข้าวบาร์เลย์',
    captionEn: 'Blue Spirulina Yogurt Smoothie + Roasted Barley',
    altTh: 'โยเกิร์ตปั่นสาหร่ายสไปรูไรน่าสีฟ้า ใส่มุกป๊อปข้าวบาร์เลย์คั่วและช้อนไม้ตักมุก',
    altEn: 'Blue Spirulina Yogurt Smoothie layered and topped with golden roasted barley popping boba',
  },
  {
    productId: 'redbean',
    img: '/assets/hero-redbean-matcha.webp',
    imgPos: 'object-[50%_66%]',
    badgeTh: 'Heritage · หอมหวานถั่วแดงกวน',
    badgeEn: 'Heritage · Sweet Adzuki',
    captionTh: 'มัทฉะลาเต้เย็น + มุกป๊อปถั่วแดง',
    captionEn: 'Iced Uji Matcha Latte + Red Bean Popping Boba',
    altTh: 'มัทฉะลาเต้เย็นใส่มุกป๊อปถั่วแดงสีทับทิมและช้อนไม้ตักมุก',
    altEn: 'Iced Uji Matcha Latte layered with ruby-red adzuki red bean popping boba',
  },
  {
    productId: 'osmanthus',
    img: '/assets/recipe-osmanthus-yuzu.webp',
    imgPos: 'object-center',
    badgeTh: 'Floral · เคี้ยวหนึบหอมดอกไม้',
    badgeEn: 'Floral · Chewy Konjac',
    captionTh: 'ชาหอมหมื่นลี้ โซดายูซุ + บุกหอมหมื่นลี้',
    captionEn: 'Osmanthus Blossom Yuzu Fizz + Konjac',
    altTh: 'ชาหอมหมื่นลี้โซดายูซุใส่บุกหอมหมื่นลี้สีทอง',
    altEn: 'Sparkling Osmanthus Blossom Yuzu Fizz with golden konjac pearls',
  },
  {
    productId: 'cheese',
    img: '/assets/recipe-moji-matcha.webp',
    imgPos: 'object-center',
    badgeTh: 'Trending · ซอสโยเกิร์ตเปรี้ยวอมหวาน',
    badgeEn: 'Trending · Creamy & Tangy',
    captionTh: 'มัทฉะสตรอว์เบอร์รี + มุกโมจิโยเกิร์ต',
    captionEn: 'Strawberry Matcha Latte + Moji Yogurt',
    altTh: 'มัทฉะสตรอว์เบอร์รีเลเยอร์ใส่มุกโมจิโยเกิร์ต',
    altEn: 'Layered Strawberry Matcha Latte with creamy Moji Yogurt popping pearls',
  },
  {
    productId: 'oat',
    img: '/assets/hero-oat-dirty.webp',
    imgPos: 'object-[50%_66%]',
    badgeTh: 'Plant-Forward · นวลไม่หวานแหลม',
    badgeEn: 'Plant-Forward · Silky Oat',
    captionTh: 'เดอร์ตี้ลาเต้นมโอ๊ต + มุกป๊อปข้าวโอ๊ต',
    captionEn: 'Chilled Dirty Oat Latte + Oat Popping Boba',
    altTh: 'กาแฟเดอร์ตี้นมโอ๊ตใส่มุกป๊อปข้าวโอ๊ตสีขาวมุกและช้อนไม้ตักมุก',
    altEn: 'Chilled Dirty Oat Latte layered with pearlescent oat popping boba pearls',
  },
  {
    productId: 'chestnut',
    img: '/assets/hero-chestnut-tea.webp',
    imgPos: 'object-[50%_66%]',
    badgeTh: 'Refreshing · กรุบกรอบหวานน้อย',
    badgeEn: 'Refreshing · Crisp & Light',
    captionTh: 'ชาพีชอู่หลงเย็น + มุกป๊อปแห้ว',
    captionEn: 'Cold-Brew Peach Oolong + Water Chestnut',
    altTh: 'ชาพีชอู่หลงเย็นใส่มุกป๊อปแห้วใสกรุบกรอบและช้อนไม้ตักมุก',
    altEn: 'Iced Cold-Brew Peach Oolong Tea with crystal-clear water chestnut popping boba',
  },
];

export default function HeroCarousel({ lang, onOpen }) {
  const isTh = lang === 'th';
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(null);

  const total = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIndex];
  const activeProduct = PRODUCTS.find((p) => p.id === activeSlide.productId) || PRODUCTS[0];

  const goTo = (nextIdx) => {
    setActiveIndex(((nextIdx % total) + total) % total);
  };

  useEffect(() => {
    if (paused) return undefined;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [paused, total]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    setPaused(true);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 36) {
      goTo(delta < 0 ? activeIndex + 1 : activeIndex - 1);
    }
  };

  const thumbWebp = activeProduct.img.replace(/\.webp$/, '-360.webp');

  return (
    <div
      className="lg:col-span-6 relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className="rounded-[28px] overflow-hidden border border-[#2B241E]/10 shadow-[0_28px_70px_rgba(43,36,30,0.12)] bg-white"
        role="region"
        aria-roledescription="carousel"
        aria-label={isTh ? 'ตัวอย่างเมนูและสินค้าทั้ง 6 รส' : 'Six flavor showcase'}
      >
        {/* Swipeable Hero Photo Frame */}
        <div
          className="relative bg-[#EDE4D5] aspect-[4/4.2] sm:aspect-[4/4.35] max-h-[520px] w-full overflow-hidden select-none"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <img
                key={slide.productId}
                src={slide.img}
                alt={isTh ? slide.altTh : slide.altEn}
                width="864"
                height="1152"
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding="async"
                fetchpriority={idx === 0 ? 'high' : undefined}
                aria-hidden={!isActive}
                className={`absolute inset-0 w-full h-full object-cover ${slide.imgPos} transition-opacity duration-500 ease-out ${
                  isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              />
            );
          })}

          {/* Subtle top/bottom vignette for control legibility */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#1E1914]/28 to-transparent z-20" />

          {/* Top Bar: Menu Concept Label + Slide Counter */}
          <div className="absolute top-3.5 left-3.5 right-3.5 z-30 flex items-center justify-between gap-2 pointer-events-none">
            <span className="px-3 py-1 rounded-full bg-[#FAF6EF]/92 backdrop-blur-md text-[11.5px] font-semibold text-[#2B241E] border border-white/60 shadow-xs truncate max-w-[78%]">
              {isTh ? activeSlide.captionTh : activeSlide.captionEn}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-[#243E2C]/85 backdrop-blur-md text-[11px] font-semibold text-[#F3E2BA] tabular-nums shrink-0">
              {activeIndex + 1} / {total}
            </span>
          </div>

          {/* Left / Right Slide Arrow Buttons */}
          <button
            type="button"
            onClick={() => { setPaused(true); goTo(activeIndex - 1); }}
            aria-label={isTh ? 'รสก่อนหน้า' : 'Previous flavor'}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/88 hover:bg-white text-[#2B241E] border border-[#2B241E]/10 shadow-md backdrop-blur-md flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => { setPaused(true); goTo(activeIndex + 1); }}
            aria-label={isTh ? 'รสถัดไป' : 'Next flavor'}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/88 hover:bg-white text-[#2B241E] border border-[#2B241E]/10 shadow-md backdrop-blur-md flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>

        {/* Interactive Flavor Selector Pills (1-click jump to any of the 6 flavors) */}
        <div className="px-3.5 pt-3 pb-2 bg-[#FAF6EF]/80 border-t border-[#2B241E]/8 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {HERO_SLIDES.map((slide, idx) => {
            const p = PRODUCTS.find((item) => item.id === slide.productId);
            if (!p) return null;
            const isSelected = idx === activeIndex;
            return (
              <button
                key={slide.productId}
                type="button"
                onClick={() => { setPaused(true); goTo(idx); }}
                aria-pressed={isSelected}
                className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                  isSelected
                    ? 'bg-[#243E2C] text-[#FAF6EF] shadow-xs'
                    : 'bg-white text-[#5C5248] hover:text-[#2B241E] border border-[#2B241E]/10'
                }`}
              >
                {isTh ? p.nameTh : p.name}
              </button>
            );
          })}
        </div>

        {/* Clean Docked Active Product Info Bar (with real 500g pack thumbnail) */}
        <a
          href={buildPath({ page: 'Products', productId: activeProduct.id, lang })}
          onClick={(e) => handleLinkClick(e, () => onOpen(activeProduct))}
          className="group p-4 sm:px-5 sm:py-4 bg-white hover:bg-[#FAF6EF] border-t border-[#2B241E]/8 flex items-center gap-3.5 sm:gap-4 transition-colors"
        >
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden shrink-0 border border-[#2B241E]/10 bg-[#EDE4D5]">
            <picture>
              <source srcSet={thumbWebp} type="image/webp" />
              <img
                src={activeProduct.imgFallback}
                alt={productSearchName(activeProduct, lang)}
                width="360"
                height="360"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </picture>
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#3B6146] truncate">
              {isTh ? activeSlide.badgeTh : activeSlide.badgeEn}
            </div>
            <div className="text-sm sm:text-base font-semibold text-[#2B241E] truncate">
              {productSearchName(activeProduct, lang)} ({activeProduct.name})
            </div>
            <div className="text-xs text-[#5C5248] truncate tabular-nums">
              {isTh ? activeProduct.flavorTh : activeProduct.flavor} · ฿{activeProduct.price} / {isTh ? 'แพ็ค 500g' : '500g pack'}
            </div>
          </div>
          <div className="w-9 h-9 rounded-full bg-[#243E2C] text-[#FAF6EF] flex items-center justify-center shrink-0 group-hover:bg-[#3B6146] transition-colors">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
        </a>
      </div>
    </div>
  );
}
