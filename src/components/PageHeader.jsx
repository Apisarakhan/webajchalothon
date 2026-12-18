import React from 'react';
import { ChevronRight } from 'lucide-react';

function PageHeader({ lang, eyebrow, title, subtitle, metaItems = [], onGoHome }) {
  return (
    <div className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-slate-500 mb-3"
        >
          <button
            type="button"
            onClick={onGoHome}
            className="hover:text-[#0B4F43] transition-colors cursor-pointer"
          >
            {lang === 'th' ? 'หน้าหลัก' : 'Overview'}
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
          <span className="font-medium text-slate-800">{title}</span>
        </nav>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="font-mono-code text-[11px] font-semibold tracking-[0.16em] text-[#0B4F43] uppercase">
              {eyebrow}
            </p>
            <h1 className="font-formal fluid-page-title font-bold text-slate-900 mt-1">
              {title}
            </h1>
            {subtitle && (
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>

          {metaItems.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {metaItems.map((meta) => (
                <div
                  key={meta.label}
                  className="px-3.5 py-2 rounded-md bg-[#F7F8F7] border border-slate-200 flex items-baseline gap-2"
                >
                  <span className="font-mono-code text-base font-bold text-[#0B4F43]">
                    {meta.value}
                  </span>
                  <span className="text-xs text-slate-600">{meta.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PageHeader;
