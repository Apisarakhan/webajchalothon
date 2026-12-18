import { SHEET_TABS } from '../config/sheetConfig.js';

// ตัวแปลง CSV มาตรฐาน RFC-4180 (รองรับคอมมา ฟันหนูซ้อน และขึ้นบรรทัดใหม่)
export function parseCSV(csvText) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  const text = csvText.replace(/^\uFEFF/, '');

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field.trim());
      field = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(field.trim());
      rows.push(row);
      row = [];
      field = '';
      i += 1;
    } else if (ch === '\n' || ch === '\r') {
      row.push(field.trim());
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field.trim());
    rows.push(row);
  }

  if (rows.length < 2) return [];

  const headers = rows[0].map((h) => h.trim());
  return rows
    .slice(1)
    .filter((r) => r.some((cell) => cell !== ''))
    .map((r) => {
      const obj = {};
      headers.forEach((header, idx) => {
        if (header) {
          const val = r[idx] !== undefined ? r[idx].trim() : '';
          obj[header] = val;
          obj[header.toLowerCase()] = val; // รองรับพิมพ์ชื่อคอลัมน์ตัวเล็ก/ใหญ่ต่างกัน
        }
      });
      return obj;
    });
}

// ดึงค่าจากหลายชื่อคอลัมน์ที่เป็นไปได้ (case-insensitive)
function pick(row, ...keys) {
  for (const key of keys) {
    const val = row[key] ?? row[key.toLowerCase()];
    if (val !== undefined && val !== '') return val;
  }
  return '';
}

// แปลงลิงก์รูปภาพจาก Google Drive ให้แสดงผลเป็นรูปได้โดยตรง
export function normalizeImageUrl(rawUrl) {
  const url = (rawUrl || '').trim();
  if (!url) return '';
  const driveMatch =
    url.match(/drive\.google\.com\/file\/d\/([^/]+)/i) ||
    url.match(/drive\.google\.com\/open\?id=([^&]+)/i) ||
    url.match(/drive\.google\.com\/uc\?.*id=([^&]+)/i);
  if (driveMatch && driveMatch[1]) {
    return `https://drive.google.com/thumbnail?id=${driveMatch[1]}&sz=w800`;
  }
  return url;
}

// สร้าง BibTeX อัตโนมัติกรณีอาจารย์ไม่ได้กรอกช่อง bibtex
function buildAutoBibtex(pub) {
  const firstWord =
    (pub.title || 'paper')
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .split(/\s+/)[0] || 'paper';
  const key = `chootong${pub.year || '2025'}${firstWord}`;
  const isJournal = pub.type === 'journal';
  const entryType = isJournal ? 'article' : 'inproceedings';
  const venueField = isJournal ? 'journal' : 'booktitle';

  const lines = [
    `@${entryType}{${key},`,
    `  title={${pub.title}},`,
    pub.authors ? `  author={${pub.authors}},` : null,
    pub.source ? `  ${venueField}={${pub.source}},` : null,
    pub.year ? `  year={${pub.year}},` : null,
    pub.publisher ? `  publisher={${pub.publisher}},` : null,
    pub.doi ? `  doi={${pub.doi.replace(/^https?:\/\/doi\.org\//i, '')}}` : null,
    `}`,
  ].filter(Boolean);

  return lines.join('\n');
}

