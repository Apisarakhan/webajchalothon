import React, { useEffect, useState } from 'react';
import { X, Copy, Check, ExternalLink, Building2, UserCheck } from 'lucide-react';

function DetailModal({ lang, text, selectedItem, onClose, onNotify }) {
  const [citeFormat, setCiteFormat] = useState('standard');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCiteFormat('standard');
    setCopied(false);
  }, [selectedItem]);

  useEffect(() => {
    if (!selectedItem) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedItem, onClose]);

  if (!selectedItem) return null;

  const { kind, data } = selectedItem;
  const isResearch = kind === 'research';

  const activeCitationText =
    !isResearch && citeFormat === 'bibtex' ? data.bibtex : data.fullCitation;

  const handleCopy = () => {
    if (navigator.clipboard && activeCitationText) {
      navigator.clipboard.writeText(activeCitationText);
      setCopied(true);
      onNotify?.(
        citeFormat === 'bibtex'
          ? lang === 'th'
            ? 'คัดลอก BibTeX แล้ว'
            : 'BibTeX copied'
          : lang === 'th'
          ? 'คัดลอก Citation แล้ว'
          : 'Citation copied'
      );
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="faculty-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        className="absolute inset-0 bg-slate-900/55 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="animate-modal-pop relative z-10 w-full max-w-2xl bg-white rounded-lg shadow-xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-5 bg-[#F8F9F8] border-b border-slate-200 flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="font-mono-code text-xs font-semibold px-2 py-0.5 rounded bg-[#0B4F43] text-white">
                {isResearch
                  ? lang === 'th'
                    ? data.yearTh
                    : data.yearEn
                  : data.year}
              </span>
              <span className="text-xs font-medium px-2 py-0.5 rounded bg-slate-200/80 text-slate-700">
                {isResearch
                  ? data.category
                  : data.type === 'journal'
                  ? 'Journal Article'
                  : 'Conference Proceedings'}
              </span>
            </div>

            <h3
              id="faculty-modal-title"
              className="font-formal text-base sm:text-lg font-bold text-slate-900 leading-snug"
            >
              {data.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={text.modal.close}
            className="shrink-0 w-8 h-8 rounded-md bg-slate-200/70 text-slate-600 hover:bg-slate-300 hover:text-slate-900 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[68vh] overflow-y-auto">
          {isResearch ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="rounded-md bg-[#F8F9F8] border border-slate-200 p-4">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                    {text.modal.roleLabel}
                  </div>
                  <div className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <UserCheck className="w-4 h-4 text-[#0B4F43]" />
                    {lang === 'th' ? data.roleTh : data.roleEn}
                  </div>
                </div>

                <div className="rounded-md bg-[#F8F9F8] border border-slate-200 p-4">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                    Partner / Sponsor
                  </div>
                  <div className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-[#0B4F43]" />
                    {data.partner}
                  </div>
                </div>
              </div>

              <div className="rounded-md bg-[#F2F6F5] border border-[#0B4F43]/15 p-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#0B4F43] mb-1.5">
                  {text.modal.partnerLabel}
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {lang === 'th' ? data.detailsTh : data.detailsEn}
                </p>
              </div>
            </>
          ) : (
            <>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                  {text.modal.venueLabel}
                </div>
                <p className="text-sm font-semibold text-slate-800 italic">
                  {data.source} ({data.publisher})
                </p>
              </div>

              <div className="rounded-md bg-[#F8F9F8] border border-slate-200 overflow-hidden">
                <div className="px-4 py-2.5 bg-slate-100 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex bg-slate-200/80 p-0.5 rounded">
                    <button
                      type="button"
                      onClick={() => {
                        setCiteFormat('standard');
                        setCopied(false);
                      }}
                      className={`px-3 py-1 rounded-xs text-xs font-semibold transition-colors cursor-pointer ${
                        citeFormat === 'standard'
                          ? 'bg-white text-[#0B4F43] shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      APA / Full Citation
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCiteFormat('bibtex');
                        setCopied(false);
                      }}
                      className={`px-3 py-1 rounded-xs text-xs font-semibold transition-colors cursor-pointer ${
                        citeFormat === 'bibtex'
                          ? 'bg-white text-[#0B4F43] shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      BibTeX
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#0B4F43] text-white text-xs font-semibold hover:bg-[#07382F] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>{text.modal.copiedBtn}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{text.modal.copyBtn}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="p-4">
                  {citeFormat === 'bibtex' ? (
                    <pre className="font-mono-code text-xs text-slate-700 whitespace-pre-wrap break-words leading-relaxed">
                      {data.bibtex}
                    </pre>
                  ) : (
                    <p className="text-sm text-slate-700 leading-relaxed break-words">
                      {data.fullCitation}
                    </p>
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        <div className="px-6 py-3.5 bg-[#F8F9F8] border-t border-slate-200 flex items-center justify-between gap-3">
          <div>
            {!isResearch && data.doi && (
              <a
                href={data.doi}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B4F43] hover:underline"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                {text.publications.openDoi}
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-md bg-slate-900 text-white text-sm font-semibold hover:bg-[#0B4F43] transition-colors cursor-pointer"
          >
            {text.modal.close}
          </button>
        </div>
      </div>
    </div>
  );
}

export default DetailModal;
