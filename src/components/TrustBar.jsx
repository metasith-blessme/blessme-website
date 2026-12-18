import React from 'react';
import RoiCalculator from './RoiCalculator';
import { T } from '../constants/translations';

export default function TrustBar({ lang }) {
  const isTh = lang === 'th';

  const pillars = [
    {
      figure: '4.50฿',
      unit: isTh ? 'ต้นทุนเฉลี่ย / แก้ว' : 'avg cost / serving',
      title: isTh ? 'ต้นทุนชัด กำไรต่อแก้วสูง' : 'Clear, High-Margin Unit Economics',
      desc: isTh
        ? 'แพ็คเดียวตักได้ประมาณ 20 แก้ว (แก้วละ 15 กรัม) ต้นทุน 4.50 บาท โมจิโยเกิร์ต 6 บาท ตั้งราคาบวกเพิ่ม 20–35 บาทสบาย ๆ'
        : 'Each pack has 300g drained weight. At 15g per portion it yields 20 servings: 4.50 THB for a 90 THB pack or 6.00 THB for Moji Yogurt, before other expenses.',
    },
    {
      figure: '0',
      unit: isTh ? 'นาทีต้ม · ตักเสิร์ฟทันที' : 'min boil · scoop & serve',
      title: isTh ? 'ไม่ต้องต้ม ไม่ต้องเฝ้าหม้อ' : 'Zero Kitchen Prep',
      desc: isTh
        ? `หน้าร้านยุ่งแค่ไหนก็ทันคิว แค่ฉีกซองตักใส่แก้วได้เลย ${T.th.storageUnopened} ${T.th.storageOpened}`
        : `No boiling required. ${T.en.storageUnopened} ${T.en.storageOpened}`,
    },
    {
      figure: '5/6',
      unit: isTh ? 'รสชาติเป็นวีแกน' : 'flavors are vegan',
      title: isTh ? 'ขายลูกค้าสายสุขภาพได้ง่าย' : 'Plant-Forward Menu Friendly',
      desc: isTh
        ? 'ทุกรสเป็นวีแกน ยกเว้นโมจิโยเกิร์ต เหมาะกับเมนูสายนมโอ๊ต ชาผลไม้ และกาแฟสเปเชียลตี้ ใครแพ้อาหารดูส่วนผสมบนฉลากก่อนนะ'
        : 'All toppings except Moji Yogurt are vegan. Check individual labels for ingredients and allergens.',
    },
    {
      figure: isTh ? '1 แพ็ค' : '1 Pack',
      unit: isTh ? 'ก็สั่งได้ · ส่งจากกทม.' : 'no minimum · Bangkok stock',
      title: isTh ? 'สต็อกพร้อมส่งในกรุงเทพฯ' : 'Ready Stock, Nationwide Delivery',
      desc: isTh
        ? 'ส่งได้ทุกจังหวัดทั่วไทย แพ็คเดียวก็ส่ง ร้านลองลงเมนูสักอาทิตย์ก่อนค่อยสั่งยกลังได้'
        : 'Central stock maintained year-round in Bangkok with fast dispatch across Thailand. No minimum order.',
    },
  ];

  return (
    <>
      {/* Full-width Editorial Dark Forest-Green Contrast Band (breaks white-on-cream monotony) */}
      <section className="relative z-10 w-full bg-[#1E3526] text-[#FAF6EF] py-20 lg:py-24 my-4">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 pb-10 border-b border-white/12">
            <div className="max-w-[700px]">
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#D8B872] mb-3">
                <span className="w-5 h-px bg-[#D8B872]" />
                <span>{isTh ? 'ออกแบบมาเพื่อหน้าร้านจริง' : 'B2B Wholesale Advantage'}</span>
              </div>
              <h2 className="font-['Fraunces'] text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight leading-tight">
                {isTh ? 'ทำไมร้านเครื่องดื่มถึงเลือกเบลสมี' : 'Why Leading Beverage & Dessert Brands Partner with BlessMe'}
              </h2>
            </div>
            <p className="text-base text-white/75 max-w-[400px] leading-relaxed lg:text-right">
              {isTh
                ? 'เราทำร้านเครื่องดื่มเองเหมือนกัน เลยคัดเฉพาะท็อปปิ้งที่ตักง่าย ต้นทุนชัด และส่งได้ไวจากกรุงเทพฯ'
                : 'Formulated to elevate drink margins, simplify kitchen operations, and help your brand introduce memorable, one-of-a-kind toppings.'}
            </p>
          </div>

          {/* 4 Big-Number Editorial Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {pillars.map((item, i) => (
              <div
                key={i}
                className="flex flex-col pt-6 border-t border-white/15 lg:border-t-0 lg:border-l lg:border-white/12 lg:pl-7 first:border-0 first:pt-0 lg:first:pl-0"
              >
                <div className="font-['Fraunces'] text-4xl sm:text-5xl font-semibold text-[#E5C378] tracking-tight leading-none tabular-nums">
                  {item.figure}
                </div>
                <div className="text-xs font-semibold uppercase tracking-wider text-white/60 mt-2 mb-5">
                  {item.unit}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2.5 leading-snug">
                  {item.title}
                </h3>
                <p className="text-[14.5px] text-white/72 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI Calculator & Sample Kit Section */}
      <section className="relative z-10 max-w-[1360px] mx-auto px-6 py-16 lg:px-12">
        <RoiCalculator lang={lang} />

        {/* Tasting Sample Kit Callout Banner */}
        <div className="rounded-[28px] bg-[#EFE8DC] border border-[#2B241E]/10 p-8 sm:p-12 text-[#2B241E] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-[600px]">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#3B6146] mb-3">
              <span className="w-4 h-px bg-[#3B6146]" />
              <span>{isTh ? 'ตัวอย่างฟรีสำหรับร้าน' : 'Tasting Sample Kit for Cafés'}</span>
            </div>
            <h3 className="font-['Fraunces'] text-2xl sm:text-3xl md:text-4xl font-semibold text-[#2B241E] mb-3 leading-tight">
              {isTh ? 'ชิมก่อน ค่อยลงเมนูจริง' : 'Request Free Samples by Email for Your Menu'}
            </h3>
            <p className="text-sm sm:text-base text-[#5C5248] leading-relaxed">
              {isTh
                ? 'ขอตัวอย่างฟรีได้ทางอีเมล เราส่งไปให้ถึงร้าน ลองชงกับเมนูจริงก่อนตัดสินใจสั่งขายส่ง'
                : 'Taste, evaluate texture, and develop signature pairings with your baristas before ordering bulk batches.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <a
              href="https://line.me/R/ti/p/@blessmethailand"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 bg-[#243E2C] text-white font-semibold text-sm rounded-full shadow-sm hover:bg-[#3B6146] transition-colors flex items-center gap-2.5"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#06c755]" aria-hidden="true" />
              <span>{isTh ? 'ทัก LINE สั่งของ' : 'Order enquiries via LINE'}</span>
            </a>

            <a
              href="mailto:Blessme.team@gmail.com?subject=Wholesale%20Sample%20Kit%20Request"
              data-contact-intent="sample"
              className="px-7 py-3.5 bg-white hover:bg-[#FAF6EF] border border-[#2B241E]/15 text-[#2B241E] font-semibold text-sm rounded-full transition-colors flex items-center gap-2"
            >
              <span>{isTh ? 'ขอตัวอย่างทางอีเมล' : 'Request free samples by email'}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
