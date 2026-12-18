import React from 'react';
import { T } from '../constants/translations';
import { HOME_FAQS_EN, HOME_FAQS_TH } from '../constants/faq';
import { PRODUCTS } from '../constants/products';
import { CUSTOMERS } from '../constants/customers';
import { SHOPEE_URL } from '../lib/analytics';
import { buildPath, handleLinkClick } from '../lib/routing';
import ProductCard from '../components/ProductCard';
import TrustBar from '../components/TrustBar';

export default function ProductsPage({ onOpen, setPage, lang }) {
  const t = T[lang];
  const isTh = lang === 'th';
  const barleyProduct = PRODUCTS.find((p) => p.id === 'barley') || PRODUCTS[0];

  const signatureRecipes = [
    {
      productId: 'barley',
      title: isTh ? 'โยเกิร์ตปั่นสไปรูไรน่า มุกป๊อปข้าวบาร์เลย์' : 'Blue Spirulina Yogurt & Barley',
      category: 'Signature Smoothie',
      pairingFlavor: isTh ? 'มุกป๊อปข้าวบาร์เลย์' : 'Roasted Barley',
      desc: isTh
        ? 'โยเกิร์ตปั่นเนื้อเนียนผสมผงสาหร่ายสไปรูไรน่าสีฟ้าลายเมฆ ท็อปด้วยมุกป๊อปข้าวบาร์เลย์หอมข้าวคั่ว กัดแตกป๊อปตัดเปรี้ยวหวานลงตัว'
        : 'Velvety Greek yogurt smoothie marbled with natural blue spirulina, layered and crowned with bursting roasted barley pearls.',
      img: '/assets/hero-spirulina-barley.webp',
      imgPos: 'object-[50%_48%]',
      imgAlt: isTh ? 'โยเกิร์ตปั่นสาหร่ายสไปรูไรน่าสีฟ้า ใส่มุกป๊อปข้าวบาร์เลย์คั่ว' : 'Blue Spirulina Yogurt Smoothie with roasted barley popping boba',
      toppingCost: '~4.50฿',
      suggestedPrice: '155฿',
      prepTime: '45s',
    },
    {
      productId: 'osmanthus',
      title: isTh ? 'ชาหอมหมื่นลี้ โซดายูซุ' : 'Osmanthus Blossom Yuzu Fizz',
      category: isTh ? 'Craft Tea & Soda' : 'Craft Tea & Soda',
      pairingFlavor: isTh ? 'บุกหอมหมื่นลี้' : 'Osmanthus Konjac',
      desc: isTh
        ? 'ชามะลิโคลด์บริว ไซรัปยูซุ ซ่าโซดา และบุกหอมหมื่นลี้เคี้ยวหนึบ หอมกลิ่นดอกไม้ปลายจมูก'
        : 'Cold-brew jasmine tea with bright yuzu soda, finished with fragrant golden osmanthus konjac pearls.',
      img: '/assets/recipe-osmanthus-yuzu.webp',
      imgAlt: isTh ? 'ชาหอมหมื่นลี้ โซดายูซุ ใส่บุกหอมหมื่นลี้' : 'Osmanthus Blossom Yuzu Fizz with golden konjac pearls',
      toppingCost: '~4.50฿',
      suggestedPrice: '125฿',
      prepTime: '30s',
    },
    {
      productId: 'cheese',
      title: isTh ? 'มัทฉะ สตรอว์เบอร์รี โมจิโยเกิร์ต' : 'Moji Yogurt Strawberry Matcha',
      category: isTh ? 'Layered Matcha' : 'Layered Latte & Dessert',
      pairingFlavor: isTh ? 'โมจิโยเกิร์ต' : 'Moji Yogurt',
      desc: isTh
        ? 'ซอสสตรอว์เบอร์รีโฮมเมด นมสด มัทฉะตีฟอง และมุกโมจิโยเกิร์ตซอสเปรี้ยวอมหวานตัดเข้มลงตัว'
        : 'Artisan strawberry compote layered with chilled milk, ceremonial matcha, and creamy moji-yogurt pearls.',
      img: '/assets/recipe-moji-matcha.webp',
      imgAlt: isTh ? 'มัทฉะ สตรอว์เบอร์รี ใส่มุกโมจิโยเกิร์ต' : 'Layered Strawberry Matcha Latte with Moji Yogurt popping pearls',
      toppingCost: '~6.00฿',
      suggestedPrice: '165฿',
      prepTime: '60s',
    },
  ];

  const scrollToCatalog = () => {
    const el = document.getElementById('catalog-section');
    if (el) {
      el.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      });
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-[#FAF6EF] text-[#2B241E]">

      {/* Split Editorial Hero — Roasted Barley Showcase */}
      <section className="relative max-w-[1360px] mx-auto px-6 pt-8 pb-16 sm:pt-12 sm:pb-20 lg:px-12 lg:pt-14 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* Left Column: Editorial Copy & Clean Actions */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#3B6146] mb-5">
              <span className="w-6 h-px bg-[#3B6146]" aria-hidden="true" />
              <span>{isTh ? 'ขายส่งท็อปปิ้งเครื่องดื่ม · สต็อกพร้อมส่งกรุงเทพฯ' : 'Specialty Beverage Toppings · Bangkok Stock'}</span>
            </div>

            {/* Headline is visible in prerendered HTML. Preserve exact Thai SEO keywords. */}
            <h1 className="font-['Fraunces'] text-4xl sm:text-5xl lg:text-[3.4rem] xl:text-[3.75rem] font-semibold leading-[1.15] tracking-[-0.025em] text-[#2B241E] mb-6 text-balance">
              {t.heroTitle[0]}
              <span className={`text-[#3B6146] whitespace-nowrap ${isTh ? 'font-semibold' : 'italic font-normal'}`}>{t.heroTitle[1]}</span>
              {t.heroTitle[2]}
            </h1>

            <p className="text-base sm:text-lg text-[#5C5248] leading-relaxed max-w-[52ch] mb-3">
              {isTh ? t.heroAlias : t.heroSub}
            </p>

            {isTh && (
              <p className="text-base sm:text-lg font-medium text-[#243E2C] mb-8">
                {t.heroSub}
              </p>
            )}

            {/* Compact Hairline Economics Strip */}
            <div className={`grid grid-cols-3 gap-4 sm:gap-6 w-full max-w-[520px] py-5 border-y border-[#2B241E]/12 mb-8 ${!isTh ? 'mt-4' : ''}`}>
              <div>
                <div className="font-['Fraunces'] text-xl sm:text-2xl font-semibold text-[#243E2C] tabular-nums">~4.50฿</div>
                <div className="text-xs text-[#6E6257] mt-0.5">{isTh ? 'ต้นทุน / แก้ว' : 'Cost / serving'}</div>
              </div>
              <div className="border-l border-[#2B241E]/10 pl-4 sm:pl-6">
                <div className="font-['Fraunces'] text-xl sm:text-2xl font-semibold text-[#243E2C] tabular-nums">90–120฿</div>
                <div className="text-xs text-[#6E6257] mt-0.5">{isTh ? 'แพ็ค 500 กรัม' : 'Per 500g pack'}</div>
              </div>
              <div className="border-l border-[#2B241E]/10 pl-4 sm:pl-6">
                <div className="font-['Fraunces'] text-xl sm:text-2xl font-semibold text-[#243E2C] tabular-nums">{isTh ? '12 เดือน' : '12 Mo'}</div>
                <div className="text-xs text-[#6E6257] mt-0.5">{isTh ? 'เก็บอุณหภูมิห้อง' : 'Unopened ambient'}</div>
              </div>
            </div>

            {/* 2 Primary Cohesive CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 mb-5">
              <button
                type="button"
                onClick={scrollToCatalog}
                className="px-7 py-3.5 bg-[#243E2C] text-[#FAF6EF] font-semibold text-sm rounded-full hover:bg-[#3B6146] transition-colors shadow-[0_8px_24px_rgba(36,62,44,0.22)] inline-flex items-center gap-2 cursor-pointer"
              >
                <span>{t.heroCta1}</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>

              <a
                href="mailto:Blessme.team@gmail.com?subject=Sample%20Request"
                data-contact-intent="sample"
                className="px-7 py-3.5 bg-white border border-[#2B241E]/18 text-[#2B241E] font-semibold text-sm rounded-full hover:border-[#243E2C] hover:bg-[#F5EFE6] transition-colors inline-flex items-center gap-2"
              >
                <span>{t.heroCta2}</span>
              </a>
            </div>

            {/* Subtle Retail Shopee Link (keeps hero palette calm) */}
            <a
              href={SHOPEE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#5C5248] hover:text-[#243E2C] transition-colors group"
            >
              <span className="w-2 h-2 rounded-full bg-[#EE4D2D]" aria-hidden="true" />
              <span className="underline underline-offset-4 decoration-[#2B241E]/25 group-hover:decoration-[#243E2C]">
                {t.heroShopee}
              </span>
              <span aria-hidden="true">→</span>
            </a>
          </div>

          {/* Right Column: Appetizing Roasted Barley Popping Boba Editorial Photograph */}
          <div className="lg:col-span-6 relative">
            <div className="rounded-[28px] overflow-hidden border border-[#2B241E]/10 shadow-[0_28px_70px_rgba(43,36,30,0.12)] bg-white">
              <div className="relative bg-[#EDE4D5] aspect-[4/4.3] sm:aspect-[4/4.4] max-h-[540px] w-full overflow-hidden">
                <img
                  src="/assets/hero-spirulina-barley.webp"
                  alt={isTh ? 'โยเกิร์ตปั่นสาหร่ายสไปรูไรน่าสีฟ้า ใส่มุกป๊อปข้าวบาร์เลย์คั่วและช้อนไม้ตักมุก' : 'Blue Spirulina Yogurt Smoothie layered and topped with golden roasted barley popping boba and wooden tasting spoon'}
                  width="864"
                  height="1152"
                  loading="eager"
                  decoding="async"
                  fetchpriority="high"
                  className="w-full h-full object-cover object-[50%_68%]"
                />
              </div>

              {/* Clean Docked Signature Barley Bar (zero overlap over the wooden spoon & pearls) */}
              <a
                href={buildPath({ page: 'Products', productId: barleyProduct.id, lang })}
                onClick={(e) => handleLinkClick(e, () => onOpen(barleyProduct))}
                className="group p-4 sm:px-5 sm:py-4 bg-white hover:bg-[#FAF6EF] border-t border-[#2B241E]/8 flex items-center gap-3.5 sm:gap-4 transition-colors"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden shrink-0 border border-[#2B241E]/10 bg-[#EDE4D5]">
                  <picture>
                    <source srcSet="/assets/products/barley-360.webp" type="image/webp" />
                    <img
                      src="/assets/products/barley.png"
                      alt={isTh ? 'ซองมุกป๊อปข้าวบาร์เลย์ เบลสมี 500 กรัม' : 'BlessMe Barley Popping Boba 500g pack'}
                      width="360"
                      height="360"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </picture>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#3B6146]">
                    {isTh ? 'Signature · ขายดีอันดับ 1' : 'Signature · Best Seller'}
                  </div>
                  <div className="text-sm sm:text-base font-semibold text-[#2B241E] truncate">
                    {isTh ? 'มุกป๊อปข้าวบาร์เลย์ (Barley)' : 'Roasted Barley Popping Boba'}
                  </div>
                  <div className="text-xs text-[#5C5248] truncate">
                    {isTh ? 'หอมข้าวคั่ว กัดแตกป๊อป · ฿90 / แพ็ค 500g' : 'Toasty nutty aroma · ฿90 / 500g pack'}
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

        </div>
      </section>

      {/* Real B2B Customer & Distributor Trust Strip */}
      <section className="w-full bg-[#F2EBE0] border-y border-[#2B241E]/8 py-10" aria-label={isTh ? 'ร้านค้าและตัวแทนจำหน่าย' : 'Our distributors and customers'}>
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="shrink-0 max-w-[280px]">
              <div className="text-xs font-semibold tracking-[0.14em] uppercase text-[#3B6146] mb-1">
                {isTh ? 'ร้านค้าและตัวแทนทั่วไทย' : 'Wholesale Partners'}
              </div>
              <p className="text-sm text-[#5C5248] leading-snug">
                {isTh ? 'มีวางจำหน่ายในร้านวัตถุดิบเบเกอรีและเครื่องดื่มชั้นนำ' : 'Stocked by leading bakery & café suppliers in Thailand.'}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 flex-1 max-w-[780px]">
              {CUSTOMERS.map((c) => (
                <a
                  key={c.id}
                  href={buildPath({ page: 'Customers', lang })}
                  onClick={(e) => handleLinkClick(e, () => setPage('Customers'))}
                  className="bg-white/85 hover:bg-white border border-[#2B241E]/8 rounded-2xl px-4 py-3 flex items-center gap-3 transition-all hover:shadow-sm"
                >
                  <picture className="w-10 h-10 shrink-0 flex items-center justify-center">
                    <source srcSet={c.logo} type="image/webp" />
                    <img
                      src={c.logoFallback}
                      alt={isTh ? c.nameTh : c.nameEn}
                      width={c.logoWidth}
                      height={c.logoHeight}
                      loading="lazy"
                      decoding="async"
                      className="max-w-full max-h-full w-auto h-auto object-contain rounded-md"
                    />
                  </picture>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[#2B241E] truncate">{isTh ? c.nameTh : c.nameEn}</div>
                    <div className="text-[11px] text-[#7A6E63] truncate">{isTh ? c.provinceTh : c.provinceEn}</div>
                  </div>
                </a>
              ))}
            </div>

            <a
              href={buildPath({ page: 'Customers', lang })}
              onClick={(e) => handleLinkClick(e, () => setPage('Customers'))}
              className="text-xs sm:text-sm font-semibold text-[#243E2C] hover:text-[#3B6146] underline underline-offset-4 shrink-0"
            >
              {isTh ? 'ดูร้านตัวแทนทั้งหมด →' : 'See all stockists →'}
            </a>
          </div>
        </div>
      </section>

      {/* Product Catalog Section — Single Authoritative 6-Flavor Showcase */}
      <section id="catalog-section" className="relative z-10 max-w-[1360px] mx-auto px-6 py-20 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#3B6146] mb-3">
              <span className="w-5 h-px bg-[#3B6146]" aria-hidden="true" />
              <span>{t.productRange}</span>
            </div>
            <h2 className="font-['Fraunces'] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.02em] text-[#2B241E]">
              {t.sixFlavors}
            </h2>
            <a
              className="inline-flex items-center gap-1.5 mt-3 text-sm font-medium text-[#3B6146] underline underline-offset-4 hover:text-[#243E2C]"
              href={buildPath({ page: 'Catalogue', lang })}
              onClick={(e) => handleLinkClick(e, () => setPage('Catalogue'))}
            >
              {isTh ? 'มุกป๊อป ขายส่ง ทุกรส' : 'All popping boba in stock'}
            </a>
          </div>
          <p className="text-base text-[#5C5248] max-w-[380px] md:text-right leading-relaxed">
            {t.productSub}
          </p>
        </div>

        {/* 6 Full-Bleed Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {PRODUCTS.map((p, i) => (
            <ProductCard
              key={p.id}
              product={p}
              blessed={i === 0}
              onClick={() => onOpen(p)}
              lang={lang}
            />
          ))}
        </div>
      </section>

      {/* Photo-First Signature Beverage Recipe & Pairing Showcase */}
      <section className="relative z-10 w-full bg-[#F4EDE2] border-t border-[#2B241E]/8 py-20">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#8C6A2E] mb-3">
                <span className="w-5 h-px bg-[#8C6A2E]" aria-hidden="true" />
                <span>{isTh ? 'ไอเดียต่อยอดเมนูร้าน' : 'SIGNATURE PAIRING CONCEPTS'}</span>
              </div>
              <h2 className="font-['Fraunces'] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#2B241E]">
                {isTh ? 'ตัวอย่างเมนูที่ใช้ท็อปปิ้งนี้' : 'Inspire Your Baristas. Captivate Your Guests.'}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#5C5248] max-w-[400px] md:text-right leading-relaxed">
              {isTh
                ? 'ไม่ต้องต้ม ตักใส่แก้วได้เลย เปลี่ยนกาแฟและชาธรรมดาให้บวกเพิ่มบนเมนูได้ 20–35 บาท'
                : 'Zero kitchen prep required. Turn everyday lattes, teas, and bingsu into high-margin signature drinks.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {signatureRecipes.map((recipe) => {
              const linkedProduct = PRODUCTS.find((p) => p.id === recipe.productId);
              return (
                <article
                  key={recipe.productId}
                  className="group bg-white rounded-[24px] overflow-hidden border border-[#2B241E]/8 shadow-[0_2px_16px_rgba(43,36,30,0.04)] hover:shadow-[0_18px_40px_rgba(43,36,30,0.10)] transition-all duration-300 flex flex-col"
                >
                  {/* Real Appetizing Café Drink Photo */}
                  <div className="relative w-full aspect-[4/3] bg-[#E9E0D2] overflow-hidden">
                    <img
                      src={recipe.img}
                      alt={recipe.imgAlt}
                      width="800"
                      height="600"
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-full object-cover ${recipe.imgPos || 'object-center'} group-hover:scale-[1.04] transition-transform duration-500 ease-out`}
                    />
                    <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/92 backdrop-blur-md text-[11px] font-semibold tracking-wider uppercase text-[#2B241E] shadow-xs">
                      {recipe.category}
                    </div>
                    <div className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full bg-[#243E2C]/90 backdrop-blur-md text-[11px] font-semibold text-[#F3E2BA] tabular-nums">
                      {recipe.prepTime} {isTh ? 'เสิร์ฟ' : 'prep'}
                    </div>
                  </div>

                  {/* Recipe Details */}
                  <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                    <div>
                      <h3 className="font-['Fraunces'] text-xl sm:text-2xl font-semibold text-[#2B241E] mb-1.5 leading-snug">
                        {recipe.title}
                      </h3>

                      {linkedProduct && (
                        <a
                          href={buildPath({ page: 'Products', productId: linkedProduct.id, lang })}
                          onClick={(e) => handleLinkClick(e, () => onOpen(linkedProduct))}
                          className="inline-block text-xs font-semibold text-[#3B6146] hover:underline mb-3"
                        >
                          {isTh ? 'ใช้ท็อปปิ้ง:' : 'Paired with:'} {recipe.pairingFlavor} →
                        </a>
                      )}

                      <p className="text-[14.5px] text-[#5C5248] leading-relaxed mb-6">
                        {recipe.desc}
                      </p>
                    </div>

                    {/* Economics Footer */}
                    <div className="pt-4 border-t border-[#2B241E]/8 flex items-center justify-between text-xs tabular-nums">
                      <div>
                        <span className="text-[#7A6E63]">{isTh ? 'ต้นทุนท็อปปิ้ง ' : 'Topping cost '}</span>
                        <strong className="text-[#3B6146] font-bold">{recipe.toppingCost}</strong>
                      </div>
                      <div>
                        <span className="text-[#7A6E63]">{isTh ? 'ราคาขายแนะนำ ' : 'Suggested retail '}</span>
                        <strong className="text-[#2B241E] font-bold">{recipe.suggestedPrice}</strong>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dark Forest-Green Editorial Advantage Band + ROI Calculator + Sample Kit CTA */}
      <TrustBar lang={lang} />

      {/* Collapsible Editorial Accordion FAQ (native <details> keeps all answers in HTML for SEO) */}
      <section className="relative z-10 max-w-[1360px] mx-auto px-6 py-20 lg:px-12 border-t border-[#2B241E]/8" aria-labelledby="home-faq-title">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#3B6146] mb-3">
              <span className="w-5 h-px bg-[#3B6146]" aria-hidden="true" />
              <span>FAQ</span>
            </div>
            <h2 id="home-faq-title" className="font-['Fraunces'] text-3xl sm:text-4xl font-semibold tracking-tight text-[#2B241E] mb-4">
              {isTh ? 'คำถามที่พบบ่อย' : 'Common questions'}
            </h2>
            <p className="text-sm sm:text-base text-[#5C5248] leading-relaxed mb-5">
              {isTh
                ? 'รวมเรื่องที่เจ้าของร้านถามบ่อย ทั้งการเก็บ อายุสินค้า และขั้นต่ำการสั่งซื้อ'
                : 'Quick answers on storage, shelf life, portions, and wholesale ordering.'}
            </p>
            <a
              href={buildPath({ page: 'FAQ', lang })}
              onClick={(e) => handleLinkClick(e, () => setPage('FAQ'))}
              className="text-sm font-semibold text-[#243E2C] underline underline-offset-4 hover:text-[#3B6146]"
            >
              {isTh ? 'ดูคำถามทั้งหมด →' : 'View full FAQ →'}
            </a>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#2B241E]/10 border-y border-[#2B241E]/10">
            {(isTh ? HOME_FAQS_TH : HOME_FAQS_EN).map((item, idx) => (
              <details key={item.q} className="bm-accordion group py-5" open={idx === 0}>
                <summary className="flex items-center justify-between gap-4 cursor-pointer select-none list-none">
                  <h3 className="text-base sm:text-lg font-semibold text-[#2B241E] group-hover:text-[#3B6146] transition-colors">
                    {item.q}
                  </h3>
                  <span
                    className="bm-accordion-plus w-8 h-8 rounded-full bg-[#EFE8DC] text-[#243E2C] flex items-center justify-center shrink-0 text-lg font-medium transition-transform duration-200"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="text-[15px] text-[#5B5048] leading-relaxed mt-3 pr-10">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
