import React from 'react';
import {
  Brain,
  ScanEye,
  FileText,
  Sparkles,
  Cpu,
  Database,
  Globe,
  Code,
  BookOpen,
} from 'lucide-react';

const ICON_MAP = {
  Brain,
  ScanEye,
  FileText,
  Sparkles,
  Cpu,
  Database,
  Globe,
  Code,
  BookOpen,
};

function ResearchDomains({ lang, text, domains }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
      <div className="mb-5">
        <p className="font-mono-code text-[11px] font-semibold tracking-[0.16em] text-[#0B4F43] uppercase">
          {text.domains.eyebrow}
        </p>
        <h2 className="font-formal fluid-section-title font-bold text-slate-900 mt-1">
          {text.domains.title}
        </h2>
        <p className="text-sm text-slate-600 mt-1">{text.domains.subtitle}</p>
      </div>

      {/* ใช้ gap-px เพื่อให้เส้นแบ่ง 1px คมสวยเสมอทั้งแบบ 1, 2 และ 4 คอลัมน์ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 rounded-lg border border-slate-200 overflow-hidden">
        {domains.map((domain) => {
          const IconComponent = ICON_MAP[domain.icon] || Brain;
          return (
            <div
              key={domain.id}
              className="group bg-white p-5 sm:p-6 hover:bg-[#F9FAFA] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="w-9 h-9 rounded-md bg-[#F2F6F5] text-[#0B4F43] border border-[#0B4F43]/15 group-hover:bg-[#0B4F43] group-hover:text-white flex items-center justify-center transition-colors mb-4">
                  <IconComponent className="w-4 h-4" />
                </div>
                <h3 className="text-[15px] font-bold text-slate-900 leading-snug">
                  {lang === 'th' ? domain.titleTh : domain.titleEn}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  {lang === 'th' ? domain.descTh : domain.descEn}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-slate-100">
                {domain.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-code text-[11px] text-slate-600 bg-slate-100 px-2 py-0.5 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default ResearchDomains;
