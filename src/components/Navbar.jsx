import React, { useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';

function Navbar({ lang, onToggleLang, text, profile, info, currentPage, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'overview', label: text.nav.overview },
    { id: 'background', label: text.nav.background },
    { id: 'research', label: text.nav.research },
    { id: 'publications', label: text.nav.publications },
    { id: 'speaking', label: text.nav.speaking },
    { id: 'contact', label: text.nav.contact },
  ];

  const handleSelect = (pageId) => {
    setMobileOpen(false);
    onNavigate(pageId);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      {/* แถบสถาบันด้านบนสุด */}
      <div className="bg-[#0B4F43] text-white/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between text-[11px] tracking-wide">
          <span className="truncate font-medium">
            {`${info.university}  |  ${info.faculty}`}
          </span>
          <span className="hidden sm:inline text-white/70 font-mono-code text-[10px]">
            FACULTY PROFILE
          </span>
        </div>
      </div>

      {/* แถบเมนูนำทางหลัก */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => handleSelect('overview')}
          className="text-left min-w-0 group cursor-pointer"
        >
          <div className="font-formal text-sm sm:text-[15px] font-bold text-slate-900 group-hover:text-[#0B4F43] transition-colors truncate">
            {lang === 'th' ? profile.nameTh : profile.nameEn}
          </div>
          <div className="text-[11px] text-slate-500 truncate">
            {info.department}
          </div>
        </button>

        {/* เมนูหลัก: แท็บเล็ตและคอม */}
        <nav
          className="hidden md:flex items-center h-full gap-1 lg:gap-2"
          aria-label="Main Navigation"
        >
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative h-full inline-flex items-center px-2.5 lg:px-3 text-xs lg:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#0B4F43] font-semibold'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-2 right-2 h-[2px] bg-[#0B4F43]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* ปุ่มสลับภาษา + เมนูมือถือ */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-slate-300 bg-white text-xs font-medium text-slate-700 hover:border-[#0B4F43] hover:text-[#0B4F43] transition-colors cursor-pointer"
            title="Switch Language (TH / EN)"
          >
            <Globe className="w-3.5 h-3.5 text-[#0B4F43]" />
            <span className="font-semibold">{lang === 'th' ? 'TH' : 'EN'}</span>
            <span className="text-slate-300">|</span>
            <span className="text-slate-400">{lang === 'th' ? 'EN' : 'TH'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="md:hidden p-1.5 rounded-md text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* เมนูบนมือถือ */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 py-2.5 space-y-0.5 shadow-sm">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-full text-left block px-3 py-2 rounded-md text-sm transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-slate-100 text-[#0B4F43] font-semibold border-l-2 border-[#0B4F43]'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}

export default Navbar;
