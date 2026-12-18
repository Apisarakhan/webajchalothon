import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  uiText,
  facultyProfile,
  researchDomains,
  educationData,
  experienceData,
  researchData,
  publicationData,
  speakerData,
} from './data/facultyData';
import { GOOGLE_SHEET_ID } from './config/sheetConfig';
import { fetchFacultyFromGoogleSheets } from './services/googleSheets';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ResearchDomains from './components/ResearchDomains';
import HomeHighlights from './components/HomeHighlights';
import BackgroundSection from './components/BackgroundSection';
import ResearchSection from './components/ResearchSection';
import PublicationsSection from './components/PublicationsSection';
import SpeakingSection from './components/SpeakingSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import DetailModal from './components/DetailModal';

const VALID_PAGES = [
  'overview',
  'background',
  'research',
  'publications',
  'speaking',
  'contact',
];

function getPageFromHash() {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  return VALID_PAGES.includes(hash) ? hash : 'overview';
}

const DEFAULT_DATA = {
  profile: {
    ...facultyProfile,
    photoUrl: '',
    mapUrl: 'https://maps.google.com/?q=Kasetsart+University+Sriracha+Campus',
    extraFields: [],
  },
  siteText: {
    th: {
      position: uiText.th.hero.position,
      department: 'ภาควิชาวิทยาการคอมพิวเตอร์และสารสนเทศ',
      faculty: 'คณะวิทยาศาสตร์ ศรีราชา',
      university: uiText.th.hero.university,
      bio: uiText.th.hero.bio,
      office: uiText.th.contact.officeValue,
      address: '199 หมู่ 6 ถ.สุขุมวิท ต.ทุ่งสุขลา อ.ศรีราชา จ.ชลบุรี 20230',
    },
    en: {
      position: uiText.en.hero.position,
      department: 'Department of Computer Science and Information',
      faculty: 'Faculty of Science at Sriracha',
      university: uiText.en.hero.university,
      bio: uiText.en.hero.bio,
      office: uiText.en.contact.officeValue,
      address: '199 Moo 6, Sukhumvit Rd., Thung Sukhla, Si Racha, Chonburi 20230, Thailand',
    },
  },
  interests: researchDomains,
  education: educationData,
  experience: experienceData,
  research: researchData,
  publications: publicationData,
  speaker: speakerData,
};

function App() {
  const [lang, setLang] = useState('th');
  const [currentPage, setCurrentPage] = useState(getPageFromHash);
  const [siteData, setSiteData] = useState(DEFAULT_DATA);
  const [selectedItem, setSelectedItem] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  // ดึงข้อมูลล่าสุดจาก Google Sheets (รองรับครบทั้ง 7 แท็บ)
  useEffect(() => {
    if (!GOOGLE_SHEET_ID) return undefined;

    let cancelled = false;
    fetchFacultyFromGoogleSheets(GOOGLE_SHEET_ID, DEFAULT_DATA)
      .then((liveData) => {
        if (!cancelled && liveData) {
          setSiteData(liveData);
        }
      })
      .catch(() => {
        // ใช้ข้อมูลสำรองในโปรเจกต์อัตโนมัติหากดึงไม่สำเร็จ
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // อัปเดตชื่อแท็บเบราว์เซอร์ตามชื่ออาจารย์และคณะใน Google Sheets
  useEffect(() => {
    const name = lang === 'th' ? siteData.profile.nameTh : siteData.profile.nameEn;
    const fac = siteData.siteText[lang].faculty;
    const uni = siteData.siteText[lang].university;
    document.title = `${name} | ${fac} ${uni}`;
  }, [lang, siteData.profile.nameTh, siteData.profile.nameEn, siteData.siteText]);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = useCallback((pageId) => {
    const next = VALID_PAGES.includes(pageId) ? pageId : 'overview';
    setCurrentPage(next);
    const targetHash = next === 'overview' ? '#overview' : `#${next}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const dynamicInfo = siteData.siteText[lang];

  const text = useMemo(() => {
    const base = uiText[lang];
    return {
      ...base,
      hero: {
        ...base.hero,
        university: dynamicInfo.university,
        position: dynamicInfo.position,
        faculty: `${dynamicInfo.department} ${dynamicInfo.faculty}`,
        bio: dynamicInfo.bio,
      },
      contact: {
        ...base.contact,
        officeValue: dynamicInfo.office,
      },
    };
  }, [lang, dynamicInfo]);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(''), 2200);
  }, []);

  const goHome = useCallback(() => navigateTo('overview'), [navigateTo]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F6F5] text-slate-900">
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'th' ? 'en' : 'th'))}
        text={text}
        profile={siteData.profile}
        info={dynamicInfo}
        currentPage={currentPage}
        onNavigate={navigateTo}
      />

      <main className="flex-1">
        {currentPage === 'overview' && (
          <div className="animate-page-enter">
            <HeroSection
              lang={lang}
              text={text}
              profile={siteData.profile}
              counts={{
                research: siteData.research.length,
                publications: siteData.publications.length,
                speaking: siteData.speaker.length,
                education: siteData.education.length,
              }}
              onNotify={showToast}
              onNavigate={navigateTo}
            />

            <ResearchDomains
              lang={lang}
              text={text}
              domains={siteData.interests}
            />

            <HomeHighlights
              lang={lang}
              research={siteData.research}
              publications={siteData.publications}
              onNavigate={navigateTo}
              onSelectItem={setSelectedItem}
            />
          </div>
        )}

        {currentPage === 'background' && (
          <BackgroundSection
            lang={lang}
            text={text}
            education={siteData.education}
            experience={siteData.experience}
            onGoHome={goHome}
          />
        )}

        {currentPage === 'research' && (
          <ResearchSection
            lang={lang}
            text={text}
            items={siteData.research}
            onSelectResearch={setSelectedItem}
            onGoHome={goHome}
          />
        )}

        {currentPage === 'publications' && (
          <PublicationsSection
            lang={lang}
            text={text}
            items={siteData.publications}
            onSelectPublication={setSelectedItem}
            onGoHome={goHome}
          />
        )}

        {currentPage === 'speaking' && (
          <SpeakingSection
            lang={lang}
            text={text}
            items={siteData.speaker}
            onGoHome={goHome}
          />
        )}

        {currentPage === 'contact' && (
          <ContactSection
            lang={lang}
            text={text}
            profile={siteData.profile}
            info={dynamicInfo}
            onNotify={showToast}
            onGoHome={goHome}
          />
        )}
      </main>

      <Footer
        lang={lang}
        text={text}
        profile={siteData.profile}
        info={dynamicInfo}
        onNavigate={navigateTo}
      />

      <DetailModal
        lang={lang}
        text={text}
        selectedItem={selectedItem}
        onClose={() => setSelectedItem(null)}
        onNotify={showToast}
      />

      {toastMessage && (
        <div
          role="status"
          className="animate-toast fixed bottom-6 left-1/2 z-50 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-slate-900/95 text-white text-xs sm:text-sm font-medium shadow-lg backdrop-blur-sm"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;
