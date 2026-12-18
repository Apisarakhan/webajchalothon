import React from 'react';
import { GraduationCap, Briefcase } from 'lucide-react';
import PageHeader from './PageHeader';

function BackgroundSection({ lang, text, education, experience, onGoHome }) {
  return (
    <div className="animate-page-enter">
      <PageHeader
        lang={lang}
        eyebrow={text.background.eyebrow}
        title={text.background.title}
        subtitle={
          lang === 'th'
            ? 'ประวัติการศึกษาและประวัติการปฏิบัติงานสายวิชาการและบริหาร'
            : 'Academic qualifications, teaching appointments, and work history.'
        }
        metaItems={[
          {
            value: education.length,
            label: lang === 'th' ? 'วุฒิการศึกษา' : 'Degrees',
          },
          {
            value: experience.length,
            label: lang === 'th' ? 'ตำแหน่งงาน' : 'Roles',
          },
        ]}
        onGoHome={onGoHome}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
          {/* การศึกษา */}
          <div className="md:col-span-5 bg-white rounded-lg border border-slate-200 p-5 sm:p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2 pb-3.5 mb-5 border-b border-slate-200">
              <GraduationCap className="w-4 h-4 text-[#0B4F43]" />
              {text.background.educationTitle}
            </h2>

            <div className="space-y-6 relative before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-px before:bg-slate-200">
              {education.map((edu) => (
                <div key={edu.id} className="relative pl-10">
                  <div className="absolute left-0 top-0.5 w-8 h-8 rounded-full bg-white text-[#0B4F43] border border-[#0B4F43]/40 font-mono-code text-[10px] font-bold flex items-center justify-center">
                    {edu.degree}
                  </div>
                  <span className="font-mono-code text-xs font-semibold text-[#0B4F43]">
                    {lang === 'th' ? edu.yearTh : edu.yearEn}
                  </span>
                  <h3 className="text-sm sm:text-[15px] font-bold text-slate-900 mt-0.5 leading-snug">
                    {edu.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    {lang === 'th' ? edu.placeTh : edu.placeEn}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {lang === 'th' ? edu.descTh : edu.descEn}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ประสบการณ์ทำงาน */}
          <div className="md:col-span-7 bg-white rounded-lg border border-slate-200 p-5 sm:p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2 pb-3.5 mb-5 border-b border-slate-200">
              <Briefcase className="w-4 h-4 text-[#0B4F43]" />
              {text.background.experienceTitle}
            </h2>

            <div className="divide-y divide-slate-100">
              {experience.map((exp) => (
                <div
                  key={exp.id}
                  className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-start justify-between gap-1.5 sm:gap-4"
                >
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-[15px] font-bold text-slate-900">
                      {lang === 'th' ? exp.roleTh : exp.roleEn}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                      {lang === 'th' ? exp.placeTh : exp.placeEn}
                    </p>
                  </div>

                  <span
                    className={`shrink-0 font-mono-code text-xs font-medium px-2.5 py-0.5 rounded self-start ${
                      exp.current
                        ? 'bg-[#F2F6F5] text-[#0B4F43] border border-[#0B4F43]/20'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {lang === 'th' ? exp.periodTh : exp.periodEn}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default BackgroundSection;
