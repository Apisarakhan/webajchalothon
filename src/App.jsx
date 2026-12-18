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

const CACHE_KEY = `faculty_sheet_cache_v2_${GOOGLE_SHEET_ID || 'local'}`;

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

function readCachedData() {
  if (!GOOGLE_SHEET_ID) return null;
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.profile && parsed.siteText) {
      return parsed;
    }
  } catch {
    // ปล่อยผ่านถ้าอ่าน localStorage ไม่ได้
  }
  return null;
}

function saveCachedData(data) {
  if (!GOOGLE_SHEET_ID) return;
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(data));
  } catch {
    // ปล่อยผ่านถ้าพื้นที่เต็มหรือโหมดไม่ระบุตัวตนบล็อกไว้
  }
}

function App() {
  const initialCache = useMemo(() => readCachedData(), []);
  const [lang, setLang] = useState('th');
  // รีเฟรชทุกครั้งกลับมาเริ่มที่หน้าหลักเสมอ
  const [currentPage, setCurrentPage] = useState('overview');
  const [siteData, setSiteData] = useState(initialCache || DEFAULT_DATA);
  // ถ้ายังไม่มีแคชและเชื่อม Google Sheets ไว้ ให้รอโหลดข้อมูลจริงแป๊บเดียวเพื่อไม่ให้คำเก่าแว้บขึ้นมา
  const [isInitialLoading, setIsInitialLoading] = useState(
    Boolean(GOOGLE_SHEET_ID) && !initialCache
  );
  const [selectedItem, setSelectedItem] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  // ล้าง hash ตอนเปิด/รีเฟรช เพื่อให้กลับมาหน้าหลักเสมอ และตั้งค่า history state เริ่มต้นสำหรับปุ่ม Back/Forward
  useEffect(() => {
    window.history.replaceState(
      { page: 'overview' },
      '',
      window.location.pathname + window.location.search
    );
    window.scrollTo({ top: 0, behavior: 'instant' });

    const handlePopState = (event) => {
      const target = event.state?.page;
      setCurrentPage(VALID_PAGES.includes(target) ? target : 'overview');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // ดึงข้อมูลล่าสุดจาก Google Sheets เสมอ และบันทึกลงแคชไว้ใช้รอบถัดไป
  useEffect(() => {
    if (!GOOGLE_SHEET_ID) return undefined;

    let cancelled = false;
    // กันเหนียวสูงสุด 3 วินาที เผื่อเน็ตช้ามากให้แสดงข้อมูลสำรองได้ทันที
    const fallbackTimer = setTimeout(() => {
      if (!cancelled) setIsInitialLoading(false);
    }, 3000);

    fetchFacultyFromGoogleSheets(GOOGLE_SHEET_ID, DEFAULT_DATA)
      .then((liveData) => {
        if (!cancelled && liveData) {
          setSiteData(liveData);
          saveCachedData(liveData);
        }
      })
      .catch(() => {
        // ใช้ข้อมูลแคชหรือข้อมูลสำรองโดยไม่กระทบหน้าเว็บ
      })
      .finally(() => {
        clearTimeout(fallbackTimer);
        if (!cancelled) setIsInitialLoading(false);
      });

    return () => {
      cancelled = true;
      clearTimeout(fallbackTimer);
    };
  }, []);

  // อัปเดตชื่อแท็บเบราว์เซอร์ตามชื่ออาจารย์และคณะใน Google Sheets
  useEffect(() => {
    const name = lang === 'th' ? siteData.profile.nameTh : siteData.profile.nameEn;
    const fac = siteData.siteText[lang].faculty;
    const uni = siteData.siteText[lang].university;
    document.title = `${name} | ${fac} ${uni}`;
  }, [lang, siteData.profile.nameTh, siteData.profile.nameEn, siteData.siteText]);

  const navigateTo = useCallback((pageId) => {
    const next = VALID_PAGES.includes(pageId) ? pageId : 'overview';
    setCurrentPage((prev) => {
      if (prev !== next) {
        window.history.pushState({ page: next }, '');
      }
      return next;
    });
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

  // หน้าโหลดแบบสุภาพสำหรับผู้เข้าชมครั้งแรกที่ยังไม่มีแคช (แสดงเพียง ~0.3 วินาที)
  if (isInitialLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-[#F5F6F5]">
        <div className="bg-[#0B4F43] h-8" />
        <div className="bg-white border-b border-slate-200 h-14" />
        <div className="flex-1 flex items-center justify-center px-4">
          <div className="flex items-center gap-3 text-slate-500 text-sm">
            <span className="w-4 h-4 rounded-full border-2 border-[#0B4F43] border-t-transparent animate-spin" />
            <span>กำลังโหลดข้อมูล...</span>
          </div>
        </div>
      </div>
    );
  }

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
          className="animate-toast fixed bottom-6 left-1/2 z-[60] inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-slate-900/95 text-white text-xs sm:text-sm font-medium shadow-lg backdrop-blur-sm"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;
