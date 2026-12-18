import React, { useState, useMemo } from 'react';
import { Search, Quote, ExternalLink, RotateCcw } from 'lucide-react';
import PageHeader from './PageHeader';

function HighlightAuthors({ authors }) {
  const parts = authors.split(/(Chalothon Choot?hong)/gi);
  return (
    <span>
      {parts.map((part, idx) =>
        /Chalothon Choot?hong/i.test(part) ? (
          <strong key={idx} className="font-semibold text-slate-900">
            {part}
          </strong>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        )
      )}
    </span>
  );
}

function PublicationsSection({ lang, text, items, onSelectPublication, onGoHome }) {
  const [searchText, setSearchText] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [selectedYear, setSelectedYear] = useState(null);

  const journalCount = items.filter((p) => p.type === 'journal').length;
  const confCount = items.filter((p) => p.type === 'conference').length;

  const yearStats = useMemo(() => {
    const map = {};
    items.forEach((pub) => {
      if (pub.year) map[pub.year] = (map[pub.year] || 0) + 1;
    });
    return Object.entries(map)
      .sort(([a], [b]) => Number(a) - Number(b))
      .map(([year, count]) => ({ year, count }));
  }, [items]);

  const maxCount = Math.max(...yearStats.map((y) => y.count), 1);

  const filteredItems = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return items.filter((pub) => {
      const matchType = typeFilter === 'all' || pub.type === typeFilter;
      const matchYear = !selectedYear || pub.year === selectedYear;
      const matchQuery =
        !q ||
        pub.title.toLowerCase().includes(q) ||
        pub.source.toLowerCase().includes(q) ||
        pub.authors.toLowerCase().includes(q) ||
        pub.publisher.toLowerCase().includes(q) ||
        pub.year.includes(q);
      return matchType && matchYear && matchQuery;
    });
  }, [items, searchText, typeFilter, selectedYear]);

  return (
    <div className="animate-page-enter">
      <PageHeader
        lang={lang}
        eyebrow={text.publications.eyebrow}
        title={text.publications.title}
        subtitle={text.publications.subtitle}
        metaItems={[
          { value: journalCount, label: lang === 'th' ? 'วารสาร' : 'Journals' },
          { value: confCount, label: lang === 'th' ? 'ประชุมวิชาการ' : 'Conferences' },
        ]}
        onGoHome={onGoHome}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* กราฟจำนวนบทความแยกตามปี */}
        <div className="bg-white rounded-lg border border-slate-200 p-5 mb-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="text-xs font-semibold text-slate-600">
              {text.publications.byYear}
            </span>
            {selectedYear && (
              <button
                type="button"
                onClick={() => setSelectedYear(null)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B4F43] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                {text.publications.clearYear} ({selectedYear})
              </button>
            )}
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5 items-end h-24 pt-1">
            {yearStats.map(({ year, count }) => {
              const isSelected = selectedYear === year;
              const heightPct = Math.max(Math.round((count / maxCount) * 100), 22);
              return (
                <button
                  key={year}
                  type="button"
                  onClick={() => setSelectedYear(isSelected ? null : year)}
                  className="group flex flex-col items-center justify-end h-full gap-1 cursor-pointer"
                  title={`${year}: ${count}`}
                >
                  <span
                    className={`font-mono-code text-[11px] font-semibold transition-colors ${
                      isSelected
                        ? 'text-[#0B4F43]'
                        : 'text-slate-400 group-hover:text-slate-800'
                    }`}
                  >
                    {count}
                  </span>
                  <div className="w-full max-w-[40px] bg-slate-100 rounded-t h-14 flex items-end overflow-hidden">
                    <div
                      style={{ height: `${heightPct}%` }}
                      className={`w-full rounded-t transition-all duration-300 ${
                        isSelected
                          ? 'bg-slate-900'
                          : 'bg-[#0B4F43]/80 group-hover:bg-[#0B4F43]'
                      }`}
                    />
                  </div>
                  <span
                    className={`font-mono-code text-[11px] transition-colors ${
                      isSelected ? 'text-slate-900 font-bold' : 'text-slate-500'
                    }`}
                  >
                    {year}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ตัวกรองประเภทและช่องค้นหา */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
          <div className="inline-flex flex-wrap bg-slate-200/70 p-0.5 rounded-md self-start">
            {[
              { id: 'all', label: `${text.publications.all} (${items.length})` },
              { id: 'journal', label: `${text.publications.journal} (${journalCount})` },
              { id: 'conference', label: `${text.publications.conference} (${confCount})` },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setTypeFilter(f.id)}
                className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
                  typeFilter === f.id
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
              placeholder={text.publications.searchPlaceholder}
              className="w-full md:w-80 pl-9 pr-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0B4F43] focus:ring-1 focus:ring-[#0B4F43]"
            />
          </div>
        </div>

        {/* รายการบทความ: ปรับปุ่มไปอยู่ด้านขวาบนจอกว้างเพื่อบาลานซ์พื้นที่ */}
        {filteredItems.length === 0 ? (
          <div className="bg-white rounded-lg border border-slate-200 p-10 text-center text-slate-500 text-sm">
            {text.publications.empty}
          </div>
        ) : (
          <div className="bg-white rounded-lg border border-slate-200 divide-y divide-slate-200">
            {filteredItems.map((pub) => (
              <article
                key={pub.id}
                className="group p-5 hover:bg-[#FAFBFB] transition-colors"
              >
                <div className="flex flex-col sm:flex-row lg:items-start gap-3 sm:gap-5">
                  <div className="sm:w-24 shrink-0 flex sm:flex-col items-center sm:items-start gap-2 sm:gap-1 sm:border-r sm:border-slate-100 sm:pr-4">
                    <span className="font-mono-code text-base font-bold text-[#0B4F43]">
                      {pub.year}
                    </span>
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded ${
                        pub.type === 'journal'
                          ? 'bg-[#F2F6F5] text-[#0B4F43] border border-[#0B4F43]/20'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {pub.type === 'journal' ? 'Journal' : 'Conference'}
                    </span>
                    <span className="font-mono-code text-[11px] text-slate-400">
                      {pub.publisher}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h2 className="text-[15px] font-bold text-slate-900 group-hover:text-[#0B4F43] transition-colors leading-snug max-w-3xl">
                      {pub.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed max-w-3xl">
                      <HighlightAuthors authors={pub.authors} />
                    </p>
                    <p className="text-xs sm:text-sm text-slate-500 italic mt-1">
                      {pub.source}
                    </p>
                  </div>

                  <div className="flex flex-wrap lg:flex-col items-start lg:items-end gap-2 pt-1 lg:pt-0 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        onSelectPublication({ kind: 'publication', data: pub })
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white border border-slate-300 text-xs font-semibold text-slate-700 hover:border-[#0B4F43] hover:text-[#0B4F43] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Quote className="w-3.5 h-3.5 text-[#0B4F43]" />
                      {text.publications.cite}
                    </button>

                    {pub.doi && (
                      <a
                        href={pub.doi}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#F2F6F5] border border-[#0B4F43]/25 text-xs font-semibold text-[#0B4F43] hover:bg-[#0B4F43] hover:text-white transition-colors whitespace-nowrap"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        {text.publications.openDoi}
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default PublicationsSection;
