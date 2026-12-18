import React, { useState, useEffect, useRef } from 'react';
import { T } from '../constants/translations';
import { productSearchName, productHeading, productImgSrcSet } from '../constants/products';
import { ARTICLES } from '../content/blog';
import { buildPath, handleLinkClick } from '../lib/routing';

function stripLeadingEmoji(text) {
  return String(text || '').replace(/^[^\p{L}\p{N}]+/u, '').trim();
}

export default function ProductDetail({ product, onClose, lang }) {
  const [qty, setQty] = useState(12);
  const titleRef = useRef(null);
  const t = T[lang];
  const isTh = lang === 'th';
  const displayNote = isTh ? product.noteTh : product.note;
  const displayFlavor = isTh && product.flavorTh ? product.flavorTh : product.flavor;
  const displayTag = isTh ? 'ขายส่ง' : product.tag;
  const articles = ARTICLES.filter(article => product.articleIds?.includes(article.id));

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    titleRef.current?.focus({ preventScroll: true });
  }, [product.id, lang]);

  if (!product) return null;

  const quoteSubject = encodeURIComponent(`Wholesale Quote Request — ${product.name} (x${qty} tubs)`);
  const quoteBody = encodeURIComponent(
    `Hello BlessMe Team,\n\nI would like to request a wholesale quote for:\n\nProduct: ${product.name}\nQuantity: ${qty} tubs\n\nPlease let me know pricing and minimum order details.\n\nThank you.`
  );
  const quoteHref = `mailto:Blessme.team@gmail.com?subject=${quoteSubject}&body=${quoteBody}`;
  const lineHref = `https://line.me/R/ti/p/@blessmethailand`;

  return (
    <section className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-8 pb-20" aria-labelledby="product-title">
      {/* Clean separated navigation links */}
      <nav aria-label="Product navigation" className="flex flex-wrap items-center gap-3 text-sm mb-6">
        <a
          className="font-medium text-[#243E2C] hover:text-[#3B6146] transition-colors"
          href={buildPath({ page: 'Products', lang })}
          onClick={(e) => handleLinkClick(e, onClose)}
        >
          {isTh ? '← สินค้าทั้งหมด' : '← All products'}
        </a>
        <span className="text-[#2B241E]/25" aria-hidden="true">/</span>
        <a
          className="text-[#6E6257] hover:text-[#243E2C] underline underline-offset-4 transition-colors"
          href={buildPath({ page: 'Catalogue', lang })}
        >
          {isTh ? 'มุกป๊อป ขายส่ง' : 'Popping boba range'}
        </a>
      </nav>

      <div className="bg-white rounded-[28px] border border-[#2B241E]/8 shadow-[0_12px_44px_rgba(43,36,30,0.06)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Full-bleed 1:1 Studio Product Photo */}
        <div className="lg:col-span-5 bg-[#EDE4D5] relative">
          <div className="aspect-square lg:sticky lg:top-24 w-full overflow-hidden">
            <picture className="block w-full h-full">
              <source srcSet={productImgSrcSet(product)} sizes="(max-width: 1024px) 92vw, 500px" type="image/webp" />
              <img
                src={product.imgFallback}
                alt={productSearchName(product, lang)}
                width="640"
                height="640"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </picture>
          </div>
        </div>

        {/* Product Specifications & Order Panel */}
        <div className="lg:col-span-7 p-6 sm:p-9 lg:p-11 min-w-0">
          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <span className="px-3 py-1 rounded-full bg-[#E9EFE4] text-[#243E2C] text-xs font-semibold tracking-wider uppercase">
              {displayTag}
            </span>
            <span className="text-xs font-semibold text-[#8C6A2E] bg-[#F8F4EA] px-3 py-1 rounded-full border border-[#C5A869]/30 tabular-nums">
              ฿{product.price || 90} / {isTh ? 'แพ็ค (500g)' : 'pack (500g)'}
            </span>
          </div>

          <h1
            className="font-['Fraunces'] text-3xl sm:text-4xl font-semibold text-[#2B241E] leading-tight tracking-tight focus:outline-none"
            id="product-title"
            ref={titleRef}
            tabIndex={-1}
          >
            {productHeading(product, lang)}
          </h1>
          <p className="text-base font-medium text-[#3B6146] mt-1.5">{displayFlavor}</p>
          <p className="text-[15.5px] text-[#5C5248] leading-relaxed mt-4">{displayNote}</p>

          <a
            className="inline-block mt-4 text-sm font-medium text-[#3B6146] underline underline-offset-4 hover:text-[#243E2C]"
            href={buildPath({ page: 'Wholesale', lang })}
          >
            {isTh ? 'ดูราคาส่งทุกรสเทียบกัน' : 'Compare products & wholesale pricing'}
          </a>

          {product.pairings && (
            <div className="mt-6">
              <div className="text-xs font-semibold text-[#7A6E63] mb-2.5 uppercase tracking-wider">
                {isTh ? 'เมนูที่เข้ากัน' : 'Recommended Menu Pairings'}
              </div>
              <div className="flex flex-wrap gap-2">
                {(isTh ? (product.pairingsTh || product.pairings) : product.pairings).map((p, i) => (
                  <span
                    key={i}
                    className="text-xs font-medium text-[#243E2C] bg-[#F4EDE2] px-3 py-1.5 rounded-full border border-[#2B241E]/6"
                  >
                    {stripLeadingEmoji(p)}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="bm-spec-grid" role="list" aria-label="Product specifications">
            <div role="listitem">
              <div className="k">{t.modalPack}</div>
              <div className="v">
                {isTh
                  ? `${product.packSize.replace('g', ' กรัม')} (เนื้อ ${product.drainedWeight.replace('g', ' กรัม')} ได้ประมาณ 20 แก้ว)`
                  : `${product.packSize} (drained ${product.drainedWeight}; ~20 × 15g)`}
              </div>
            </div>
            <div role="listitem">
              <div className="k">{t.modalShelf}</div>
              <div className="v">{t.storageUnopened}</div>
            </div>
            <div role="listitem">
              <div className="k">{t.modalStorage}</div>
              <div className="v">{t.storageOpened}</div>
            </div>
            <div role="listitem">
              <div className="k">{t.modalOrigin}</div>
              <div className="v">{t.factoryOrigin}</div>
            </div>
          </div>

          <section aria-labelledby="serving-guidance" className="mt-6 space-y-2 text-sm text-[#5C5248] leading-relaxed">
            <h2 id="serving-guidance" className="text-base font-semibold text-[#2B241E]">{t.servingTitle}</h2>
            <p>{t.syrupGuidance}</p>
            <p>{t.childWarning}</p>
            {product.containsGluten && (
              <p className="text-[#2B241E]"><strong>{t.allergenWarning}</strong></p>
            )}
          </section>

          {product.id === 'osmanthus' && (
            <section id="product-faq" aria-labelledby="product-faq-title" className="mt-6 p-4 rounded-2xl bg-[#FAF6EF] border border-[#2B241E]/8 text-sm">
              <h2 id="product-faq-title" className="text-base font-semibold text-[#2B241E] mb-1.5">
                {isTh ? 'บุกหอมหมื่นลี้ต่างจากมุกป๊อปยังไง' : 'Is Osmanthus Konjac popping boba?'}
              </h2>
              <p className="text-[#5C5248] leading-relaxed">
                {isTh ? 'บุกหอมหมื่นลี้เป็นท็อปปิ้งบุก ไม่ใช่มุกป๊อป กัดแล้วไม่แตก แต่เคี้ยวหนึบ ๆ แทน' : 'Osmanthus Konjac is a konjac topping, not popping boba.'}
              </p>
            </section>
          )}

          {articles.length > 0 && (
            <section id="related-articles" aria-labelledby="related-articles-title" className="mt-6">
              <h2 id="related-articles-title" className="text-base font-semibold text-[#2B241E] mb-2">
                {isTh ? 'บทความที่เกี่ยวข้อง' : 'Related reading'}
              </h2>
              <ul className="space-y-2 list-none p-0 m-0">
                {articles.map(article => (
                  <li key={article.id}>
                    <a
                      className="text-sm font-medium text-[#3B6146] underline underline-offset-4 hover:text-[#243E2C]"
                      href={buildPath({ page: 'Blog', articleId: article.id, lang })}
                    >
                      {isTh ? article.titleTh : article.title}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Order Quantity & Contact Actions */}
          <div className="mt-8 pt-6 border-t border-[#2B241E]/10 flex flex-col gap-3.5">
            <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#F5EFE6] text-xs sm:text-sm text-[#5C5248] tabular-nums">
              <span>
                {isTh ? 'จำนวนที่เลือก:' : 'Selected Quantity:'}{' '}
                <strong className="text-[#2B241E]">{qty} {isTh ? 'แพ็ค' : 'packs'} (฿{((product.price || 90) * qty).toLocaleString()})</strong>
              </span>
              <span>
                {isTh ? 'ได้ประมาณ' : 'Estimated:'}{' '}
                <strong className="text-[#2B241E]">~{qty * 20} {isTh ? 'แก้ว' : 'servings'}</strong>
              </span>
            </div>

            <div className="flex flex-wrap gap-3 items-center">
              <div className="bm-stepper rounded-full!" role="group" aria-label="Order quantity">
                <button type="button" aria-label="Decrease quantity" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                <span aria-live="polite" aria-atomic="true" className="font-semibold tabular-nums">{qty}</span>
                <button type="button" aria-label="Increase quantity" onClick={() => setQty(qty + 1)}>+</button>
              </div>
              <a
                data-contact-intent="quote"
                className="flex-1 min-w-[200px] px-6 py-3.5 rounded-full bg-[#243E2C] hover:bg-[#3B6146] text-white font-semibold text-sm text-center transition-colors"
                href={quoteHref}
              >
                {t.modalCta} ({qty} {isTh ? 'แพ็ค' : 'packs'})
              </a>
            </div>

            <a
              href={lineHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full px-6 py-3.5 rounded-full bg-white hover:bg-[#F5EFE6] border border-[#2B241E]/18 text-[#2B241E] font-semibold text-sm flex items-center justify-center gap-2.5 transition-colors"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#06c755]" aria-hidden="true" />
              <span>{isTh ? 'ทัก LINE สั่งของ' : 'Order & Inquire via LINE'}</span>
            </a>

            <p className="text-xs text-[#7A6E63] text-center">{t.modalSmall}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
