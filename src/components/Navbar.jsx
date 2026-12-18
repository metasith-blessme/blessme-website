import React, { useState } from 'react';
import { T } from '../constants/translations';
import { buildPath } from '../lib/routing';
import SocialLinks from './SocialLinks';

const NAV_KEYS = ['Products', 'Customers', 'About us', 'Blog', 'FAQ'];

export default function Navbar({ page, setPage, lang, setLang }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = T[lang];
  const navigate = (p, e) => {
    if (e) {
      if (e.button || e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
    }
    setMenuOpen(false);
    setPage(p);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full backdrop-blur-xl bg-[#FAF6EF]/85 border-b border-[#2B241E]/8 transition-all duration-300">
        <nav className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 h-[76px] flex items-center justify-between gap-4" role="navigation" aria-label="Main navigation">
          
          {/* Brand */}
          <a className="flex items-center gap-3 cursor-pointer select-none shrink-0" href={buildPath({ page: 'Products', lang })} aria-label="BlessMe — go to homepage" onClick={(e) => navigate('Products', e)}>
            <picture>
              <source srcSet="/assets/logo-full.webp" type="image/webp" />
              <img src="/assets/logo-full.png" alt="BlessMe Thailand" className="h-[58px] md:h-[64px] w-auto object-contain" width="256" height="256" />
            </picture>
          </a>
          
          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {t.nav.map((l, i) => {
              const key = NAV_KEYS[i];
              const isActive = page === key;
              return (
                <a
                  key={key}
                  href={buildPath({ page: key, lang })}
                  className={`relative px-4 py-2 rounded-full text-[14.5px] font-medium tracking-wide transition-colors ${isActive ? 'text-[#243E2C] font-semibold bg-[#243E2C]/8' : 'text-[#2B241E]/70 hover:text-[#2B241E] hover:bg-[#2B241E]/4'}`}
                  onClick={(e) => navigate(key, e)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {l}
                </a>
              );
            })}
          </div>
          
          {/* Right Actions — clean & uncluttered */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <div className="hidden md:flex bg-[#EFE8DC] p-1 rounded-full border border-[#2B241E]/6" role="group" aria-label="Language">
              <button 
                className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors ${lang==='en' ? 'bg-white shadow-xs text-[#2B241E]' : 'text-[#2B241E]/55 hover:text-[#2B241E]'}`}
                onClick={() => setLang('en')} aria-pressed={lang==='en'}
              >
                EN
              </button>
              <button 
                className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors ${lang==='th' ? 'bg-white shadow-xs text-[#2B241E]' : 'text-[#2B241E]/55 hover:text-[#2B241E]'}`}
                onClick={() => setLang('th')} aria-pressed={lang==='th'}
              >
                TH
              </button>
            </div>
            
            <a
              href={buildPath({ page: 'Wholesale', lang })}
              className="hidden md:inline-flex whitespace-nowrap items-center justify-center px-5 py-2.5 bg-[#243E2C] text-[#FAF6EF] font-medium text-sm tracking-wide rounded-full hover:bg-[#3B6146] transition-colors shadow-[0_4px_14px_rgba(36,62,44,0.18)]"
              onClick={(e) => navigate('Wholesale', e)}
            >
              {t.wholesale}
            </a>
            
            {/* Hamburger */}
            <button 
              className="lg:hidden flex flex-col justify-center items-center w-10 h-10 space-y-1.5 focus:outline-none z-50 relative"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              <span className={`block w-6 h-0.5 bg-[#2B241E] rounded-full transition-transform duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-6 h-0.5 bg-[#2B241E] rounded-full transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-6 h-0.5 bg-[#2B241E] rounded-full transition-transform duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#FAF6EF]/98 backdrop-blur-3xl pt-28 px-6 pb-10 flex flex-col justify-between overflow-y-auto"
          role="dialog" aria-modal="true" aria-label="Mobile navigation"
        >
            <div className="flex flex-col gap-5">
              {t.nav.map((l, i) => {
                const key = NAV_KEYS[i];
                return (
                  <a 
                    key={key} 
                    href={buildPath({ page: key, lang })} 
                    onClick={(e) => navigate(key, e)} 
                    className={`text-3xl font-['Fraunces'] font-semibold transition-colors ${page === key ? 'text-[#3B6146]' : 'text-[#2B241E]/60'}`}
                    aria-current={page===key ? 'page' : undefined}
                  >
                    {l}
                  </a>
                );
              })}
            </div>
            
            <div className="mt-8 flex flex-col gap-4 border-t border-[#2B241E]/10 pt-6">
              <SocialLinks />
              <div className="flex bg-[#F1EADF] p-1 rounded-full" role="group" aria-label="Language">
                <button 
                  className={`flex-1 py-2.5 text-xs font-bold font-mono rounded-full transition-colors ${lang==='en' ? 'bg-white shadow-sm text-[#2B241E]' : 'text-[#2B241E]/50'}`}
                  onClick={() => setLang('en')}
                >
                  English (EN)
                </button>
                <button 
                  className={`flex-1 py-2.5 text-xs font-bold font-mono rounded-full transition-colors ${lang==='th' ? 'bg-white shadow-sm text-[#2B241E]' : 'text-[#2B241E]/50'}`}
                  onClick={() => setLang('th')}
                >
                  ภาษาไทย (TH)
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-3 mt-2">
                <a 
                  href="tel:+66828965199" 
                  className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-white border border-[#2B241E]/10 text-xs font-semibold text-[#2B241E]"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                  Call +66 82-896-5199
                </a>
                <a 
                  href="https://line.me/R/ti/p/@blessmethailand" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-[#06c755]/10 border border-[#06c755]/30 text-xs font-semibold text-[#06c755]"
                >
                  LINE @blessmethailand
                </a>
              </div>

              <a
                href={buildPath({ page: 'Wholesale', lang })}
                className="w-full py-4 bg-[#4E7C59] text-white font-semibold text-sm tracking-wide rounded-full shadow-[0_4px_16px_rgba(59,97,70,0.25)] mt-2 text-center block"
                onClick={(e) => navigate('Wholesale', e)}
              >
                {t.wholesale}
              </a>
            </div>
        </div>
      )}
    </>
  );
}
