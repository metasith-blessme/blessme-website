import React, { useState } from 'react';
import { PRODUCTS } from '../constants/products';
import { buildPath } from '../lib/routing';

export function calculateUplift(product, portionGrams, dailyCups, upcharge) {
  const drainedGrams = Number.parseFloat(product.drainedWeight);
  if (![product.price, drainedGrams, portionGrams, dailyCups, upcharge].every(Number.isFinite) || product.price <= 0 || drainedGrams <= 0 || portionGrams <= 0 || portionGrams > drainedGrams || dailyCups < 0 || upcharge < 0) throw new RangeError('Invalid calculator inputs');
  const servingsPerPack = drainedGrams / portionGrams;
  const costPerServing = product.price / servingsPerPack;
  const contributionPerCup = upcharge - costPerServing;
  const monthlyCups = dailyCups * 30;
  return { costPerServing, contributionPerCup, monthlyCups, monthlyProfit: Math.round(monthlyCups * contributionPerCup), annualProfit: Math.round(dailyCups * 365 * contributionPerCup), packsNeeded: Math.ceil(monthlyCups / servingsPerPack), marginPercent: upcharge ? Math.round(contributionPerCup / upcharge * 100) : 0 };
}

export default function RoiCalculator({ lang }) {
  const isTh = lang === 'th';
  const [dailyCups, setDailyCups] = useState(50);
  const [upcharge, setUpcharge] = useState(20);

  const [productId, setProductId] = useState('barley');
  const [portionGrams, setPortionGrams] = useState(15);
  const product = PRODUCTS.find(p => p.id === productId);
  const { costPerServing, contributionPerCup, monthlyCups, monthlyProfit, annualProfit, packsNeeded, marginPercent } = calculateUplift(product, portionGrams, dailyCups, upcharge);

  const lineQuoteMsg = isTh
    ? `สนใจ${product.nameTh} ประมาณเดือนละ ${packsNeeded} แพ็ค (${monthlyCups} แก้ว) ขอราคาส่งหน่อย`
    : `Hello, I would like to enquire about wholesale pricing for ~${packsNeeded} packs/month of BlessMe ${product.name} (~${monthlyCups} cups/month).`;

  const lineUrl = `https://line.me/R/ti/p/@blessmethailand?text=${encodeURIComponent(lineQuoteMsg)}`;

  return (
    <div className="w-full bg-[#1E3526] text-white rounded-[28px] p-6 sm:p-10 md:p-12 border border-[#3B6146]/40 shadow-[0_24px_60px_rgba(30,53,38,0.16)] relative overflow-hidden mb-10 sm:mb-12">

      {/* Subtle warm editorial corner light */}
      <div className="absolute -top-28 -right-28 w-80 h-80 bg-[#C5A869]/15 rounded-full blur-[90px] pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

        {/* Left Column: Sliders & Controls */}
        <div className="lg:col-span-7 flex flex-col">

          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#E5C378] mb-3">
            <span className="w-4 h-px bg-[#E5C378]" />
            <span>{isTh ? 'ลองคำนวณกำไรร้าน' : 'B2B Profit Uplift Calculator'}</span>
          </div>

          <h2 className="font-['Fraunces'] text-2xl sm:text-4xl font-semibold leading-tight text-white mb-3">
            {isTh ? 'ใส่ท็อปปิ้งแล้วร้านได้กำไรเพิ่มเท่าไหร่' : 'Calculate Your Monthly Menu Uplift'}
          </h2>
          <p className="text-white/70 text-sm sm:text-base mb-6 sm:mb-8 font-normal leading-relaxed">
            {isTh
              ? 'เลือกรส ขนาดตัก และจำนวนแก้วต่อวัน เพื่อดูส่วนต่างกำไรจากท็อปปิ้ง (คำนวณเฉพาะต้นทุนท็อปปิ้ง ยังไม่หักค่าแรง ค่าส่ง และของเสีย)'
              : `Illustration: ${product.price} THB per ${product.packSize} pack, ${product.drainedWeight} drained, ${portionGrams}g per serving. Contribution before labour, shipping, tax, waste and other expenses — not net profit. Assumes sales every day.`}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-5">
            <label className="text-xs font-semibold uppercase tracking-wider text-white/75">
              {isTh ? 'เลือกรสสินค้า' : 'Product'}
              <select
                className="block w-full bg-[#15281C] text-white text-sm font-medium px-4 py-3 rounded-xl border border-white/12 mt-2 focus:outline-none focus:border-[#E5C378]"
                value={productId}
                onChange={e => setProductId(e.target.value)}
              >
                {PRODUCTS.map(p => <option key={p.id} value={p.id}>{isTh ? p.nameTh : p.name} · ฿{p.price}</option>)}
              </select>
            </label>
            <label className="text-xs font-semibold uppercase tracking-wider text-white/75">
              {isTh ? 'ตักต่อแก้ว (เนื้อไม่รวมน้ำ)' : 'Drained portion'}
              <select
                className="block w-full bg-[#15281C] text-white text-sm font-medium px-4 py-3 rounded-xl border border-white/12 mt-2 focus:outline-none focus:border-[#E5C378]"
                value={portionGrams}
                onChange={e => setPortionGrams(Number(e.target.value))}
              >
                {[15, 20, 25].map(g => <option key={g} value={g}>{g}{isTh ? ' กรัม / แก้ว' : 'g / cup'}</option>)}
              </select>
            </label>
          </div>

          {/* Slider 1: Daily Cups */}
          <div className="mb-5 bg-white/[0.04] p-5 rounded-2xl border border-white/10">
            <div className="flex justify-between items-baseline mb-3.5">
              <label htmlFor="daily-cups" className="text-sm font-medium text-white/90">
                {isTh ? 'จำนวนแก้วที่เพิ่มท็อปปิ้งต่อวัน' : 'Daily Boba Cups Sold'}
              </label>
              <span className="text-2xl sm:text-3xl font-bold text-[#E5C378] font-['Fraunces'] tabular-nums">
                {dailyCups} <span className="text-xs sm:text-sm font-normal text-white/65">{isTh ? 'แก้ว/วัน' : 'cups/day'}</span>
              </span>
            </div>
            <input
              id="daily-cups"
              type="range"
              min="10"
              max="300"
              step="5"
              value={dailyCups}
              onChange={(e) => setDailyCups(Number(e.target.value))}
              className="bm-range w-full touch-pan-x"
            />
            <div className="flex justify-between text-[11px] text-white/45 mt-2 tabular-nums">
              <span>10 {isTh ? 'แก้ว' : 'cups'}</span>
              <span>150 {isTh ? 'แก้ว' : 'cups'}</span>
              <span>300 {isTh ? 'แก้ว' : 'cups'}</span>
            </div>
          </div>

          {/* Control 2: Menu Upcharge */}
          <div className="bg-white/[0.04] p-5 rounded-2xl border border-white/10">
            <div className="flex justify-between items-baseline mb-3.5">
              <div className="text-sm font-medium text-white/90">
                {isTh ? 'ตั้งราคาท็อปปิ้งเพิ่มบนเมนู' : 'Menu Upcharge Price'}
              </div>
              <span className="text-2xl sm:text-3xl font-bold text-[#E5C378] font-['Fraunces'] tabular-nums">
                +{upcharge} <span className="text-xs sm:text-sm font-normal text-white/65">฿ / {isTh ? 'แก้ว' : 'cup'}</span>
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[15, 20, 25, 30].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setUpcharge(val)}
                  className={`min-h-[44px] py-2.5 rounded-xl font-semibold text-sm transition-all tabular-nums ${
                    upcharge === val
                      ? 'bg-[#E5C378] text-[#1E3526] shadow-md'
                      : 'bg-white/8 text-white/80 hover:bg-white/15 border border-white/8'
                  }`}
                >
                  +{val} THB
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: ROI Results Display Card */}
        <div className="lg:col-span-5 bg-[#15281C] rounded-[24px] p-6 sm:p-8 border border-white/10 shadow-xl flex flex-col justify-between">

          <div>
            <div className="text-xs font-semibold text-white/55 uppercase tracking-wider mb-2">
              {isTh ? 'ส่วนต่างกำไรเพิ่มจากท็อปปิ้ง' : 'Estimated Contribution'}
            </div>

            {/* Big Monthly Number */}
            <div className="my-2">
              <div className="text-xs text-[#E5C378] font-medium mb-1">{isTh ? 'ต่อเดือน (30 วัน)' : 'Monthly Contribution (30 Days)'}</div>
              <div className="text-4xl sm:text-5xl font-bold text-white font-['Fraunces'] tracking-tight tabular-nums">
                +฿{monthlyProfit.toLocaleString(isTh ? 'th-TH' : 'en-US')}
              </div>
            </div>

            {/* Annual Uplift */}
            <div className="pb-5 mb-5 border-b border-white/10 tabular-nums">
              <span className="text-xs text-white/55">{isTh ? 'ทั้งปี (365 วัน): ' : 'Annual Contribution (365 Days): '}</span>
              <strong className="text-sm text-[#E5C378] font-semibold">+฿{annualProfit.toLocaleString(isTh ? 'th-TH' : 'en-US')} / {isTh ? 'ปี' : 'yr'}</strong>
            </div>

            {/* Breakdown Metrics */}
            <div className="space-y-3 text-sm tabular-nums">
              <div className="flex justify-between text-white/75">
                <span>{isTh ? `ต้นทุนต่อแก้ว (${portionGrams} กรัม)` : `Portion Cost (${portionGrams}g)`}</span>
                <span className="font-semibold text-white">~฿{costPerServing.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-white/75">
                <span>{isTh ? 'กำไรต่อแก้ว' : 'Contribution per Cup'}</span>
                <span className="font-semibold text-[#E5C378]">{isTh ? `+฿${contributionPerCup.toFixed(2)} (${marginPercent}%)` : `+฿${contributionPerCup.toFixed(2)} (${marginPercent}% Margin)`}</span>
              </div>
              <div className="flex justify-between text-white/75">
                <span>{isTh ? 'ประมาณการสั่งต่อเดือน' : 'Estimated Order / Mo'}</span>
                <span className="font-semibold text-white">~{packsNeeded} {isTh ? 'แพ็ค' : 'packs (500g)'}</span>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col gap-3">
            <a
              href={lineUrl}
              data-contact-intent="quote"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-6 rounded-full bg-[#E5C378] hover:bg-[#d8b463] text-[#1E3526] font-semibold text-center text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-md transition-colors"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#06c755]" aria-hidden="true" />
              <span>{isTh ? `ทัก LINE สั่ง ${packsNeeded} แพ็ค/เดือน` : `Enquire Wholesale (${packsNeeded} packs/mo)`}</span>
            </a>

            <a
              href={buildPath({ page: 'About us', lang })}
              className="w-full py-3 px-6 rounded-full bg-white/8 hover:bg-white/15 border border-white/10 text-white/90 font-medium text-center text-xs sm:text-sm transition-colors"
            >
              {isTh ? 'หรือส่งแบบฟอร์มสอบถาม' : 'Or send enquiry form'}
            </a>
          </div>

        </div>

      </div>

    </div>
  );
}
