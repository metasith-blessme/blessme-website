import React from 'react';
import { T } from '../constants/translations';
import { productSearchName, productImgSrcSet } from '../constants/products';
import { buildPath, handleLinkClick } from '../lib/routing';

function stripLeadingEmoji(text) {
  return String(text || '').replace(/^[^\p{L}\p{N}]+/u, '').trim();
}

const ProductCard = React.memo(function ProductCard({ product, blessed, onClick, lang }) {
  const t = T[lang];
  const isTh = lang === 'th';
  const displayName = isTh ? product.nameTh : product.name;
  const displayNote = isTh ? product.noteTh : product.note;
  const displayFlavor = isTh && product.flavorTh ? product.flavorTh : product.flavor;
  const displayTag = blessed
    ? (isTh ? 'รสซิกเนเจอร์' : 'Signature')
    : (isTh ? 'ขายส่ง' : product.tag);
  const price = product.price || 90;
  const perCup = (price / 20).toFixed(isTh ? 2 : 1);

  return (
    <a
      href={buildPath({ page: 'Products', productId: product.id, lang })}
      className="group cursor-pointer bg-white rounded-[24px] overflow-hidden border border-[#2B241E]/8 shadow-[0_2px_16px_rgba(43,36,30,0.04)] hover:shadow-[0_20px_44px_rgba(43,36,30,0.10)] hover:border-[#3B6146]/30 transition-all duration-300 flex flex-col h-full relative"
      onClick={(e) => handleLinkClick(e, onClick)}
      aria-label={`${isTh ? 'ดูรายละเอียด' : 'View details for'} ${productSearchName(product, lang)}`}
    >
      {/* Full-bleed 1:1 Studio Product Photo (no nested padding frame) */}
      <div className="relative w-full aspect-square bg-[#EDE4D5] overflow-hidden">
        <picture className="block w-full h-full">
          <source srcSet={productImgSrcSet(product)} sizes="(max-width: 768px) 92vw, (max-width: 1024px) 46vw, 400px" type="image/webp" />
          <img
            src={product.imgFallback}
            alt={productSearchName(product, lang)}
            width="640"
            height="640"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
          />
        </picture>

        {/* Subtle top gradient for badge legibility */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#2B241E]/20 to-transparent" />

        {/* Left Tag Badge */}
        <div className={`absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full backdrop-blur-md text-[11px] font-semibold tracking-wider uppercase shadow-xs ${
          blessed
            ? 'bg-[#243E2C]/90 text-[#F3E2BA] border border-[#C5A869]/40'
            : 'bg-white/92 text-[#2B241E] border border-white/60'
        }`}>
          {blessed && <span className="w-1.5 h-1.5 rounded-full bg-[#D8B872]" />}
          <span>{displayTag}</span>
        </div>

        {/* Right Price Badge */}
        <div className="absolute top-4 right-4 z-10 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-[#243E2C] shadow-xs border border-[#2B241E]/8 flex items-baseline gap-1">
          <span className="text-sm font-bold tabular-nums">฿{price}</span>
          <span className="text-[11px] text-[#7A6E63] font-medium">/ 500g</span>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-6 sm:p-7 flex flex-col flex-grow">
        <div className="flex items-baseline justify-between gap-3 mb-1">
          <h3 className="text-[24px] font-semibold text-[#2B241E] font-['Fraunces'] tracking-tight group-hover:text-[#3B6146] transition-colors leading-snug">
            {displayName}
          </h3>
          <span className="text-xs font-medium text-[#7A6E63] shrink-0">
            {isTh ? 'เนื้อ 300g' : '300g drained'}
          </span>
        </div>

        {/* Tasting Notes */}
        <div className="text-[13.5px] font-medium text-[#3B6146] mb-3">
          {displayFlavor}
        </div>

        {/* Note */}
        <p className="text-[14.5px] font-normal text-[#5C5248] mb-5 leading-relaxed">
          {displayNote}
        </p>

        {/* Clean Café Menu Application Tags */}
        {product.pairings && (
          <div className="flex flex-wrap gap-1.5 mb-5">
            {(isTh ? (product.pairingsTh || product.pairings) : product.pairings).map((pairing, idx) => (
              <span
                key={idx}
                className="text-[11.5px] font-medium text-[#4A4036] bg-[#F5EFE6] px-2.5 py-1 rounded-full border border-[#2B241E]/6"
              >
                {stripLeadingEmoji(pairing)}
              </span>
            ))}
          </div>
        )}

        {/* Card Footer with Unit Metric & CTA */}
        <div className="mt-auto pt-4 border-t border-[#2B241E]/8 flex items-center justify-between gap-2">
          <div className="text-xs text-[#6E6257] tabular-nums">
            {isTh
              ? <><strong className="font-semibold text-[#2B241E]">~20 แก้ว</strong> · {perCup}฿/แก้ว</>
              : <><strong className="font-semibold text-[#2B241E]">~20 cups</strong> · {perCup}฿/cup</>
            }
          </div>

          <div className="text-[13px] font-semibold text-[#243E2C] inline-flex items-center gap-1.5 group-hover:gap-2 transition-all">
            <span>{t.viewDetails.replace(/\s*→$/, '')}</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </a>
  );
});

export default ProductCard;
