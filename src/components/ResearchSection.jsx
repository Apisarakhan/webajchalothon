import React, { useState, useMemo } from 'react';
import { Search, ArrowRight, Building2, UserCheck } from 'lucide-react';
import PageHeader from './PageHeader';

function ResearchSection({ lang, text, items, onSelectResearch, onGoHome }) {
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const ongoingCount = items.filter((i) => i.status === 'ongoing').length;
  const completedCount = items.filter((i) => i.status === 'completed').length;

  const filteredItems = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return items.filter((item) => {
      const matchStatus = statusFilter === 'all' || item.status === statusFilter;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.partner.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.detailsTh.toLowerCase().includes(q) ||
        item.detailsEn.toLowerCase().includes(q) ||
        item.yearTh.toLowerCase().includes(q) ||
        item.yearEn.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [items, searchText, statusFilter]);

  const filters = [
    { id: 'all', label: `${text.research.all} (${items.length})` },
    { id: 'ongoing', label: `${text.research.ongoing} (${ongoingCount})` },
    { id: 'completed', label: `${text.research.completed} (${completedCount})` },
  ];

  return (
    <div className="animate-page-enter">
      <PageHeader
        lang={lang}
        eyebrow={text.research.eyebrow}
        title={text.research.title}
        subtitle={text.research.subtitle}
        metaItems={[
          { value: ongoingCount, label: text.research.ongoing },
          { value: completedCount, label: text.research.completed },
        ]}
        onGoHome={onGoHome}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div className="inline-flex flex-wrap bg-slate-200/70 p-0.5 rounded-md self-start">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setStatusFilter(f.id)}
                className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  statusFilter === f.id
                    ? 'bg-white text-[#0B4F43] shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder={text.research.searchPlaceholder}
              className="w-full sm:w-72 pl-9 pr-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0B4F43] focus:ring-1 focus:ring-[#0B4F43]"
            />
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="bg-white rounded-lg border border-slate-200 p-10 text-center text-slate-500 text-sm">
            {text.research.empty}
          </div>
        ) : (
          /* ปรับจำนวนคอลัมน์ตามพื้นที่: มือถือ 1 / แท็บเล็ต 2 / จอกว้าง 3 */
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-5">
            {filteredItems.map((item) => {
              const isOngoing = item.status === 'ongoing';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectResearch({ kind: 'research', data: item })}
                  className="group text-left bg-white rounded-lg border border-slate-200 p-5 hover:border-[#0B4F43]/60 hover:shadow-sm transition-all flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[11px] font-semibold px-2 py-0.5 rounded ${
                            isOngoing
                              ? 'bg-[#0B4F43] text-white'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {isOngoing ? text.research.activeBadge : text.research.doneBadge}
                        </span>
                        <span className="font-mono-code text-xs text-slate-500">
                          {lang === 'th' ? item.yearTh : item.yearEn}
                        </span>
                      </div>

                      <span className="font-mono-code text-[11px] text-slate-500">
                        {item.category}
                      </span>
                    </div>

                    <h2 className="text-[15px] font-bold text-slate-900 group-hover:text-[#0B4F43] transition-colors leading-snug">
                      {item.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                      {lang === 'th' ? item.detailsTh : item.detailsEn}
                    </p>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-500">
                      <span className="inline-flex items-center gap-1 font-medium text-slate-700">
                        <UserCheck className="w-3.5 h-3.5 text-[#0B4F43]" />
                        {lang === 'th' ? item.roleTh : item.roleEn}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5 text-slate-400" />
                        {item.partner}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1 font-semibold text-[#0B4F43]">
                      {text.research.viewDetail}
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

export default ResearchSection;
