import React, { useState } from 'react';
import {
  Mail,
  Copy,
  Check,
  Phone,
  GraduationCap,
  FlaskConical,
  BookOpen,
  Mic,
} from 'lucide-react';
import profilePic from '../assets/aj.png';
import { useCountUp } from '../hooks/useInView';

function StatCard({ value, label, icon: Icon, targetPage, onNavigate }) {
  const animatedValue = useCountUp(value, 550);
  return (
    <button
      type="button"
      onClick={() => onNavigate(targetPage)}
      className="group text-left rounded-lg bg-[#F8FAF9] border border-slate-200/90 px-3.5 sm:px-4 py-3 sm:py-3.5 hover:bg-white hover:border-[#0B4F43]/50 hover:shadow-sm transition-all duration-200 flex items-center gap-3 cursor-pointer"
    >
      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-md bg-white border border-slate-200/80 text-[#0B4F43] group-hover:bg-[#0B4F43] group-hover:text-white group-hover:border-[#0B4F43] flex items-center justify-center shrink-0 transition-colors duration-200">
        <Icon className="w-4 h-4" />
      </div>
      <div className="min-w-0">
        <div className="font-mono-code text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-[#0B4F43] leading-none transition-colors">
          {animatedValue}
        </div>
        <div className="text-[11px] sm:text-xs font-medium text-slate-600 mt-1 leading-snug">
          {label}
        </div>
      </div>
    </button>
  );
}

function HeroSection({ lang, text, profile, counts, onNotify, onNavigate }) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);

  const activePhotoSrc =
    !photoFailed && profile.photoUrl ? profile.photoUrl : profilePic;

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

  const stats = [
    {
      value: counts.research,
      label: text.hero.stats.research,
      icon: FlaskConical,
      targetPage: 'research',
    },
    {
      value: counts.publications,
      label: text.hero.stats.publications,
      icon: BookOpen,
      targetPage: 'publications',
    },
    {
      value: counts.speaking,
      label: text.hero.stats.speaking,
      icon: Mic,
      targetPage: 'speaking',
    },
    {
      value: counts.education,
      label: text.hero.stats.education,
      icon: GraduationCap,
      targetPage: 'background',
    },
  ];

  return (
    <section className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-8 sm:pt-11 sm:pb-10">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-9 lg:gap-12">
          {/* รูปอาจารย์ปรับขนาดยืดหยุ่นตามหน้าจอ */}
          <div className="shrink-0">
            <div className="w-36 h-44 sm:w-44 sm:h-52 lg:w-52 lg:h-62 rounded-lg bg-gradient-to-b from-[#F2F4F3] to-[#E6EAE8] border border-slate-200 shadow-xs overflow-hidden">
              <img
                src={activePhotoSrc}
                alt={profile.nameTh}
                onError={() => setPhotoFailed(true)}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* ข้อมูลทางการ */}
          <div className="flex-1 text-center md:text-left min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0B4F43]">
              {lang === 'th'
                ? 'บุคลากรสายวิชาการ • วิทยาการคอมพิวเตอร์'
                : 'Academic Faculty • Computer Science'}
            </p>

            <h1 className="font-formal fluid-hero-title font-bold text-slate-900 tracking-tight mt-1.5">
              {lang === 'th' ? profile.nameTh : profile.nameEn}
            </h1>
            <p className="text-sm sm:text-base font-medium text-slate-500 mt-0.5">
              {lang === 'th' ? profile.nameEn : profile.nameTh}
            </p>

            <div className="mt-4 pt-4 border-t border-slate-200/80 space-y-1.5">
              <p className="text-[15px] sm:text-base lg:text-lg font-semibold text-slate-800">
                {text.hero.position}
              </p>
              <p className="text-sm text-slate-600">{text.hero.faculty}</p>
              <p className="text-xs sm:text-sm text-slate-500 inline-flex items-center justify-center md:justify-start gap-1.5">
                <GraduationCap className="w-4 h-4 text-[#0B4F43] shrink-0" />
                <span>{profile.degreeBadge}</span>
              </p>
            </div>

            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mt-4 max-w-3xl mx-auto md:mx-0">
              {text.hero.bio}
            </p>

            {/* ข้อมูลเพิ่มเติมที่อาจารย์กรอกเพิ่มเองในแท็บ Profile ของ Google Sheets */}
            {profile.extraFields && profile.extraFields.length > 0 && (
              <dl className="mt-4 flex flex-wrap justify-center md:justify-start gap-x-5 gap-y-2 text-xs sm:text-sm">
                {profile.extraFields.map((item) => {
                  const isUrl = /^https?:\/\//i.test(item.value);
                  return (
                    <div
                      key={`${item.label}-${item.value}`}
                      className="inline-flex items-baseline gap-1.5 bg-[#F8FAF9] border border-slate-200 px-3 py-1 rounded-md"
                    >
                      <dt className="font-semibold text-[#0B4F43]">
                        {item.label}:
                      </dt>
                      <dd className="text-slate-700">
                        {isUrl ? (
                          <a
                            href={item.value}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline hover:text-[#0B4F43]"
                          >
                            {item.value}
                          </a>
                        ) : (
                          item.value
                        )}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            )}

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 mt-6">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#0B4F43] text-white text-sm font-medium hover:bg-[#07382F] transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>{profile.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-white text-slate-700 border border-slate-300 text-sm font-medium hover:border-[#0B4F43] hover:text-[#0B4F43] transition-colors cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4 text-[#0B4F43]" />
                    <span>{text.hero.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-slate-400" />
                    <span>{text.hero.copyEmail}</span>
                  </>
                )}
              </button>

              <a
                href={`tel:${profile.phoneHref}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white text-slate-700 border border-slate-300 text-sm font-medium hover:border-[#0B4F43] hover:text-[#0B4F43] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#0B4F43]" />
                <span>{profile.phone}</span>
              </a>
            </div>
          </div>
        </div>

        {/* การ์ดสรุป 4 หมวด เรียง 2x2 บนมือถือ และ 4 คอลัมน์ตั้งแต่แท็บเล็ตขึ้นไป */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-8 sm:mt-10 pt-7 border-t border-slate-100">
          {stats.map((item) => (
            <StatCard key={item.label} {...item} onNavigate={onNavigate} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
