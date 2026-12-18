import React, { useState, useMemo } from 'react';
import { Search, MapPin } from 'lucide-react';
import PageHeader from './PageHeader';

function SpeakingSection({ lang, text, items, onGoHome }) {
  const [searchText, setSearchText] = useState('');

  const filteredItems = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.place.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q) ||
        item.yearTh.toLowerCase().includes(q) ||
        item.yearEn.toLowerCase().includes(q)
    );
  }, [items, searchText]);

  return (
    <div className="animate-page-enter">
      <PageHeader
        lang={lang}
        eyebrow={text.speaking.eyebrow}
        title={text.speaking.title}
        subtitle={text.speaking.subtitle}
        metaItems={[
          {
            value: items.length,
            label: lang === 'th' ? 'รายการทั้งหมด' : 'Total Records',
          },
        ]}
        onGoHome={onGoHome}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <p className="text-xs sm:text-sm text-slate-500">
            {lang === 'th'
              ? `แสดง ${filteredItems.length} จาก ${items.length} รายการ`
              : `Showing ${filteredItems.length} of ${items.length} records`}
          </p>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder={text.speaking.searchPlaceholder}
              className="w-full sm:w-80 pl-9 pr-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0B4F43] focus:ring-1 focus:ring-[#0B4F43]"
            />
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="bg-white rounded-lg border border-slate-200 p-10 text-center text-slate-500 text-sm">
            {text.speaking.empty}
          </div>
        ) : (
          /* ปรับเป็น 1 คอลัมน์บนจอเล็ก และ 2 คอลัมน์เส้นตารางคมชัดบนจอกว้าง */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-slate-200 rounded-lg border border-slate-200 overflow-hidden">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="bg-white p-5 hover:bg-[#FAFBFB] transition-colors flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono-code text-xs font-semibold text-[#0B4F43]">
                      {lang === 'th' ? item.yearTh : item.yearEn}
                    </span>
                    <span className="font-mono-code text-[11px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                      {item.tag}
                    </span>
                  </div>
                  <h2 className="text-sm sm:text-[15px] font-bold text-slate-900 leading-snug">
                    {item.title}
                  </h2>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 flex items-start gap-1.5 pt-3 border-t border-slate-100">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                  <span>{item.place}</span>
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default SpeakingSection;