async function fetchSheetRows(sheetId, tabName) {
  const url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(
    tabName
  )}&_t=${Date.now()}`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error(`Failed to fetch sheet "${tabName}" (${res.status})`);
  }
  const csv = await res.text();
  if (csv.trim().startsWith('<!DOCTYPE') || csv.trim().startsWith('<html')) {
    throw new Error(`Sheet "${tabName}" is not publicly viewable`);
  }
  return parseCSV(csv);
}

const BUILTIN_PROFILE_KEYS = new Set([
  'nameth',
  'nameen',
  'degreebadge',
  'photourl',
  'email',
  'phone',
  'positionth',
  'positionen',
  'departmentth',
  'departmenten',
  'facultyth',
  'facultyen',
  'universityth',
  'universityen',
  'bioth',
  'bioen',
  'officeth',
  'officeen',
  'addressth',
  'addressen',
  'mapurl',
]);

// ดึงข้อมูลทุกแท็บจาก Google Sheets พร้อม Fallback รายแท็บอย่างปลอดภัย
export async function fetchFacultyFromGoogleSheets(sheetId, fallback) {
  const cleanId = (sheetId || '').trim();
  if (!cleanId) return null;

  const [
    profileRes,
    interestsRes,
    educationRes,
    experienceRes,
    researchRes,
    publicationsRes,
    speakerRes,
  ] = await Promise.allSettled([
    fetchSheetRows(cleanId, SHEET_TABS.profile),
    fetchSheetRows(cleanId, SHEET_TABS.interests),
    fetchSheetRows(cleanId, SHEET_TABS.education),
    fetchSheetRows(cleanId, SHEET_TABS.experience),
    fetchSheetRows(cleanId, SHEET_TABS.research),
    fetchSheetRows(cleanId, SHEET_TABS.publications),
    fetchSheetRows(cleanId, SHEET_TABS.speaker),
  ]);

  const result = {
    profile: { ...fallback.profile },
    siteText: {
      th: { ...fallback.siteText.th },
      en: { ...fallback.siteText.en },
    },
    interests: fallback.interests,
    education: fallback.education,
    experience: fallback.experience,
    research: fallback.research,
    publications: fallback.publications,
    speaker: fallback.speaker,
  };

  // 1. Profile (รองรับทั้งช่องหลักทั้งหมดและแถวที่กรอกเพิ่มเอง)
  if (profileRes.status === 'fulfilled' && profileRes.value.length > 0) {
    const kv = {};
    const extraFields = [];
    profileRes.value.forEach((row) => {
      const rawKey = pick(row, 'field', 'key', 'name');
      const val = pick(row, 'value', 'val');
      if (!rawKey || !val) return;
      const lowerKey = rawKey.toLowerCase();
      if (BUILTIN_PROFILE_KEYS.has(lowerKey)) {
        kv[lowerKey] = val;
      } else {
        extraFields.push({ label: rawKey, value: val });
      }
    });

    if (kv.nameth) result.profile.nameTh = kv.nameth;
    if (kv.nameen) result.profile.nameEn = kv.nameen;
    if (kv.degreebadge) result.profile.degreeBadge = kv.degreebadge;
    if (kv.photourl) result.profile.photoUrl = normalizeImageUrl(kv.photourl);
    if (kv.email) result.profile.email = kv.email;
    if (kv.phone) {
      result.profile.phone = kv.phone;
      result.profile.phoneHref = kv.phone.replace(/[^0-9+]/g, '');
    }
    if (kv.mapurl) result.profile.mapUrl = kv.mapurl;
    result.profile.extraFields = extraFields;

    // ข้อความสังกัด ตำแหน่ง คำแนะนำตัว ที่อยู่ (สลับ fallback ระหว่าง TH/EN อัตโนมัติ)
    if (kv.positionth || kv.positionen) {
      result.siteText.th.position = kv.positionth || kv.positionen;
      result.siteText.en.position = kv.positionen || kv.positionth;
    }
    if (kv.departmentth || kv.departmenten) {
      result.siteText.th.department = kv.departmentth || kv.departmenten;
      result.siteText.en.department = kv.departmenten || kv.departmentth;
    }
    if (kv.facultyth || kv.facultyen) {
      result.siteText.th.faculty = kv.facultyth || kv.facultyen;
      result.siteText.en.faculty = kv.facultyen || kv.facultyth;
    }
    if (kv.universityth || kv.universityen) {
      result.siteText.th.university = kv.universityth || kv.universityen;
      result.siteText.en.university = kv.universityen || kv.universityth;
    }
    if (kv.bioth || kv.bioen) {
      result.siteText.th.bio = kv.bioth || kv.bioen;
      result.siteText.en.bio = kv.bioen || kv.bioth;
    }
    if (kv.officeth || kv.officeen) {
      result.siteText.th.office = kv.officeth || kv.officeen;
      result.siteText.en.office = kv.officeen || kv.officeth;
    }
    if (kv.addressth || kv.addressen) {
      result.siteText.th.address = kv.addressth || kv.addressen;
      result.siteText.en.address = kv.addressen || kv.addressth;
    }
  }

  // 2. Interests (หัวข้อวิจัยที่สนใจหน้าแรก)
  if (interestsRes.status === 'fulfilled' && interestsRes.value.length > 0) {
    const mapped = interestsRes.value
      .filter((r) => pick(r, 'titleTh', 'titleEn', 'title'))
      .map((r, i) => {
        const titleTh = pick(r, 'titleTh', 'title', 'titleEn');
        const titleEn = pick(r, 'titleEn', 'title', 'titleTh');
        const descTh = pick(r, 'descTh', 'desc', 'descEn');
        const descEn = pick(r, 'descEn', 'desc', 'descTh');
        const rawTags = pick(r, 'tags');
        return {
          id: `sheet-int-${i + 1}`,
          icon: pick(r, 'icon') || 'Brain',
          titleTh,
          titleEn,
          descTh,
          descEn,
          tags: rawTags
            ? rawTags
                .split(/[,|]/)
                .map((t) => t.trim())
                .filter(Boolean)
            : [],
        };
      });
    if (mapped.length > 0) result.interests = mapped;
  }

  // 3. Education
  if (educationRes.status === 'fulfilled' && educationRes.value.length > 0) {
    const mapped = educationRes.value
      .filter((r) => pick(r, 'title'))
      .map((r, i) => ({
        id: `sheet-edu-${i + 1}`,
        yearTh: pick(r, 'yearTh', 'year', 'yearEn'),
        yearEn: pick(r, 'yearEn', 'year', 'yearTh'),
        degree: pick(r, 'degree') || 'Deg.',
        title: pick(r, 'title'),
        placeTh: pick(r, 'placeTh', 'place', 'placeEn'),
        placeEn: pick(r, 'placeEn', 'place', 'placeTh'),
        descTh: pick(r, 'descTh', 'desc', 'descEn'),
        descEn: pick(r, 'descEn', 'desc', 'descTh'),
      }));
    if (mapped.length > 0) result.education = mapped;
  }

  // 4. Experience
  if (experienceRes.status === 'fulfilled' && experienceRes.value.length > 0) {
    const mapped = experienceRes.value
      .filter((r) => pick(r, 'roleTh', 'roleEn', 'role'))
      .map((r, i) => {
        const periodTh = pick(r, 'periodTh', 'period', 'periodEn');
        const periodEn = pick(r, 'periodEn', 'period', 'periodTh');
        const currentRaw = pick(r, 'current').toLowerCase();
        const isCurrent =
          currentRaw === 'true' ||
          currentRaw === '1' ||
          currentRaw === 'yes' ||
          currentRaw === 'ใช่' ||
          periodTh.includes('ปัจจุบัน') ||
          periodEn.toLowerCase().includes('present');
        return {
          id: `sheet-exp-${i + 1}`,
          periodTh,
          periodEn,
          roleTh: pick(r, 'roleTh', 'role', 'roleEn'),
          roleEn: pick(r, 'roleEn', 'role', 'roleTh'),
          placeTh: pick(r, 'placeTh', 'place', 'placeEn'),
          placeEn: pick(r, 'placeEn', 'place', 'placeTh'),
          current: isCurrent,
        };
      });
    if (mapped.length > 0) result.experience = mapped;
  }

  // 5. Research
  if (researchRes.status === 'fulfilled' && researchRes.value.length > 0) {
    const mapped = researchRes.value
      .filter((r) => pick(r, 'title'))
      .map((r, i) => {
        const rawStatus = pick(r, 'status').toLowerCase();
        const yearTh = pick(r, 'yearTh', 'year', 'yearEn');
        const yearEn = pick(r, 'yearEn', 'year', 'yearTh');
        const status =
          rawStatus === 'ongoing' ||
          rawStatus === 'active' ||
          rawStatus.includes('กำลัง') ||
          yearTh.includes('ปัจจุบัน') ||
          yearEn.toLowerCase().includes('present')
            ? 'ongoing'
            : 'completed';
        const partner = pick(r, 'partner') || '-';
        return {
          id: `sheet-res-${i + 1}`,
          yearTh,
          yearEn,
          status,
          category: pick(r, 'category') || 'Research',
          title: pick(r, 'title'),
          roleTh: pick(r, 'roleTh', 'role', 'roleEn') || 'นักวิจัย',
          roleEn: pick(r, 'roleEn', 'role', 'roleTh') || 'Researcher',
          partner,
          detailsTh: pick(r, 'detailsTh', 'details', 'detailsEn') || partner,
          detailsEn: pick(r, 'detailsEn', 'details', 'detailsTh') || partner,
        };
      });
    if (mapped.length > 0) result.research = mapped;
  }

  // 6. Publications
  if (publicationsRes.status === 'fulfilled' && publicationsRes.value.length > 0) {
    const mapped = publicationsRes.value
      .filter((r) => pick(r, 'title'))
      .map((r, i) => {
        const rawType = pick(r, 'type').toLowerCase();
        const type =
          rawType.includes('conf') || rawType.includes('ประชุม')
            ? 'conference'
            : 'journal';
        const title = pick(r, 'title');
        const authors = pick(r, 'authors') || result.profile.nameEn || 'Chalothon Chootong';
        const source = pick(r, 'source');
        const year = pick(r, 'year');
        const publisher =
          pick(r, 'publisher') || (type === 'journal' ? 'Journal' : 'Conference');
        const doi = pick(r, 'doi');
        const base = {
          id: `sheet-pub-${i + 1}`,
          year,
          type,
          title,
          authors,
          source,
          publisher,
          doi,
          fullCitation:
            pick(r, 'fullCitation', 'citation') ||
            `${authors}. "${title}". ${source}${year ? ` (${year})` : ''}`,
        };
        return {
          ...base,
          bibtex: pick(r, 'bibtex') || buildAutoBibtex(base),
        };
      })
      .sort((a, b) => Number(b.year || 0) - Number(a.year || 0));
    if (mapped.length > 0) result.publications = mapped;
  }

  // 7. Speaker
  if (speakerRes.status === 'fulfilled' && speakerRes.value.length > 0) {
    const mapped = speakerRes.value
      .filter((r) => pick(r, 'title'))
      .map((r, i) => ({
        id: `sheet-spk-${i + 1}`,
        yearTh: pick(r, 'yearTh', 'year', 'yearEn'),
        yearEn: pick(r, 'yearEn', 'year', 'yearTh'),
        tag: pick(r, 'tag', 'category') || 'Speaker',
        title: pick(r, 'title'),
        place: pick(r, 'place', 'organization') || '-',
      }));
    if (mapped.length > 0) result.speaker = mapped;
  }

  return result;
}
