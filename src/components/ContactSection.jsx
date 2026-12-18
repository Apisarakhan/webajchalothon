import React, { useState } from 'react';
import { Mail, Phone, MapPin, Copy, Check, ExternalLink, Building2 } from 'lucide-react';
import PageHeader from './PageHeader';

function ContactSection({ lang, text, profile, info, onNotify, onGoHome }) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      onNotify?.(
        lang === 'th'
          ? `คัดลอกอีเมล ${profile.email} แล้ว`
          : `Copied ${profile.email}`
      );
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  return (
    <div className="animate-page-enter">
      <PageHeader
        lang={lang}
        eyebrow={text.contact.eyebrow}
        title={text.contact.title}
        subtitle={text.contact.subtitle}
        onGoHome={onGoHome}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
          <div className="md:col-span-7 bg-white rounded-lg border border-slate-200 border-l-4 border-l-[#0B4F43] p-6 sm:p-7 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                <Mail className="w-4 h-4 text-[#0B4F43]" />
                {text.contact.emailLabel}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="text-lg font-bold text-slate-900 hover:text-[#0B4F43] transition-colors break-all"
                >
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-slate-300 bg-white text-xs font-medium text-slate-700 hover:border-[#0B4F43] hover:text-[#0B4F43] transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#0B4F43]" />
                      <span>{text.hero.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" />
                      <span>{text.hero.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="pt-5 border-t border-slate-100">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                <Phone className="w-4 h-4 text-[#0B4F43]" />
                {text.contact.phoneLabel}
              </div>
              <a
                href={`tel:${profile.phoneHref}`}
                className="text-lg font-bold text-slate-900 hover:text-[#0B4F43] transition-colors"
              >
                {profile.phone}
              </a>
            </div>

            <div className="pt-5 border-t border-slate-100">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                <MapPin className="w-4 h-4 text-[#0B4F43]" />
                {text.contact.officeLabel}
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                {text.contact.officeValue}
              </p>
            </div>

            {profile.extraFields && profile.extraFields.length > 0 && (
              <div className="pt-5 border-t border-slate-100 space-y-2.5">
                {profile.extraFields.map((item) => {
                  const isUrl = /^https?:\/\//i.test(item.value);
                  return (
                    <div
                      key={`${item.label}-${item.value}`}
                      className="flex flex-wrap items-baseline gap-2 text-sm"
                    >
                      <span className="font-semibold text-[#0B4F43]">
                        {item.label}:
                      </span>
                      {isUrl ? (
                        <a
                          href={item.value}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-700 underline hover:text-[#0B4F43] break-all"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span className="text-slate-700">{item.value}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="md:col-span-5 bg-white rounded-lg border border-slate-200 p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0B4F43] mb-3">
                <Building2 className="w-4 h-4" />
                {lang === 'th' ? 'สังกัดหน่วยงาน' : 'Affiliation'}
              </div>
              <h2 className="font-formal text-base font-bold text-slate-900">
                {info.faculty}
              </h2>
              <p className="text-sm text-slate-600 mt-1">{info.university}</p>
              <p className="text-xs text-slate-500 mt-3 leading-relaxed">
                {info.address}
              </p>
            </div>

            {profile.mapUrl && (
              <a
                href={profile.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#F2F6F5] border border-[#0B4F43]/25 text-sm font-semibold text-[#0B4F43] hover:bg-[#0B4F43] hover:text-white transition-colors"
              >
                <MapPin className="w-4 h-4" />
                <span>
                  {lang === 'th'
                    ? 'เปิดแผนที่มหาวิทยาลัย'
                    : 'Open Campus Map'}
                </span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactSection;
