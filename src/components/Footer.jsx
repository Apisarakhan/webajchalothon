import React from 'react';
import { Mail, Phone } from 'lucide-react';

function Footer({ lang, text, profile, info, onNavigate }) {
  const year = new Date().getFullYear();

  const quickLinks = [
    { id: 'overview', label: text.nav.overview },
    { id: 'background', label: text.nav.background },
    { id: 'research', label: text.nav.research },
    { id: 'publications', label: text.nav.publications },
    { id: 'speaking', label: text.nav.speaking },
    { id: 'contact', label: text.nav.contact },
  ];

  return (
    <footer className="bg-white border-t border-slate-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-200/80">
          <div className="md:col-span-5">
            <p className="font-formal text-base font-bold text-slate-900">
              {lang === 'th' ? profile.nameTh : profile.nameEn}
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              {lang === 'th' ? profile.nameEn : profile.nameTh}
            </p>
            <p className="text-xs text-slate-600 mt-3 leading-relaxed max-w-md">
              {`${info.department} ${info.faculty} ${info.university}`}
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              {lang === 'th' ? 'เมนูหน้าเว็บ' : 'Pages'}
            </h3>
            <div className="grid grid-cols-2 gap-y-2 gap-x-4">
              {quickLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className="text-left text-xs sm:text-sm text-slate-600 hover:text-[#0B4F43] transition-colors cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              {lang === 'th' ? 'ติดต่อ' : 'Contact'}
            </h3>
            <div className="space-y-2 text-xs sm:text-sm">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-2 text-slate-700 hover:text-[#0B4F43] transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5 text-[#0B4F43] shrink-0" />
                <span>{profile.email}</span>
              </a>
              <a
                href={`tel:${profile.phoneHref}`}
                className="flex items-center gap-2 text-slate-700 hover:text-[#0B4F43] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#0B4F43] shrink-0" />
                <span>{profile.phone}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <span>{`${info.faculty}, ${info.university}`}</span>
          <span className="font-mono-code">
            &copy; {year} {profile.nameEn}
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
