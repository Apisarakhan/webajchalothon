import React from 'react';
import { ArrowRight, FlaskConical, BookOpen } from 'lucide-react';

function HomeHighlights({
  lang,
  research,
  publications,
  onNavigate,
  onSelectItem,
}) {
  const recentResearch = research.slice(0, 3);
  const recentPublications = publications.slice(0, 3);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6">
        {/* โครงการวิจัยล่าสุด */}
        <div className="bg-white rounded-lg border border-slate-200 flex flex-col">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-2">
            <h2 className="font-formal text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
              <FlaskConical className="w-4 h-4 text-[#0B4F43]" />
              {lang === 'th' ? 'โครงการวิจัยล่าสุด' : 'Recent Research'}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('research')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B4F43] hover:underline cursor-pointer shrink-0"
            >
              <span>
                {lang === 'th'
                  ? `ดูทั้งหมด (${research.length})`
                  : `View all (${research.length})`}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-slate-100 flex-1">
            {recentResearch.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectItem({ kind: 'research', data: item })}
                className="w-full text-left p-5 hover:bg-[#FAFBFB] transition-colors group cursor-pointer"
              >
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span
                    className={`text-[11px] font-semibold px-2 py-0.5 rounded ${
                      item.status === 'ongoing'
                        ? 'bg-[#0B4F43] text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {lang === 'th' ? item.yearTh : item.yearEn}
                  </span>
                  <span className="text-xs text-slate-500">
                    {lang === 'th' ? item.roleTh : item.roleEn}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#0B4F43] transition-colors leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1 truncate">
                  {item.partner}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* ผลงานวิชาการล่าสุด */}
        <div className="bg-white rounded-lg border border-slate-200 flex flex-col">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-2">
            <h2 className="font-formal text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#0B4F43]" />
              {lang === 'th' ? 'ผลงานวิชาการล่าสุด' : 'Recent Publications'}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('publications')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B4F43] hover:underline cursor-pointer shrink-0"
            >
              <span>
                {lang === 'th'
                  ? `ดูทั้งหมด (${publications.length})`
                  : `View all (${publications.length})`}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-slate-100 flex-1">
            {recentPublications.map((pub) => (
              <button
                key={pub.id}
                type="button"
                onClick={() => onSelectItem({ kind: 'publication', data: pub })}
                className="w-full text-left p-5 hover:bg-[#FAFBFB] transition-colors group cursor-pointer"
              >
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="font-mono-code text-xs font-bold text-[#0B4F43]">
                    {pub.year}
                  </span>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                    {pub.type === 'journal' ? 'Journal' : 'Conference'}
                  </span>
                  <span className="font-mono-code text-[11px] text-slate-400">
                    {pub.publisher}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#0B4F43] transition-colors leading-snug">
                  {pub.title}
                </h3>
                <p className="text-xs text-slate-500 italic mt-1 truncate">
                  {pub.source}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeHighlights;
