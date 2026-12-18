// ตั้งค่า Google Sheet ID สำหรับดึงข้อมูลอาจารย์แบบอัตโนมัติ
// วิธีหา Sheet ID: ดูจาก URL ของ Google Sheets
// ตัวอย่าง: https://docs.google.com/spreadsheets/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/edit
// ค่า Sheet ID คือส่วนหลัง /d/ และก่อน /edit -> "1AbCdEfGhIjKlMnOpQrStUvWxYz"
//
// สามารถใส่ค่าได้ 2 วิธี:
// 1. ใส่ในตัวแปรด้านล่างโดยตรง หรือ
// 2. ตั้งเป็น Environment Variable ชื่อ VITE_GOOGLE_SHEET_ID บน Vercel

export const GOOGLE_SHEET_ID =
  (import.meta.env && import.meta.env.VITE_GOOGLE_SHEET_ID) ||
  '10V8mPoqAyC8Wczi-XPOKzSB_xdhpUgswM-iIOJ_UOjQ';

// ชื่อแท็บ (Sheet Tabs) ที่เว็บรองรับทั้งหมด 7 แท็บ
export const SHEET_TABS = {
  profile: 'Profile',
  interests: 'Interests',
  education: 'Education',
  experience: 'Experience',
  research: 'Research',
  publications: 'Publications',
  speaker: 'Speaker',
};
