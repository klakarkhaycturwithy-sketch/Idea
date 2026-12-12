const STORAGE_KEY = "nextcode-state-v5";

const CATEGORY_LABELS = {
  web: "เว็บ / ระบบหลังบ้าน",
  python: "Python / ข้อมูล",
  ai: "AI / Machine Learning",
  roblox: "Game Dev"
};

const LEVEL_LABELS = {
  1: "Beginner (ผู้เริ่มต้น / มือใหม่)",
  2: "Junior Developer (ระดับเริ่มต้นทำงาน)",
  3: "Mid-Level Developer (ระดับกลาง)",
  4: "Senior / Lead (ระดับอาวุโสและผู้นำ)"
};

const TRACK_LABELS = {
  general: "ภาพรวมหลากหลายสายงาน",
  frontend: "Frontend (UI / หน้าบ้าน)",
  backend: "Backend / API & Database",
  fullstack: "Full-Stack (หน้าบ้าน + หลังบ้าน)",
  mobile: "Mobile App & PWA (แอปมือถือ)",
  python: "Python & ระบบอัตโนมัติ (Automation)",
  data: "Data Engineering & วิเคราะห์ข้อมูล",
  ai: "AI / Machine Learning & Prompt Systems",
  gamedev: "Game Dev (พัฒนาเกมหลากหลายเอนจิน)",
  cybersecurity: "Cybersecurity & ความปลอดภัยระบบ",
  devops: "DevOps / Docker & CI/CD",
  qa: "QA / Automated Testing & คุณภาพซอฟต์แวร์",
  uiux: "UI/UX Design & Interactive Systems"
};

const TRACK_RECOMMENDED_PROFILE = {
  general: { languages: ["JavaScript", "Python"], skills: ["HTML", "CSS", "Git"] },
  frontend: { languages: ["JavaScript", "TypeScript"], skills: ["HTML", "CSS", "React", "Git"] },
  backend: { languages: ["JavaScript", "Python", "SQL"], skills: ["Node.js", "REST API", "MySQL", "Git"] },
  fullstack: { languages: ["JavaScript", "TypeScript", "SQL"], skills: ["HTML", "CSS", "React", "Node.js", "MySQL", "Git"] },
  mobile: { languages: ["TypeScript", "Kotlin", "Swift"], skills: ["React Native", "Git"] },
  python: { languages: ["Python"], skills: ["Git"] },
  data: { languages: ["Python", "SQL"], skills: ["MySQL", "Git"] },
  ai: { languages: ["Python", "JavaScript"], skills: ["NLP", "Machine Learning"] },
  gamedev: { languages: ["JavaScript", "C#", "Luau"], skills: ["Godot Engine", "Unity", "Game Loop", "Git"] },
  cybersecurity: { languages: ["Python", "JavaScript"], skills: ["Node.js", "REST API", "Git"] },
  devops: { languages: ["Python", "Go / Rust"], skills: ["Docker", "Nginx", "Git"] },
  qa: { languages: ["Python", "TypeScript"], skills: ["Playwright", "REST API", "Git"] },
  uiux: { languages: ["JavaScript", "TypeScript"], skills: ["HTML", "CSS", "React", "Git"] }
};

const START_ENCOURAGEMENTS = [
  "ก้าวแรกของการลงมือทำคือจุดที่ยากที่สุด แต่คุณได้เริ่มแล้ว! ค่อย ๆ ค้นคว้า ลองผิดลองถูกทีละส่วน แล้วโปรเจกต์นี้จะอัปเลเวลฝีมือคุณได้จริง สู้ ๆ!",
  "ไม่ต้องรู้ทั้งหมดตั้งแต่วันแรก แค่เริ่มจากเป้าหมายเล็ก ๆ ตรงหน้า แล้วค้นหาข้อมูลไปทีละจุด ทุกปัญหาที่แก้ได้จะกลายเป็นประสบการณ์ติดตัวคุณไปตลอด!",
  "ไอเดียที่ดีที่สุดคือไอเดียที่คุณลงมือสร้างมันจริง ๆ ภูมิใจในก้าวนี้ได้เลย แล้วลองต่อยอดในแบบของคุณเองดูนะ!",
  "ความเก่งไม่ได้เกิดจากการจำโค้ดได้ทั้งหมด แต่เกิดจากการกล้าเริ่มลงมือทำและหาทางแก้ปัญหาด้วยตัวเอง ลุยให้สุดในสไตล์ของคุณเลย!"
];

const TECH_GLOSSARY = {
  "HTML": {
    what: "ภาษามาตรฐานสำหรับสร้างโครงสร้างและเนื้อหาหลักของหน้าเว็บ (หัวข้อ ปุ่ม ฟอร์ม ตาราง)",
    usage: "ใช้จัดวางโครงสร้างหน้าจอแบบ Semantic เพื่อให้เบราว์เซอร์และผู้ใช้เข้าใจส่วนประกอบของเว็บชัดเจน"
  },
  "CSS": {
    what: "ภาษาจัดแต่งหน้าตา สีสัน ขนาด ฟอนต์ และเลย์เอาต์ของเว็บให้รองรับทั้งคอมพิวเตอร์และมือถือ",
    usage: "ใช้จัด Grid/Flexbox กำหนดธีมสี Responsive และสถานะโต้ตอบเมื่อชี้หรือกดปุ่ม"
  },
  "CSS Variables": {
    what: "ตัวแปรเก็บค่าสี ระยะขอบ หรือขนาดฟอนต์ไว้ใน CSS เพื่อเรียกใช้ซ้ำทั้งเว็บได้จากจุดเดียว",
    usage: "ใช้สลับธีมสีหรือปรับชุดสีของทั้งระบบได้ทันทีโดยไม่ต้องตามแก้ทีละไฟล์"
  },
  "JavaScript": {
    what: "เว็บที่โต้ตอบได้ และแอปฝั่งเซิร์ฟเวอร์",
    usage: "ใช้สร้างการทำงานบนเบราว์เซอร์ (คลิก ฟอร์ม API) และเขียนระบบหลังบ้านผ่าน Node.js"
  },
  "TypeScript": {
    what: "พัฒนาเว็บด้วย JavaScript โดยเพิ่มการตรวจชนิดข้อมูล",
    usage: "ใช้กำหนดโครงสร้าง Object, API Response และ Props ของ Component เพื่อลดบั๊กก่อนรันจริง"
  },
  "Python": {
    what: "โปรแกรมทั่วไป, งานอัตโนมัติ, ข้อมูล และ AI",
    usage: "ใช้เขียนสคริปต์จัดการไฟล์ วิเคราะห์ข้อมูล CSV/SQL สร้าง Backend API หรือทำโมเดล AI"
  },
  "Go / Rust": {
    what: "เซิร์ฟเวอร์ เครื่องมือ และระบบประสิทธิภาพสูง",
    usage: "ใช้สร้าง API ความเร็วสูง ระบบคิวงาน การทำงานพร้อมกัน (Concurrency) และเครื่องมือระบบ"
  },
  "C#": {
    what: "เกมด้วย Unity, แอป Windows และระบบองค์กร",
    usage: "ใช้เขียนสคริปต์ตรรกะเกมใน Unity (MonoBehaviour/ScriptableObject) หรือทำ Backend ด้วย .NET"
  },
  "C / C++": {
    what: "ระบบปฏิบัติการ เกม และโปรแกรมที่ต้องการความเร็ว",
    usage: "ใช้สร้างเครื่องมือประมวลผลไฟล์ขนาดใหญ่ เอนจินเกม หรือระบบที่ต้องคุมหน่วยความจำละเอียด"
  },
  "Java": {
    what: "แอป Android และระบบขนาดใหญ่",
    usage: "ใช้สร้างระบบองค์กร Backend Service โครงสร้าง OOP มาตรฐาน และทดสอบด้วย JUnit"
  },
  "Kotlin": {
    what: "แอป Android",
    usage: "ใช้พัฒนาแอปมือถือ Android ยุคใหม่ร่วมกับ Android Studio, Jetpack และ Room Database"
  },
  "Swift": {
    what: "แอป iPhone และ Mac",
    usage: "ใช้พัฒนาแอปบนระบบนิเวศ Apple (iOS/macOS) ร่วมกับ SwiftUI และ Xcode"
  },
  "PHP": {
    what: "เว็บไซต์และระบบหลังบ้าน",
    usage: "ใช้รับส่งฟอร์ม จัดการ Session และเชื่อมต่อฐานข้อมูล MySQL บนฝั่งเซิร์ฟเวอร์"
  },
  "Luau": {
    what: "เขียนสคริปต์เกมใน Roblox Studio",
    usage: "ใช้เขียนระบบด่าน การชน การสื่อสาร Client–Server (RemoteEvent) และเกมลูปใน Roblox"
  },
  "SQL": {
    what: "ค้นหาและจัดการข้อมูลในฐานข้อมูล",
    usage: "ใช้สร้างตาราง เพิ่ม/แก้ไขข้อมูล ดึงและสรุปผลข้อมูลใน MySQL, PostgreSQL หรือ SQLite"
  },
  "SQLite": {
    what: "ฐานข้อมูล SQL ขนาดเล็กที่เก็บทั้งฐานข้อมูลไว้ในไฟล์เดียวโดยไม่ต้องตั้งเซิร์ฟเวอร์แยก",
    usage: "เหมาะสำหรับแอปเดสก์ท็อป Python หรือโปรเจกต์เริ่มต้นที่ต้องการใช้ SQL จริง"
  },
  "SQLite / MySQL": {
    what: "ฐานข้อมูลเชิงสัมพันธ์ (ใช้ SQLite สำหรับเริ่มไวในเครื่อง หรือ MySQL เมื่อขึ้นระบบเซิร์ฟเวอร์)",
    usage: "ใช้เก็บตารางข้อมูลโปรเจกต์และสืบค้นข้อมูลอย่างเป็นระบบ"
  },
  "PostgreSQL / MySQL": {
    what: "ฐานข้อมูลเชิงสัมพันธ์ระดับโปรดักชันที่รองรับ Transaction และโครงสร้างข้อมูลที่ซับซ้อน",
    usage: "ใช้เก็บข้อมูลธุรกิจ ป้องกันข้อมูลซ้ำซ้อน และทำธุรกรรมที่ต้องการความแม่นยำสูง"
  },
  "REST API": {
    what: "รูปแบบการสื่อสารระหว่างหน้าบ้านกับหลังบ้านผ่าน HTTP (GET, POST, PUT, DELETE) ด้วยข้อมูล JSON",
    usage: "ใช้เป็นสะพานให้หน้าเว็บ React/JS ส่งและรับข้อมูลจากฐานข้อมูลฝั่งเซิร์ฟเวอร์"
  },
  "WebSockets": {
    what: "โปรโตคอลเชื่อมต่อแบบสองทางตลอดเวลา ทำให้เซิร์ฟเวอร์ส่งข้อมูลถึงหน้าจอผู้ใช้ได้ทันทีโดยไม่ต้องรอรีเฟรช",
    usage: "ใช้ทำระบบทำงานร่วมกันเรียลไทม์ แชต หรือห้องเล่นเกมหลายคน"
  },
  "JWT": {
    what: "JSON Web Token มาตรฐานโทเคนสำหรับยืนยันตัวตนผู้ใช้หลังล็อกอินโดยไม่ต้องเก็บ Session บนหน่วยความจำทุกครั้ง",
    usage: "ใช้แนบยืนยันสิทธิ์ผู้ใช้เวลาเรียก API ที่ต้องล็อกอิน"
  },
  "Git": {
    what: "ระบบควบคุมเวอร์ชัน (Version Control) ที่บันทึกประวัติการแก้ไขโค้ดทุกขั้นตอนและย้อนกลับได้",
    usage: "ใช้ commit งานแยก branch ทดลองฟีเจอร์ และเก็บโค้ดขึ้น GitHub อย่างปลอดภัย"
  },
  "Docker": {
    what: "เครื่องมือแพ็กโค้ดและสภาพแวดล้อมทั้งหมดลงใน Container เพื่อให้รันเหมือนกันทุกเครื่อง",
    usage: "ใช้จำลองฐานข้อมูล Redis/MySQL หรือรันบริการหลังบ้านให้เหมือนกันทั้งเครื่องพัฒนาและเซิร์ฟเวอร์"
  },
  "localStorage": {
    what: "พื้นที่เก็บข้อมูลแบบ Key-Value ภายในเบราว์เซอร์ของผู้ใช้เอง",
    usage: "ใช้เก็บการตั้งค่า ประวัติ หรือข้อมูลส่วนตัวที่ไม่ต้องส่งขึ้นเซิร์ฟเวอร์"
  },
  "IndexedDB": {
    what: "ฐานข้อมูลขนาดใหญ่ในเบราว์เซอร์ที่เก็บ Object, ไฟล์ และคิวข้อมูลแบบ Asynchronous ได้",
    usage: "ใช้สร้างเว็บแอปที่ทำงานแบบออฟไลน์เต็มรูปแบบและซิงก์คิวเมื่อต่อเน็ต"
  },
  "Service Worker": {
    what: "สคริปต์ที่รันอยู่เบื้องหลังเบราว์เซอร์เพื่อดักจับคำขอเครือข่ายและแคชไฟล์ให้เปิดแบบออฟไลน์ได้",
    usage: "ใช้ทำ Progressive Web App (PWA) ที่ติดตั้งลงมือถือและเปิดใช้งานแม้ไม่มีอินเทอร์เน็ต"
  },
  "HTML Canvas": {
    what: "พื้นที่วาดภาพ 2D/3D ด้วย JavaScript แบบพิกเซลต่อพิกเซลบนหน้าเว็บ",
    usage: "ใช้สร้างเกม 2D กราฟิกเคลื่อนไหว และเครื่องมือจำลองภาพอัลกอริทึม AI"
  },
  "Luau": {
    what: "เขียนสคริปต์เกมใน Roblox Studio",
    usage: "ใช้เขียนระบบเกม การชน เหตุการณ์ผู้เล่น UI และสื่อสารระหว่าง Client กับ Server ใน Roblox"
  },
  "React": {
    what: "ไลบรารีสร้างส่วนติดต่อผู้ใช้ (UI) แบบแยกเป็น Component ที่นำกลับมาใช้ซ้ำได้",
    usage: "ใช้จัดการ State ของหน้าจอและการเรนเดอร์ UI ที่เปลี่ยนแปลงบ่อยให้เป็นระเบียบ"
  },
  "Vue": {
    what: "เฟรมเวิร์กสร้าง UI หน้าบ้านที่เน้นความอ่านง่าย แยกส่วน Template, Script และ Style ชัดเจน",
    usage: "ใช้สร้างหน้าเว็บเชิงโต้ตอบ ฟอร์ม และระบบจัดการสถานะหน้าจอ"
  },
  "Node.js": {
    what: "สภาพแวดล้อมรัน JavaScript ฝั่งเซิร์ฟเวอร์ (Backend) นอกเบราว์เซอร์",
    usage: "ใช้สร้าง REST API เชื่อมต่อฐานข้อมูล ตรวจสอบสิทธิ์ผู้ใช้ และประมวลผลคำขอฝั่งหลังบ้าน"
  },
  "MySQL": {
    what: "ระบบจัดการฐานข้อมูลเชิงสัมพันธ์ (Relational Database) ที่เก็บข้อมูลเป็นตารางเชื่อมโยงกัน",
    usage: "ใช้จัดเก็บข้อมูลถาวรฝั่งหลังบ้าน เช่น บัญชีผู้ใช้ สต็อกสินค้า และคิวงานด้วยภาษา SQL"
  },
  "Roblox Studio": {
    what: "เครื่องมือและเอนจินพัฒนาเกมฟรีของแพลตฟอร์ม Roblox",
    usage: "ใช้ออกแบบฉาก วาง Part ตั้งค่าฟิสิกส์ และรันทดสอบเกมทั้งฝั่งผู้เล่นและเซิร์ฟเวอร์"
  },
  "Godot Engine": {
    what: "เอนจินสร้างเกมโอเพนซอร์สฟรี น้ำหนักเบา เด่นมากทั้งเกม 2D และ 3D",
    usage: "ใช้ออกแบบ Scene, ระบบฟิสิกส์ตัวละคร และเขียนเกมด้วย GDScript หรือ C#"
  },
  "GDScript": {
    what: "ภาษาหลักของ Godot Engine ที่มีโครงสร้างคล้าย Python อ่านเขียนง่าย",
    usage: "ใช้ควบคุมการเคลื่อนที่ตัวละคร สถานะเกม และการชนใน Godot"
  },
  "Unity": {
    what: "เอนจินสร้างเกมยอดนิยมระดับอุตสาหกรรมสำหรับ 2D, 3D, มือถือ และพีซี",
    usage: "ใช้ออกแบบระบบเกม คอมโพเนนต์ UI และเขียนสคริปต์ตรรกะเกมด้วย C#"
  },
  "NLP": {
    what: "Natural Language Processing — เทคนิคทำให้โปรแกรมเข้าใจ ตัดคำ และวิเคราะห์ความหมายของข้อความมนุษย์",
    usage: "ใช้ทำแชตบอท วิเคราะห์อารมณ์ข้อความ และค้นหาเอกสารจากความหมาย"
  },
  "Machine Learning": {
    what: "การให้โปรแกรมเรียนรู้รูปแบบจากข้อมูลตัวอย่างและปรับค่าพารามิเตอร์เองแทนการเขียนกฎตายตัว",
    usage: "ใช้จำแนกข้อมูล จัดกลุ่มข้อมูล และทำนายผลจากข้อมูลใหม่"
  },
  "Neural Networks": {
    what: "โครงข่ายประสาทเทียมที่จำลองการทำงานของเซลล์สมองเป็นชั้น ๆ เพื่อเรียนรู้รูปแบบซับซ้อน",
    usage: "ใช้แก้โจทย์ที่ไม่เป็นเชิงเส้น (Non-Linear) และเข้าใจกลไก Weight, Bias และ Backpropagation"
  },
  "Game Loop": {
    what: "ลูปหลักที่ทำงานซ้ำทุกเฟรม: รับอินพุต -> อัปเดตสถานะเกมด้วย Delta Time -> วาดภาพลงจอ",
    usage: "ใช้คุมจังหวะเกมให้ลื่นไหลและความเร็วเท่ากันทุกหน้าจอ"
  },
  "State Machine": {
    what: "รูปแบบการออกแบบที่แบ่งการทำงานออกเป็นสถานะชัดเจน (เช่น Idle, Running, Jumping) เพื่อลดบั๊กเงื่อนไขซ้อนกัน",
    usage: "ใช้คุมรอบเกม ตัวละคร หรือขั้นตอนการทำงานที่เปลี่ยนสถานะไปมา"
  },
  "Object Pooling": {
    what: "เทคนิคสร้าง Object เตรียมไว้ล่วงหน้าแล้วหมุนเวียนนำกลับมาใช้ซ้ำแทนการสร้าง-ลบบ่อย ๆ",
    usage: "ช่วยลดอาการเกมกระตุกเมื่อต้องยิงกระสุนหรือเสกศัตรูจำนวนมาก"
  },
  "RemoteEvent": {
    what: "ช่องทางสื่อสารส่งข้อมูลไปกลับระหว่าง LocalScript (หน้าจอผู้เล่น) กับ Server Script ใน Roblox",
    usage: "ใช้ส่งคำขอซื้อของหรือกดสกิลไปให้เซิร์ฟเวอร์ตรวจสอบความถูกต้องก่อนทำงานจริง"
  },
  "PathfindingService": {
    what: "บริการคำนวณเส้นทางเดินอ้อมสิ่งกีดขวางใน Roblox Studio",
    usage: "ใช้สั่งให้ NPC หรือศัตรูหาทางเดินอ้อมกำแพงมาหาผู้เล่นได้จริง"
  },
  "Debounce": {
    what: "เทคนิคตั้งตัวล็อกชั่วคราวเพื่อป้องกันเหตุการณ์ (เช่น เดินชนหรือกดรัว) ทำงานซ้ำหลายครั้งติดกัน",
    usage: "ใช้กันเก็บเหรียญเบิ้ลหรือกดปุ่มซ้อนกันในเกมและเว็บ"
  },
  "React Native": {
    what: "เฟรมเวิร์กสร้างแอปมือถือแท้ (Android และ iOS) ด้วย JavaScript/TypeScript และแนวคิดของ React",
    usage: "ใช้พัฒนาแอปข้ามแพลตฟอร์มที่มี Navigation, การแจ้งเตือน และเข้าถึงกล้องหรือเซ็นเซอร์มือถือ"
  },
  "PWA": {
    what: "Progressive Web App — เว็บแอปที่ติดตั้งลงหน้าจอมือถือและเปิดใช้งานแบบออฟไลน์ได้คล้ายแอปเนทีฟ",
    usage: "ใช้ Web Manifest และ Service Worker เพื่อให้เว็บทำงานบนมือถือได้ลื่นไหลโดยไม่ต้องผ่าน Store"
  },
  "Playwright": {
    what: "เครื่องมือทดสอบเว็บอัตโนมัติแบบ End-to-End ที่ควบคุมเบราว์เซอร์จริง (Chrome, Firefox, WebKit)",
    usage: "ใช้จำลองการคลิก กรอกฟอร์ม และตรวจหน้าจอบนทั้งคอมพิวเตอร์และมือถืออัตโนมัติก่อนปล่อยงาน"
  },
  "Nginx": {
    what: "เว็บเซิร์ฟเวอร์และ Reverse Proxy ประสิทธิภาพสูงสำหรับกระจายคำขอและให้บริการไฟล์ Static",
    usage: "ใช้เป็นด่านหน้าใน Docker เพื่อส่งต่อคำขอไปยัง Backend API และจัดการ HTTPS/Caching"
  },
  "pytest": {
    what: "เฟรมเวิร์กทดสอบโค้ดยอดนิยมของ Python ที่เขียนง่ายและรองรับ Fixture สำหรับจำลองข้อมูลทดสอบ",
    usage: "ใช้รัน Unit Test และ API Test อัตโนมัติเพื่อจับบั๊กก่อนแก้โค้ดพังจุดอื่น"
  },
  "CSP": {
    what: "Content-Security-Policy — HTTP Header ที่กำหนดว่าหน้าเว็บอนุญาตให้โหลดสคริปต์หรือรูปจากแหล่งใดได้บ้าง",
    usage: "ใช้ป้องกันการโจมตีแบบ Cross-Site Scripting (XSS) และการฝังสคริปต์แปลกปลอม"
  },
  "Tailwind CSS": {
    what: "Utility-First CSS Framework ที่ใช้คลาสสั้น ๆ จัดแต่งเลย์เอาต์ สี และ Responsive ได้รวดเร็ว",
    usage: "ใช้สร้าง UI สมัยใหม่โดยไม่ต้องสลับเขียนไฟล์ CSS แยกยาว ๆ"
  },
  "Next.js": {
    what: "Full-Stack React Framework ที่รองรับ Routing, SSR, API Routes และการปรับแต่งประสิทธิภาพเว็บ",
    usage: "ใช้สร้างเว็บแอป React ระดับโปรดักชันที่มีทั้งหน้าบ้านและ API หลังบ้านในโปรเจกต์เดียว"
  },
  "Angular": {
    what: "Front-end Framework ครบเครื่องจาก Google ที่ใช้ TypeScript เป็นหลักและมีโครงสร้างโมดูลชัดเจน",
    usage: "ใช้พัฒนาเว็บแอปขนาดใหญ่ที่มีระบบฟอร์ม Routing และ Dependency Injection ในตัว"
  },
  "Svelte": {
    what: "UI Framework ที่คอมไพล์โค้ดเป็น JavaScript ล้วนตั้งแต่ตอน Build ทำให้ไฟล์เล็กและทำงานเร็ว",
    usage: "ใช้สร้างหน้าเว็บเชิงโต้ตอบด้วยโค้ดสั้นกระชับและมี Reactivity ในตัว"
  },
  "Express / Fastify": {
    what: "เว็บเฟรมเวิร์กยอดนิยมฝั่ง Node.js สำหรับสร้าง REST API และจัดการ Middleware",
    usage: "ใช้รับส่ง HTTP Request ตรวจสอบ Token เชื่อมต่อฐานข้อมูล และจัดการ Error ฝั่งเซิร์ฟเวอร์"
  },
  "FastAPI / Django": {
    what: "เว็บเฟรมเวิร์กฝั่ง Python (FastAPI เด่นเรื่อง API ความเร็วสูงและ Docs อัตโนมัติ, Django เด่นเรื่องระบบครบชุด)",
    usage: "ใช้สร้าง Backend API, ระบบ Admin และเชื่อมฐานข้อมูลด้วย Python"
  },
  "Spring Boot": {
    what: "เฟรมเวิร์กระดับองค์กรของภาษา Java ที่ช่วยให้สร้าง REST API และ Microservices ได้เร็ว",
    usage: "ใช้พัฒนา Backend ขนาดใหญ่ที่มีระบบ Security, Validation และเชื่อมฐานข้อมูลด้วย JPA"
  },
  "GraphQL": {
    what: "ภาษาสอบถามข้อมูลสำหรับ API ที่ให้หน้าบ้านระบุเฉพาะฟิลด์ที่ต้องการได้ในคำขอเดียว",
    usage: "ใช้แก้ปัญหาการดึงข้อมูลเกินจำเป็นหรือต้องยิงหลาย Endpoint พร้อมกัน"
  },
  "PostgreSQL": {
    what: "ฐานข้อมูลเชิงสัมพันธ์โอเพนซอร์สที่ทรงพลัง รองรับ JSONB, Transaction ซับซ้อน และ Index หลายแบบ",
    usage: "ใช้จัดเก็บข้อมูลธุรกิจระดับโปรดักชันที่ต้องการความถูกต้องและความสามารถการสืบค้นสูง"
  },
  "MongoDB": {
    what: "ฐานข้อมูลแบบ NoSQL ที่เก็บข้อมูลเป็นเอกสาร JSON (Document) ยืดหยุ่นไม่ต้องฟิกส์คอลัมน์ตายตัว",
    usage: "ใช้เก็บข้อมูลที่มีโครงสร้างเปลี่ยนแปลงบ่อย เช่น เนื้อหาบทความ แค็ตตาล็อก หรือ Log"
  },
  "Redis": {
    what: "ฐานข้อมูล In-Memory ความเร็วสูงมากสำหรับ Caching, Session และคิวข้อความ",
    usage: "ใช้ทำ Rate Limiter, แคชผลลัพธ์ API และเก็บคิวงานเบื้องหลัง"
  },
  "Flutter": {
    what: "UI Toolkit ของ Google ที่ใช้ภาษา Dart สร้างแอปมือถือ Android, iOS และเว็บจากโค้ดชุดเดียว",
    usage: "ใช้พัฒนาแอปมือถือที่มีแอนิเมชันลื่น 60fps และหน้าตาเหมือนกันทุกแพลตฟอร์ม"
  },
  "Kubernetes": {
    what: "ระบบจัดการและขยายจำนวน Container (Container Orchestration) อัตโนมัติระดับโปรดักชัน",
    usage: "ใช้บริหารจัดการหลาย Docker Container กระจายโหลด และกู้คืนเมื่อบริการล่ม"
  },
  "GitHub Actions (CI/CD)": {
    what: "ระบบ Automation บน GitHub ที่สั่งรันเทส ตรวจโค้ด และ Deploy เว็บอัตโนมัติเมื่อ Push โค้ด",
    usage: "ใช้สร้างท่อ CI รัน Unit Test / Playwright ทุกครั้งที่มีการแก้ไขโค้ด"
  },
  "Linux CLI": {
    what: "การควบคุมระบบปฏิบัติการเซิร์ฟเวอร์ผ่านบรรทัดคำสั่ง (bash, grep, ssh, systemd, permissions)",
    usage: "ใช้ตั้งค่าเซิร์ฟเวอร์ ดูไฟล์ Log และจัดการเซอร์วิสในสาย DevOps และ Backend"
  },
  "JUnit": {
    what: "เฟรมเวิร์กมาตรฐานสำหรับเขียน Unit Test ในภาษา Java",
    usage: "ใช้ทดสอบเมธอดและคลาสธุรกิจอัตโนมัติทุกครั้งก่อนปรับแก้โค้ด"
  },
  "Unit Testing": {
    what: "การเขียนโค้ดทดสอบฟังก์ชันย่อย ๆ เพื่อยืนยันว่าทำงานถูกต้องและป้องกันบั๊กย้อนกลับ",
    usage: "ใช้ตรวจ Edge Cases เช่น ค่า 0 ค่าติดลบ หรือข้อมูลว่างก่อนนำระบบไปใช้งานจริง"
  },
  "OWASP / Security": {
    what: "มาตรฐานความปลอดภัยเว็บแอป (เช่น การป้องกัน XSS, SQL Injection, CSRF และ Broken Auth)",
    usage: "ใช้ตรวจสอบจุดอ่อนของโค้ดและตั้งค่าระบบยืนยันตัวตน/สิทธิ์ให้ปลอดภัย"
  },
  "RAG / Retrieval": {
    what: "Retrieval-Augmented Generation — เทคนิคค้นหาข้อมูลจากคลังเอกสารมาก่อนแล้วส่งให้ระบบสร้างคำตอบอ้างอิง",
    usage: "ใช้สร้างระบบถาม–ตอบจากเอกสารส่วนตัวโดยลดการแต่งคำตอบมั่ว"
  }
};

const AI_TOOL_GUIDANCE = {
  antigravity: {
    th: "Antigravity (Agentic AI IDE): แบ่งงานเป็น Milestone ย่อยที่มีเกณฑ์ตรวจสอบได้จริง ระบุไฟล์/โฟลเดอร์เป้าหมาย คำสั่งเทสต์หรือจุดตรวจหน้าเว็บชัดเจน และสอนทีละขั้นโดยไม่ทิ้งโค้ดทั้งโปรเจกต์ทีเดียว",
    en: "Antigravity (Agentic AI IDE): Structure guidance into verifiable milestones with exact target file paths, clear browser/terminal checks, and step-by-step coaching rather than dumping the full codebase."
  },
  codex: {
    th: "Codex (Coding Agent / CLI): กำหนดขอบเขตโมดูล Input/Output เกณฑ์ Acceptance Criteria และคำสั่งรัน Unit Test/Check ใน Terminal ให้ชัดเพื่อให้สั่งงานและตรวจผลลัพธ์ทีละส่วนได้แม่นยำ",
    en: "Codex (Coding Agent / CLI): Define sharp module contracts, acceptance criteria, and runnable CLI test/check commands so each implementation step can be verified automatically."
  },
  "vs code": {
    th: "VS Code (Code Editor): แนะนำโครงสร้างโฟลเดอร์ Extension ฟรีที่ช่วยงาน (เช่น Live Server, ESLint/Pylance), คำสั่งใช้งาน Integrated Terminal และจุดวาง Breakpoint เพื่อฝึก Debug ด้วยตัวเอง",
    en: "VS Code (Code Editor): Include clean workspace folder layout, helpful free extensions (e.g., Live Server, ESLint/Pylance), integrated terminal commands, and debugger/breakpoint tips."
  },
  "claude code": {
    th: "Claude Code (Terminal Coding Agent): สรุปสถาปัตยกรรมไฟล์ที่เกี่ยวข้อง ขอบเขตห้ามแก้เกินจำเป็น ให้ขอคำอธิบายเหตุผลก่อนแก้ไฟล์ และแนบคำสั่งตรวจสอบหลังจบแต่ละขั้น",
    en: "Claude Code (Terminal Coding Agent): Provide concise architectural context, strict edit boundaries, explain-first coaching guardrails, and exact post-edit test commands."
  },
  cursor: {
    th: "Cursor (AI Code Editor): ออกแบบไฟล์ให้เล็กแยกหน้าที่ชัดเจนเพื่อให้ใช้ @file อ้างอิงง่าย และแยกชัดว่าส่วนไหนควรฝึกพิมพ์เองเทียบกับส่วนที่ให้ช่วยรีวิว Diff",
    en: "Cursor (AI Code Editor): Keep files small and modular for clean @file referencing, and separate what I should hand-write from what I review through AI diff explanations."
  },
  "github copilot": {
    th: "GitHub Copilot: เน้นสอนตั้งชื่อฟังก์ชัน Type/Signature และเขียน Test Case นำหน้าเพื่อให้ควบคุมการแนะนำโค้ดอย่างเข้าใจ ไม่กดรับโค้ดโดยไม่รู้การทำงาน",
    en: "GitHub Copilot: Emphasize clear function signatures, intent comments, and test-first prompts so completions stay intentional and fully understood."
  },
  windsurf: {
    th: "Windsurf (Cascade IDE): จัดลำดับขั้นการทำงานเป็นสเต็ปต่อเนื่องเพื่อติดตามการแก้ข้ามหลายไฟล์ได้ง่าย พร้อมสรุปเหตุผลเชิงโครงสร้างในแต่ละรอบ",
    en: "Windsurf (Cascade IDE): Order steps cleanly across multi-file checkpoints with brief architectural reasoning after each stage."
  },
  chatgpt: {
    th: "ChatGPT (Chat Coach): เน้นการถาม-ตอบเช็กความเข้าใจทีละขั้น ยกตัวอย่างโค้ดสั้น ๆ เฉพาะจุดที่ติด และแนะนำคำค้นคว้าเอกสารทางการประกอบ",
    en: "ChatGPT (Chat Coach): Use interactive Q&A checkpoints, small focused snippets only when needed, and official documentation keywords."
  },
  gemini: {
    th: "Gemini (Research & Learning Coach): เน้นจัดลำดับหัวข้อค้นคว้า เปรียบเทียบแนวทางออกแบบ 2 แบบให้ฝึกเลือกด้วยเหตุผล และแนะนำทีละขั้นจากง่ายไปยาก",
    en: "Gemini (Research & Learning Coach): Provide an ordered study roadmap, trade-off comparisons between 2 clean approaches, and progressive step-by-step coaching."
  },
  claude: {
    th: "Claude (Architecture & Code Coach): เน้นอธิบายโครงสร้างข้อมูล/State ให้เห็นภาพรวมชัดเจน วิเคราะห์ Edge Case และพาไล่แก้ทีละจุดเมื่อติดปัญหา",
    en: "Claude (Architecture & Code Coach): Emphasize crisp data/state architecture explanations, edge-case analysis, and guided debugging step by step."
  }
};

const DEFAULT_PROFILE = {
  timeAmount: 0,
  timeUnit: "day",
  track: "",
  customTrackText: "",
  level: "",
  languagesText: "",
  skillsText: "",
  aiToolsText: "",
  personalNote: ""
};

let pickedLanguagePills = [];
let pickedSkillPills = [];

const ALL_IDEAS = Array.isArray(window.NEXTCODE_IDEAS) ? window.NEXTCODE_IDEAS : [];

const dom = {
  starCanvas: document.getElementById("starfield-canvas"),
  cursorGlow: document.getElementById("cursor-glow"),
  musicToggleBtn: document.getElementById("music-toggle-btn"),
  offlineBadge: document.getElementById("offline-badge"),
  installAppBtn: document.getElementById("install-app-btn"),
  tabDiscover: document.getElementById("tab-discover"),
  tabHistory: document.getElementById("tab-history"),
  myProjectsBadge: document.getElementById("my-projects-badge"),
  panelDiscover: document.getElementById("panel-discover"),
  panelHistory: document.getElementById("panel-history"),
  toggleProfileBtn: document.getElementById("toggle-profile-btn"),
  profileSummaryLine: document.getElementById("profile-summary-line"),
  profileForm: document.getElementById("profile-form"),
  profileTimeAmount: document.getElementById("profile-time-amount"),
  profileTimeUnit: document.getElementById("profile-time-unit"),
  profileLevel: document.getElementById("profile-level"),
  profileTrack: document.getElementById("profile-track"),
  customTrackField: document.getElementById("custom-track-field"),
  profileCustomTrack: document.getElementById("profile-custom-track"),
  languagePicker: document.getElementById("language-picker"),
  selectedLanguagesList: document.getElementById("selected-languages-list"),
  profileLanguages: document.getElementById("profile-languages"),
  skillPicker: document.getElementById("skill-picker"),
  skillAutoHint: document.getElementById("skill-auto-hint"),
  selectedSkillsList: document.getElementById("selected-skills-list"),
  profileSkills: document.getElementById("profile-skills"),
  aiToolsCheckboxes: document.getElementById("ai-tools-checkboxes"),
  profileAiTools: document.getElementById("profile-ai-tools"),
  profilePersonalNote: document.getElementById("profile-personal-note"),
  profileErrorBanner: document.getElementById("profile-error-banner"),
  profileGateCard: document.getElementById("profile-gate-card"),
  ideaCardSection: document.getElementById("idea-card-section"),
  shuffleStage: document.getElementById("shuffle-stage"),
  shuffleRollingTitle: document.getElementById("shuffle-rolling-title"),
  shuffleRollingCategory: document.getElementById("shuffle-rolling-category"),
  ideaTitle: document.getElementById("idea-title"),
  ideaCategory: document.getElementById("idea-category"),
  ideaDescription: document.getElementById("idea-description"),
  ideaReason: document.getElementById("idea-reason"),
  ideaTime: document.getElementById("idea-time"),
  ideaTimeReason: document.getElementById("idea-time-reason"),
  ideaLanguages: document.getElementById("idea-languages"),
  ideaSkills: document.getElementById("idea-skills"),
  ideaProblem: document.getElementById("idea-problem"),
  ideaGoal: document.getElementById("idea-goal"),
  ideaDoneCriteria: document.getElementById("idea-done-criteria"),
  ideaExtension: document.getElementById("idea-extension"),
  copyIdeaBtn: document.getElementById("copy-idea-btn"),
  copyAiHint: document.getElementById("copy-ai-hint"),
  startBtn: document.getElementById("start-btn"),
  randomBtn: document.getElementById("random-btn"),
  saveBtn: document.getElementById("save-btn"),
  feedbackBanner: document.getElementById("feedback-banner"),
  startedCount: document.getElementById("started-count"),
  startedList: document.getElementById("started-list"),
  savedCount: document.getElementById("saved-count"),
  savedList: document.getElementById("saved-list"),
  clearHistoryBtn: document.getElementById("clear-history-btn"),
  confirmDialog: document.getElementById("confirm-clear-dialog"),
  cancelClearBtn: document.getElementById("cancel-clear-btn"),
  confirmClearBtn: document.getElementById("confirm-clear-btn"),
  welcomeDialog: document.getElementById("welcome-disclaimer-dialog"),
  acceptDisclaimerBtn: document.getElementById("accept-disclaimer-btn"),
  startProjectDialog: document.getElementById("start-project-dialog"),
  startedDialogProjectTitle: document.getElementById("started-dialog-project-title"),
  startEncouragementText: document.getElementById("start-encouragement-text"),
  goToHistoryBtn: document.getElementById("go-to-history-btn"),
  closeStartDialogBtn: document.getElementById("close-start-dialog-btn"),
  techInfoDialog: document.getElementById("tech-info-dialog"),
  techDialogTitle: document.getElementById("tech-dialog-title"),
  techDialogWhat: document.getElementById("tech-dialog-what"),
  techDialogUsage: document.getElementById("tech-dialog-usage"),
  closeTechDialogBtn: document.getElementById("close-tech-dialog-btn"),
  confirmRandomDialog: document.getElementById("confirm-random-dialog"),
  randomDialogCurrentTitle: document.getElementById("random-dialog-current-title"),
  cancelRandomBtn: document.getElementById("cancel-random-btn"),
  saveAndRandomBtn: document.getElementById("save-and-random-btn"),
  confirmRandomBtn: document.getElementById("confirm-random-btn"),
  copyLangDialog: document.getElementById("copy-lang-dialog"),
  copyAiStep: document.getElementById("copy-ai-step"),
  copyAiOptions: document.getElementById("copy-ai-options"),
  copyCustomAiInput: document.getElementById("copy-custom-ai-input"),
  copyCustomAiNextBtn: document.getElementById("copy-custom-ai-next-btn"),
  cancelCopyStep1Btn: document.getElementById("cancel-copy-step1-btn"),
  copyLangStep: document.getElementById("copy-lang-step"),
  copySelectedAiLabel: document.getElementById("copy-selected-ai-label"),
  backCopyAiBtn: document.getElementById("back-copy-ai-btn"),
  copyThBtn: document.getElementById("copy-th-btn"),
  copyEnBtn: document.getElementById("copy-en-btn"),
  cancelCopyBtn: document.getElementById("cancel-copy-btn")
};

const IS_LOCAL_TEST_PREVIEW =
  window.location.hostname === "localhost" && window.location.port === "8090";

function createInitialState() {
  return {
    profile: { ...DEFAULT_PROFILE },
    profileSaved: false,
    startedIds: [],
    completedIds: [],
    skippedIds: [],
    savedIds: [],
    seenIds: [],
    currentRecommendationId: null,
    musicMuted: false
  };
}

function loadState() {
  if (IS_LOCAL_TEST_PREVIEW) {
    localStorage.removeItem(STORAGE_KEY);
    return createInitialState();
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createInitialState();
    }
    const parsed = JSON.parse(raw);
    return {
      profile: { ...DEFAULT_PROFILE, ...(parsed.profile || {}) },
      profileSaved: Boolean(parsed.profileSaved),
      startedIds: Array.isArray(parsed.startedIds) ? parsed.startedIds : [],
      completedIds: Array.isArray(parsed.completedIds) ? parsed.completedIds : [],
      skippedIds: Array.isArray(parsed.skippedIds) ? parsed.skippedIds : [],
      savedIds: Array.isArray(parsed.savedIds) ? parsed.savedIds : [],
      seenIds: Array.isArray(parsed.seenIds) ? parsed.seenIds : [],
      currentRecommendationId: parsed.currentRecommendationId || null,
      musicMuted: Boolean(parsed.musicMuted)
    };
  } catch {
    return createInitialState();
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function findIdeaById(ideaId) {
  return ALL_IDEAS.find((idea) => idea.id === ideaId) || null;
}

function parseTokens(rawText) {
  return (rawText || "")
    .toLowerCase()
    .split(/[,/|\s]+/)
    .map((token) => token.trim())
    .filter((token) => token.length > 1);
}

function getWeeklyHours(profile) {
  const amount = Math.max(1, Number(profile.timeAmount) || 3);
  return profile.timeUnit === "day" ? amount * 7 : amount;
}

function getTechSearchText(idea) {
  return [
    idea.title,
    idea.description,
    idea.goal,
    ...(idea.languages || []),
    ...(idea.skills || []),
    ...(idea.tracks || [])
  ]
    .join(" ")
    .toLowerCase();
}

function countSkillMatches(idea, userTokens) {
  if (userTokens.length === 0) {
    return 0;
  }
  const haystack = getTechSearchText(idea);
  return userTokens.filter((token) => haystack.includes(token)).length;
}

function scoreIdea(idea, state) {
  let score = 40;
  const userLevel = Number(state.profile.level) || 1;
  const levelDiff = idea.difficulty - userLevel;

  if (levelDiff === 0) {
    score += 28;
  } else if (levelDiff === 1) {
    score += 14;
  } else if (levelDiff === -1) {
    score += 8;
  } else {
    score -= Math.abs(levelDiff) * 20;
  }

  const track = state.profile.track || "general";
  const ideaTracks = Array.isArray(idea.tracks) ? idea.tracks : [];
  if (track !== "general" && track !== "custom") {
    score += ideaTracks.includes(track) ? 40 : -45;
  }

  const userTokens = parseTokens(
    `${state.profile.languagesText} ${state.profile.skillsText} ${state.profile.customTrackText} ${state.profile.personalNote}`
  );
  const skillMatches = countSkillMatches(idea, userTokens);
  score += Math.min(35, skillMatches * 10);

  const weeklyHours = getWeeklyHours(state.profile);
  if (idea.estimatedHours <= weeklyHours) {
    score += 12;
  } else {
    score -= 10;
  }

  const skipIndex = state.skippedIds.lastIndexOf(idea.id);
  if (skipIndex !== -1) {
    const recency = state.skippedIds.length - skipIndex;
    score -= Math.max(10, 40 - recency * 5);
  }

  return score;
}

function filterPoolByTrack(pool, track, userTokens) {
  if (track === "custom") {
    if (userTokens.length === 0) {
      return pool;
    }
    const customMatches = pool.filter((idea) => countSkillMatches(idea, userTokens) > 0);
    return customMatches.length > 0 ? customMatches : pool;
  }
  if (track === "general") {
    return pool;
  }
  const trackMatches = pool.filter(
    (idea) => Array.isArray(idea.tracks) && idea.tracks.includes(track)
  );
  return trackMatches.length > 0 ? trackMatches : pool;
}

function getStrictProfilePool(pool, state) {
  const track = state.profile.track || "general";
  const userLevel = Number(state.profile.level) || 1;
  const userTokens = parseTokens(
    `${state.profile.languagesText} ${state.profile.skillsText} ${state.profile.customTrackText} ${state.profile.personalNote}`
  );

  let candidatePool = filterPoolByTrack(pool, track, userTokens);

  const levelMatches = candidatePool.filter(
    (idea) => Math.abs(idea.difficulty - userLevel) <= 1
  );
  if (levelMatches.length > 0) {
    candidatePool = levelMatches;
  }

  if (userTokens.length > 0) {
    const skillFiltered = candidatePool.filter((idea) => countSkillMatches(idea, userTokens) > 0);
    if (skillFiltered.length > 0) {
      candidatePool = skillFiltered;
    }
  }

  return candidatePool;
}

function getFreshPool(state, excludeId) {
  const activeSet = new Set([...state.completedIds, ...state.startedIds]);
  const unpicked = ALL_IDEAS.filter((idea) => !activeSet.has(idea.id));
  const basePool = unpicked.length > 0 ? unpicked : ALL_IDEAS;
  const profilePool = getStrictProfilePool(basePool, state);

  const unseen = profilePool.filter((idea) => !state.seenIds.includes(idea.id) && idea.id !== excludeId);
  if (unseen.length > 0) {
    return unseen;
  }

  state.seenIds = excludeId ? [excludeId] : [];
  const resetPool = profilePool.filter((idea) => idea.id !== excludeId);
  return resetPool.length > 0 ? resetPool : profilePool;
}

function selectRandomUniqueIdea(state, excludeId = null) {
  if (ALL_IDEAS.length === 0) {
    return null;
  }
  const pool = getFreshPool(state, excludeId);
  const randomIndex = Math.floor(Math.random() * pool.length);
  const chosen = pool[randomIndex] || null;
  if (chosen && !state.seenIds.includes(chosen.id)) {
    state.seenIds.push(chosen.id);
  }
  return chosen;
}

function selectRankedIdea(state, excludeId = null) {
  if (ALL_IDEAS.length === 0) {
    return null;
  }
  const pool = getFreshPool(state, excludeId);
  const ranked = pool
    .map((idea) => ({ idea, score: scoreIdea(idea, state) }))
    .sort((first, second) => second.score - first.score);

  const chosen = ranked[0] ? ranked[0].idea : null;
  if (chosen && !state.seenIds.includes(chosen.id)) {
    state.seenIds.push(chosen.id);
  }
  return chosen;
}

function buildTimeSummary(idea, profile) {
  const amount = Math.max(1, Number(profile.timeAmount) || 3);
  const unit = profile.timeUnit === "week" ? "week" : "day";

  if (unit === "day") {
    const daysNeeded = Math.max(1, Math.ceil(idea.estimatedHours / amount));
    return {
      headline: `ประมาณ ${idea.estimatedHours} ชั่วโมง (ทำจบในราว ${daysNeeded} วัน ตามเวลาที่คุณมี ${amount} ชม./วัน)`,
      reason: `เหตุผลที่ใช้เวลานี้: ${idea.timeReason} — เมื่อแบ่งทำวันละ ${amount} ชม. จะพอดีไม่หนักเกินไป`
    };
  }

  const weeksNeeded = Math.max(1, Math.ceil(idea.estimatedHours / amount));
  const weekText = weeksNeeded === 1 ? "ภายใน 1 สัปดาห์" : `ราว ${weeksNeeded} สัปดาห์`;
  return {
    headline: `ประมาณ ${idea.estimatedHours} ชั่วโมง (ทำจบ${weekText} ตามเวลาที่คุณมี ${amount} ชม./สัปดาห์)`,
    reason: `เหตุผลที่ใช้เวลานี้: ${idea.timeReason} — เมื่อเทียบกับเวลาว่างสัปดาห์ละ ${amount} ชม. จึงจัดเป็นช่วงสั้น ๆ ให้จบได้พอดี`
  };
}

function buildReasonText(idea, state, reasonMode = "random") {
  if (reasonMode === "history") {
    return "เปิดดูโปรเจกต์ที่อยู่ในรายการของคุณ — สามารถศึกษาต่อยอดและอัปเดตสถานะได้ตลอดเวลา";
  }

  const trackLabel =
    state.profile.track === "custom" && state.profile.customTrackText
      ? state.profile.customTrackText
      : TRACK_LABELS[state.profile.track] || "สายงานที่เลือก";

  const userTokens = parseTokens(`${state.profile.languagesText} ${state.profile.skillsText}`);
  const allTags = [...new Set([...(idea.languages || []), ...(idea.skills || [])])];
  const matchedTags = allTags.filter((tag) =>
    userTokens.some((tok) => tag.toLowerCase().includes(tok))
  );
  const matchedSummary =
    matchedTags.length > 0 ? ` และตรงกับทักษะที่คุณเลือก (${matchedTags.slice(0, 4).join(", ")})` : "";

  if (reasonMode === "ranked") {
    return `คัดเลือกจากความสอดคล้องสูงสุดกับสายงาน "${trackLabel}"${matchedSummary}`;
  }
  return `สุ่มแบบไม่ซ้ำจากกลุ่มโปรเจกต์ที่ซิงก์กับสายงาน "${trackLabel}"${matchedSummary}`;
}

function getGlossaryEntry(tagName) {
  if (TECH_GLOSSARY[tagName]) {
    return TECH_GLOSSARY[tagName];
  }
  const lowered = tagName.toLowerCase();
  const matchedKey = Object.keys(TECH_GLOSSARY).find((key) =>
    lowered.includes(key.toLowerCase()) || key.toLowerCase().includes(lowered)
  );
  if (matchedKey) {
    return TECH_GLOSSARY[matchedKey];
  }
  return {
    what: `${tagName} เป็นเครื่องมือหรือแนวคิดสำคัญที่ใช้ประกอบในโครงสร้างของโปรเจกต์นี้`,
    usage: `ใช้ในส่วนการออกแบบและแก้ปัญหาเฉพาะทางของโปรเจกต์ ลองค้นหาเอกสารทางการของ "${tagName}" เพื่อดูวิธีใช้งานร่วมกับส่วนอื่น`
  };
}

function openTechExplainer(tagName) {
  const entry = getGlossaryEntry(tagName);
  dom.techDialogTitle.textContent = tagName;
  dom.techDialogWhat.textContent = entry.what;
  dom.techDialogUsage.textContent = entry.usage;
  if (dom.techInfoDialog && typeof dom.techInfoDialog.showModal === "function") {
    dom.techInfoDialog.showModal();
  }
}

const TECH_ALIAS_GROUPS = {
  js: "javascript",
  javascript: "javascript",
  ts: "typescript",
  typescript: "typescript",
  py: "python",
  python: "python",
  cpp: "c++",
  "c++": "c++",
  csharp: "c#",
  "c#": "c#",
  golang: "go",
  go: "go",
  rs: "rust",
  rust: "rust",
  tailwind: "tailwind css",
  tailwindcss: "tailwind css",
  "tailwind css": "tailwind css",
  nextjs: "next.js",
  "next.js": "next.js",
  reactjs: "react",
  react: "react",
  nodejs: "node.js",
  "node.js": "node.js",
  html5: "html",
  html: "html",
  css3: "css",
  css: "css",
  "luau (roblox)": "luau",
  luau: "luau"
};

function splitCommaList(rawText) {
  return (rawText || "")
    .split(",")
    .map((part) => part.trim())
    .filter((part) => part.length > 0);
}

function extractStackMatchTokens(label) {
  const cleaned = (label || "").trim().toLowerCase();
  if (!cleaned) {
    return [];
  }
  const tokens = new Set();
  const addNormalized = (rawToken) => {
    const trimmed = rawToken.trim();
    if (!trimmed) {
      return;
    }
    tokens.add(trimmed);
    if (TECH_ALIAS_GROUPS[trimmed]) {
      tokens.add(TECH_ALIAS_GROUPS[trimmed]);
    }
  };

  addNormalized(cleaned);
  cleaned
    .replace(/[()]/g, "/")
    .split(/[\/,&]+/)
    .forEach(addNormalized);

  return [...tokens];
}

function appendNonDuplicateUserExtras(ideaItems, userItems) {
  const existingTokens = new Set();
  const merged = [];
  const addedUserSet = new Set();

  ideaItems.forEach((itemLabel) => {
    const trimmed = (itemLabel || "").trim();
    if (!trimmed) {
      return;
    }
    const alreadyAdded = merged.some(
      (existing) => existing.toLowerCase() === trimmed.toLowerCase()
    );
    if (alreadyAdded) {
      return;
    }
    merged.push(trimmed);
    extractStackMatchTokens(trimmed).forEach((tok) => existingTokens.add(tok));
  });

  userItems.forEach((itemLabel) => {
    const trimmed = (itemLabel || "").trim();
    if (!trimmed) {
      return;
    }
    const tokens = extractStackMatchTokens(trimmed);
    if (tokens.some((tok) => existingTokens.has(tok))) {
      return;
    }
    merged.push(trimmed);
    addedUserSet.add(trimmed.toLowerCase());
    tokens.forEach((tok) => existingTokens.add(tok));
  });

  return { merged, addedUserSet };
}

function getAdaptedIdeaStack(idea, profile) {
  const userLanguages = splitCommaList(profile.languagesText);
  const userSkills = splitCommaList(profile.skillsText);
  const langMerge = appendNonDuplicateUserExtras(idea.languages || [], userLanguages);
  const skillMerge = appendNonDuplicateUserExtras(idea.skills || [], userSkills);

  return {
    languages: langMerge.merged,
    skills: skillMerge.merged,
    addedUserLangSet: langMerge.addedUserSet,
    addedUserSkillSet: skillMerge.addedUserSet
  };
}

function renderClickableTechStack(container, rawItems, isLanguage = false, addedUserTagSet = new Set()) {
  container.textContent = "";
  const uniqueTags = [...new Set(rawItems)];
  uniqueTags.forEach((tagLabel) => {
    const isAddedFromUser = addedUserTagSet.has(tagLabel.toLowerCase());
    const btn = document.createElement("button");
    btn.type = "button";
    const baseClass = isLanguage ? "tag-btn lang-tag-btn" : "tag-btn";
    btn.className = isAddedFromUser ? `${baseClass} is-user-tag` : baseClass;
    btn.textContent = isAddedFromUser ? `★ ${tagLabel}` : tagLabel;
    btn.title = isAddedFromUser
      ? `${tagLabel} (เพิ่มจากที่คุณเลือก — กดดูคำอธิบาย)`
      : `คลิกเพื่อดูคำอธิบาย ${tagLabel}`;
    btn.addEventListener("click", () => openTechExplainer(tagLabel));
    container.appendChild(btn);
  });
}

function showFeedback(message) {
  dom.feedbackBanner.textContent = message;
  dom.feedbackBanner.hidden = false;
}

function hideFeedback() {
  dom.feedbackBanner.hidden = true;
}

function switchTab(target) {
  const showDiscover = target === "discover";
  dom.tabDiscover.classList.toggle("is-active", showDiscover);
  dom.tabDiscover.setAttribute("aria-selected", String(showDiscover));
  dom.panelDiscover.hidden = !showDiscover;

  dom.tabHistory.classList.toggle("is-active", !showDiscover);
  dom.tabHistory.setAttribute("aria-selected", String(!showDiscover));
  dom.panelHistory.hidden = showDiscover;
}

function renderPillList(container, items, isLanguage, onRemove) {
  container.textContent = "";
  if (items.length === 0) {
    container.hidden = true;
    return;
  }
  container.hidden = false;
  items.forEach((label) => {
    const chip = document.createElement("span");
    chip.className = isLanguage ? "selected-skill-pill selected-lang-pill" : "selected-skill-pill";
    const text = document.createElement("span");
    text.textContent = label;
    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "selected-skill-remove";
    removeBtn.setAttribute("aria-label", `ลบ ${label}`);
    removeBtn.textContent = "×";
    removeBtn.addEventListener("click", () => onRemove(label));
    chip.append(text, removeBtn);
    container.appendChild(chip);
  });
}

function renderSelectedLanguagePills() {
  renderPillList(dom.selectedLanguagesList, pickedLanguagePills, true, (target) => {
    pickedLanguagePills = pickedLanguagePills.filter((itemLabel) => itemLabel !== target);
    renderSelectedLanguagePills();
  });
}

function renderSelectedSkillPills() {
  renderPillList(dom.selectedSkillsList, pickedSkillPills, false, (target) => {
    pickedSkillPills = pickedSkillPills.filter((itemLabel) => itemLabel !== target);
    renderSelectedSkillPills();
  });
}

function getCombinedListText(pills, inputEl) {
  const customParts = inputEl.value
    .split(",")
    .map((part) => part.trim())
    .filter((part) => part.length > 0);
  return [...new Set([...pills, ...customParts])].join(", ");
}

function getCombinedLanguagesText() {
  return getCombinedListText(pickedLanguagePills, dom.profileLanguages);
}

function getCombinedSkillsText() {
  return getCombinedListText(pickedSkillPills, dom.profileSkills);
}

function getCombinedAiToolsText() {
  const checkedTools = dom.aiToolsCheckboxes
    ? Array.from(dom.aiToolsCheckboxes.querySelectorAll('input[type="checkbox"]:checked')).map((cb) => cb.value.trim())
    : [];
  const customTools = splitCommaList(dom.profileAiTools ? dom.profileAiTools.value : "");
  const seenLower = new Set();
  const mergedTools = [];

  [...checkedTools, ...customTools].forEach((toolName) => {
    const key = toolName.toLowerCase();
    if (!seenLower.has(key)) {
      seenLower.add(key);
      mergedTools.push(toolName);
    }
  });

  return mergedTools.join(", ");
}

function syncAiToolCheckboxesAndInput(savedAiToolsText) {
  if (!dom.aiToolsCheckboxes || !dom.profileAiTools) {
    return;
  }
  const savedList = splitCommaList(savedAiToolsText);
  const savedLowerSet = new Set(savedList.map((entry) => entry.toLowerCase()));
  const presetLowerSet = new Set();

  dom.aiToolsCheckboxes.querySelectorAll('input[type="checkbox"]').forEach((checkbox) => {
    const presetLower = checkbox.value.trim().toLowerCase();
    presetLowerSet.add(presetLower);
    checkbox.checked = savedLowerSet.has(presetLower);
  });

  dom.profileAiTools.value = savedList
    .filter((entry) => !presetLowerSet.has(entry.toLowerCase()))
    .join(", ");
}

function showProfileError(message) {
  dom.profileErrorBanner.textContent = message;
  dom.profileErrorBanner.hidden = false;
}

function hideProfileError() {
  dom.profileErrorBanner.hidden = true;
}

function updateCustomTrackVisibility() {
  const isCustom = dom.profileTrack.value === "custom";
  dom.customTrackField.hidden = !isCustom;
  dom.profileCustomTrack.required = isCustom;
}

function partitionPickerPills(pickerEl, textInputEl, savedText) {
  const optionSet = new Set(
    Array.from(pickerEl.options)
      .map((opt) => opt.value)
      .filter(Boolean)
  );
  const allSaved = splitCommaList(savedText);
  textInputEl.value = allSaved.filter((entry) => !optionSet.has(entry)).join(", ");
  return allSaved.filter((entry) => optionSet.has(entry));
}

function renderProfileSection(state, forceOpen = false) {
  dom.profileTimeAmount.value = String(state.profileSaved ? state.profile.timeAmount : state.profile.timeAmount || 0);
  dom.profileTimeUnit.value = state.profile.timeUnit || "day";
  dom.profileLevel.value = state.profile.level ? String(state.profile.level) : "";
  dom.profileTrack.value = state.profile.track || "";
  dom.profileCustomTrack.value = state.profile.customTrackText || "";
  dom.profilePersonalNote.value = state.profile.personalNote || "";

  pickedLanguagePills = partitionPickerPills(dom.languagePicker, dom.profileLanguages, state.profile.languagesText);
  pickedSkillPills = partitionPickerPills(dom.skillPicker, dom.profileSkills, state.profile.skillsText);
  syncAiToolCheckboxesAndInput(state.profile.aiToolsText);

  renderSelectedLanguagePills();
  renderSelectedSkillPills();
  updateCustomTrackVisibility();
  hideProfileError();

  if (!state.profileSaved) {
    dom.profileForm.hidden = false;
    dom.profileSummaryLine.hidden = true;
    dom.toggleProfileBtn.hidden = true;
    dom.profileGateCard.hidden = false;
    dom.ideaCardSection.hidden = true;
    if (dom.shuffleStage) {
      dom.shuffleStage.hidden = true;
    }
    dom.ideaCardSection.classList.remove("is-shuffling");
    return;
  }

  const unitText = state.profile.timeUnit === "day" ? "ชม./วัน" : "ชม./สัปดาห์";
  const trackText =
    state.profile.track === "custom" && state.profile.customTrackText
      ? state.profile.customTrackText
      : TRACK_LABELS[state.profile.track] || "ทั่วไป";
  const levelText = LEVEL_LABELS[state.profile.level] || "Beginner";
  const langText = state.profile.languagesText || "ยังไม่ระบุ";
  const skillText = state.profile.skillsText || "ยังไม่ระบุ";
  const aiToolsSegment = state.profile.aiToolsText ? ` · AI ที่ใช้: ${state.profile.aiToolsText}` : "";

  dom.profileSummaryLine.textContent =
    `สายงาน: ${trackText} · เวลา: ${state.profile.timeAmount} ${unitText} · ระดับ: ${levelText} · ภาษา: ${langText} · ทักษะ: ${skillText}${aiToolsSegment}`;

  dom.profileForm.hidden = !forceOpen;
  dom.profileSummaryLine.hidden = forceOpen;
  dom.toggleProfileBtn.hidden = false;
  dom.toggleProfileBtn.textContent = forceOpen ? "ซ่อนฟอร์ม" : "แก้ไขข้อมูลส่วนตัว";
  dom.profileGateCard.hidden = true;
  dom.ideaCardSection.hidden = false;
}

function renderRecommendation(state, idea, reasonMode = "random") {
  if (!state.profileSaved) {
    return;
  }
  if (!idea) {
    dom.ideaTitle.textContent = "ไม่มีไอเดียที่ตรงเงื่อนไขเพิ่มเติมในรอบนี้";
    dom.ideaDescription.textContent = "ลองกด 'สุ่มโปรเจกต์ใหม่' หรือปรับข้อมูลส่วนตัวด้านบนได้";
    dom.ideaReason.textContent = "พร้อมเริ่มรอบใหม่ได้เสมอ";
    return;
  }

  const timeSummary = buildTimeSummary(idea, state.profile);
  const adapted = getAdaptedIdeaStack(idea, state.profile);
  dom.ideaTitle.textContent = idea.title;
  dom.ideaCategory.textContent = CATEGORY_LABELS[idea.category] || idea.category;
  dom.ideaDescription.textContent = idea.description;
  dom.ideaReason.textContent = buildReasonText(idea, state, reasonMode);
  dom.ideaTime.textContent = timeSummary.headline;
  dom.ideaTimeReason.textContent = timeSummary.reason;
  renderClickableTechStack(dom.ideaLanguages, adapted.languages, true, adapted.addedUserLangSet);
  renderClickableTechStack(dom.ideaSkills, adapted.skills, false, adapted.addedUserSkillSet);
  dom.ideaProblem.textContent = idea.problem;
  dom.ideaGoal.textContent = idea.goal;
  dom.ideaDoneCriteria.textContent = idea.doneCriteria;
  dom.ideaExtension.textContent = idea.nextExtension;
  if (dom.copyAiHint) {
    const savedAiTools = state.profile.aiToolsText || "";
    dom.copyAiHint.hidden = !savedAiTools;
    dom.copyAiHint.textContent = savedAiTools
      ? `Prompt จะถูกจัดรูปแบบให้เข้ากับ AI / เครื่องมือที่คุณเลือก: ${savedAiTools}`
      : "";
  }
}

function createProjectListItem(idea, actionButtons) {
  const li = document.createElement("li");
  li.className = "compact-item";

  const titleSpan = document.createElement("span");
  titleSpan.textContent = idea.title;

  const actionsDiv = document.createElement("div");
  actionsDiv.className = "compact-item-actions";
  actionButtons.forEach((btn) => actionsDiv.appendChild(btn));

  li.append(titleSpan, actionsDiv);
  return li;
}

function makeSmallButton(label, className, onClick) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = `btn btn-sm ${className}`;
  btn.textContent = label;
  btn.addEventListener("click", onClick);
  return btn;
}

function renderHistory(state) {
  const startedLen = state.startedIds.length;
  const savedLen = state.savedIds.length;
  const myTotal = startedLen + savedLen;

  dom.myProjectsBadge.textContent = String(myTotal);

  dom.startedCount.textContent = String(startedLen);
  dom.startedList.textContent = "";
  if (startedLen === 0) {
    const emptyLi = document.createElement("li");
    emptyLi.className = "empty-state";
    emptyLi.textContent = "ยังไม่มีโปรเจกต์ที่เริ่มทำ";
    dom.startedList.appendChild(emptyLi);
  } else {
    [...state.startedIds].reverse().forEach((startedId) => {
      const idea = findIdeaById(startedId);
      if (!idea) {
        return;
      }
      const openBtn = makeSmallButton("เปิดดู", "btn-secondary", () => {
        appState.currentRecommendationId = idea.id;
        saveState(appState);
        renderRecommendation(appState, idea, "history");
        hideFeedback();
        switchTab("discover");
      });
      const removeStartedBtn = makeSmallButton("นำออก", "btn-ghost", () => {
        appState.startedIds = appState.startedIds.filter((id) => id !== idea.id);
        saveState(appState);
        renderHistory(appState);
      });
      dom.startedList.appendChild(createProjectListItem(idea, [openBtn, removeStartedBtn]));
    });
  }

  dom.savedCount.textContent = String(savedLen);
  dom.savedList.textContent = "";
  if (savedLen === 0) {
    const emptyLi = document.createElement("li");
    emptyLi.className = "empty-state";
    emptyLi.textContent = "ยังไม่มีโปรเจกต์ที่สนใจบันทึกไว้";
    dom.savedList.appendChild(emptyLi);
  } else {
    [...state.savedIds].reverse().forEach((savedId) => {
      const idea = findIdeaById(savedId);
      if (!idea) {
        return;
      }
      const openBtn = makeSmallButton("เปิดดู", "btn-secondary", () => {
        appState.currentRecommendationId = idea.id;
        saveState(appState);
        renderRecommendation(appState, idea, "history");
        hideFeedback();
        switchTab("discover");
      });
      const removeBtn = makeSmallButton("ลบ", "btn-ghost", () => {
        appState.savedIds = appState.savedIds.filter((id) => id !== idea.id);
        saveState(appState);
        renderHistory(appState);
      });
      dom.savedList.appendChild(createProjectListItem(idea, [openBtn, removeBtn]));
    });
  }
}

async function playStartProjectChime() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) {
    return;
  }
  const sfxCtx = new AudioCtx();
  if (sfxCtx.state === "suspended") {
    try {
      await sfxCtx.resume();
    } catch {
      return;
    }
  }
  const notes = [523.25, 659.25, 783.99];
  const baseTime = sfxCtx.currentTime;
  notes.forEach((freq, idx) => {
    const osc = sfxCtx.createOscillator();
    const gain = sfxCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, baseTime + idx * 0.09);

    gain.gain.setValueAtTime(0.0001, baseTime + idx * 0.09);
    gain.gain.linearRampToValueAtTime(0.18, baseTime + idx * 0.09 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, baseTime + idx * 0.09 + 0.45);

    osc.connect(gain);
    gain.connect(sfxCtx.destination);
    osc.start(baseTime + idx * 0.09);
    osc.stop(baseTime + idx * 0.09 + 0.48);
  });
  window.setTimeout(() => {
    sfxCtx.close().catch((err) => console.debug("AudioContext close skipped:", err));
  }, 1200);
}

/* ==================== SHOOTING STARS BACKGROUND ==================== */
function renderStarfieldFrame(ctx, field) {
  ctx.clearRect(0, 0, field.width, field.height);

  for (const star of field.stars) {
    star.alpha += star.twinkleSpeed;
    if (star.alpha > 0.9 || star.alpha < 0.2) {
      star.twinkleSpeed *= -1;
    }
    ctx.fillStyle = `rgba(210, 228, 255, ${star.alpha.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fill();
  }

  if (Math.random() < 0.014 && field.shootingStars.length < 3) {
    field.shootingStars.push({
      x: Math.random() * field.width * 0.85 + field.width * 0.1,
      y: Math.random() * field.height * 0.35,
      vx: -(Math.random() * 4 + 5),
      vy: Math.random() * 2.5 + 2.5,
      length: Math.random() * 90 + 70,
      life: 1
    });
  }

  field.shootingStars = field.shootingStars.filter((meteor) => meteor.life > 0.02);
  for (const meteor of field.shootingStars) {
    const tailX = meteor.x - meteor.vx * (meteor.length / 8);
    const tailY = meteor.y - meteor.vy * (meteor.length / 8);
    const grad = ctx.createLinearGradient(meteor.x, meteor.y, tailX, tailY);
    grad.addColorStop(0, `rgba(147, 197, 253, ${meteor.life.toFixed(2)})`);
    grad.addColorStop(1, "rgba(147, 197, 253, 0)");

    ctx.strokeStyle = grad;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(meteor.x, meteor.y);
    ctx.lineTo(tailX, tailY);
    ctx.stroke();

    meteor.x += meteor.vx;
    meteor.y += meteor.vy;
    meteor.life *= 0.965;
  }
}

function initStarfield() {
  const canvas = dom.starCanvas;
  if (!canvas) {
    return;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return;
  }

  const field = { width: 0, height: 0, stars: [], shootingStars: [] };

  function resize() {
    field.width = window.innerWidth;
    field.height = window.innerHeight;
    canvas.width = field.width;
    canvas.height = field.height;
    const count = Math.min(110, Math.floor((field.width * field.height) / 14000));
    field.stars = Array.from({ length: count }, () => ({
      x: Math.random() * field.width,
      y: Math.random() * field.height,
      radius: Math.random() * 1.4 + 0.4,
      alpha: Math.random() * 0.6 + 0.25,
      twinkleSpeed: Math.random() * 0.015 + 0.005
    }));
  }

  function tick() {
    renderStarfieldFrame(ctx, field);
    requestAnimationFrame(tick);
  }

  resize();
  window.addEventListener("resize", resize);
  tick();
}

/* ==================== SOFT CURSOR GLOW ==================== */
function initCursorGlow() {
  const glow = dom.cursorGlow;
  if (!glow || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    return;
  }

  window.addEventListener("pointermove", (event) => {
    const offsetX = event.clientX - 170;
    const offsetY = event.clientY - 170;
    glow.style.opacity = "1";
    glow.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`;
  });

  document.addEventListener("mouseleave", () => {
    glow.style.opacity = "0";
  });
}

/* ==================== SOFT AMBIENT MUSIC (WEB AUDIO API) ==================== */
const ambientAudio = {
  ctx: null,
  masterGain: null,
  timerId: null,
  isPlaying: false,
  noteIndex: 0,
  chords: [
    [261.63, 329.63, 392.0],
    [220.0, 261.63, 329.63],
    [174.61, 220.0, 261.63],
    [196.0, 246.94, 293.66]
  ]
};

function updateMusicButton() {
  if (!dom.musicToggleBtn) {
    return;
  }
  const active = ambientAudio.isPlaying && !appState.musicMuted;
  dom.musicToggleBtn.textContent = active ? "เพลง: เปิด" : "เพลง: ปิด";
  dom.musicToggleBtn.setAttribute("aria-pressed", String(active));
}

function playSoftChord(frequencies) {
  if (!ambientAudio.ctx || !ambientAudio.masterGain || ambientAudio.ctx.state !== "running") {
    return;
  }
  const now = ambientAudio.ctx.currentTime;
  frequencies.forEach((freq, idx) => {
    const osc = ambientAudio.ctx.createOscillator();
    const noteGain = ambientAudio.ctx.createGain();
    osc.type = idx === 0 ? "triangle" : "sine";
    osc.frequency.setValueAtTime(freq, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(idx === 0 ? 0.22 : 0.14, now + 0.7);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

    osc.connect(noteGain);
    noteGain.connect(ambientAudio.masterGain);
    osc.start(now);
    osc.stop(now + 3.3);
  });
}

async function startAmbientMusic() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) {
    return;
  }
  if (!ambientAudio.ctx) {
    ambientAudio.ctx = new AudioCtx();
    ambientAudio.masterGain = ambientAudio.ctx.createGain();
    ambientAudio.masterGain.gain.value = 0.22;
    ambientAudio.masterGain.connect(ambientAudio.ctx.destination);
  }
  if (ambientAudio.ctx.state === "suspended") {
    try {
      await ambientAudio.ctx.resume();
    } catch {
      return;
    }
  }

  ambientAudio.masterGain.gain.setValueAtTime(0.22, ambientAudio.ctx.currentTime);
  if (ambientAudio.timerId) {
    clearInterval(ambientAudio.timerId);
  }

  ambientAudio.isPlaying = true;
  playSoftChord(ambientAudio.chords[ambientAudio.noteIndex % ambientAudio.chords.length]);
  ambientAudio.noteIndex += 1;

  ambientAudio.timerId = window.setInterval(() => {
    if (!ambientAudio.isPlaying || appState.musicMuted) {
      return;
    }
    playSoftChord(ambientAudio.chords[ambientAudio.noteIndex % ambientAudio.chords.length]);
    ambientAudio.noteIndex += 1;
  }, 3000);

  updateMusicButton();
}

async function stopAmbientMusic() {
  ambientAudio.isPlaying = false;
  if (ambientAudio.timerId) {
    clearInterval(ambientAudio.timerId);
    ambientAudio.timerId = null;
  }
  if (ambientAudio.ctx && ambientAudio.masterGain) {
    ambientAudio.masterGain.gain.setValueAtTime(0, ambientAudio.ctx.currentTime);
    if (ambientAudio.ctx.state === "running") {
      try {
        await ambientAudio.ctx.suspend();
      } catch {
        // ignore suspend errors
      }
    }
  }
  updateMusicButton();
}

/* ==================== APP INIT & EVENTS ==================== */
const appState = loadState();
let isShufflingIdea = false;

function setShuffleControlsDisabled(disabled) {
  if (dom.startBtn) {
    dom.startBtn.disabled = disabled;
  }
  if (dom.randomBtn) {
    dom.randomBtn.disabled = disabled;
  }
  if (dom.saveBtn) {
    dom.saveBtn.disabled = disabled;
  }
  if (dom.copyIdeaBtn) {
    dom.copyIdeaBtn.disabled = disabled;
  }
}

function playRandomIdeaAnimation(finalIdea, reasonMode = "random") {
  if (!finalIdea || !dom.ideaCardSection || !dom.shuffleStage) {
    renderRecommendation(appState, finalIdea, reasonMode);
    return Promise.resolve();
  }

  const previewPool = getStrictProfilePool(ALL_IDEAS, appState);
  const candidates = previewPool.length > 1 ? previewPool : ALL_IDEAS;
  const stepDelays = [55, 65, 80, 95, 115, 140, 170, 210, 255];

  isShufflingIdea = true;
  setShuffleControlsDisabled(true);
  hideFeedback();

  dom.ideaCardSection.classList.remove("is-revealed");
  dom.shuffleStage.hidden = false;
  dom.ideaCardSection.classList.add("is-shuffling");

  return new Promise((resolve) => {
    let stepIndex = 0;

    function runFrame() {
      if (stepIndex < stepDelays.length) {
        const sample = candidates[Math.floor(Math.random() * candidates.length)];
        dom.shuffleRollingTitle.classList.add("is-rolling");
        window.setTimeout(() => {
          if (sample) {
            dom.shuffleRollingTitle.textContent = sample.title;
            dom.shuffleRollingCategory.textContent = CATEGORY_LABELS[sample.category] || sample.category;
          }
          dom.shuffleRollingTitle.classList.remove("is-rolling");
        }, 32);

        const waitMs = stepDelays[stepIndex];
        stepIndex += 1;
        window.setTimeout(runFrame, waitMs);
        return;
      }

      dom.shuffleRollingTitle.classList.remove("is-rolling");
      dom.shuffleStage.hidden = true;
      dom.ideaCardSection.classList.remove("is-shuffling");
      renderRecommendation(appState, finalIdea, reasonMode);
      void dom.ideaCardSection.offsetWidth;
      dom.ideaCardSection.classList.add("is-revealed");
      isShufflingIdea = false;
      setShuffleControlsDisabled(false);
      resolve();
    }

    runFrame();
  });
}

function initApp() {
  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

  if (isStandalone && dom.installAppBtn) {
    dom.installAppBtn.hidden = true;
  }

  if (IS_LOCAL_TEST_PREVIEW) {
    const noticeEl = document.querySelector(".storage-notice");
    if (noticeEl) {
      noticeEl.textContent = "โหมดทดสอบ localhost:8090 — รีเฟรชจะจำลองการเข้าใช้ครั้งแรกเสมอ (เว็บจริงบันทึกข้อมูลปกติ)";
    }
  }

  renderProfileSection(appState, false);

  if (appState.profileSaved) {
    const savedCurrent = appState.currentRecommendationId
      ? findIdeaById(appState.currentRecommendationId)
      : null;
    const initialIdea = savedCurrent || selectRankedIdea(appState, null);
    appState.currentRecommendationId = initialIdea ? initialIdea.id : null;
    saveState(appState);
    renderRecommendation(appState, initialIdea, savedCurrent ? "random" : "ranked");
  }

function syncOfflineStatus() {
  if (!dom.offlineBadge) {
    return;
  }
  dom.offlineBadge.hidden = navigator.onLine;
}

  renderHistory(appState);
  updateMusicButton();
  syncOfflineStatus();
  window.addEventListener("online", syncOfflineStatus);
  window.addEventListener("offline", syncOfflineStatus);
  initStarfield();
  initCursorGlow();

  if (dom.welcomeDialog && typeof dom.welcomeDialog.showModal === "function") {
    dom.welcomeDialog.showModal();
  }
}

dom.tabDiscover.addEventListener("click", () => switchTab("discover"));
dom.tabHistory.addEventListener("click", () => switchTab("history"));

dom.musicToggleBtn.addEventListener("click", async () => {
  if (ambientAudio.isPlaying && !appState.musicMuted) {
    appState.musicMuted = true;
    saveState(appState);
    await stopAmbientMusic();
    return;
  }
  appState.musicMuted = false;
  saveState(appState);
  await startAmbientMusic();
});

dom.acceptDisclaimerBtn.addEventListener("click", async () => {
  if (dom.welcomeDialog) {
    dom.welcomeDialog.close();
  }
  if (!appState.musicMuted) {
    await startAmbientMusic();
  }
});

dom.closeTechDialogBtn.addEventListener("click", () => {
  if (dom.techInfoDialog) {
    dom.techInfoDialog.close();
  }
});

dom.profileTrack.addEventListener("change", () => {
  updateCustomTrackVisibility();
  const chosenTrack = dom.profileTrack.value;
  if (chosenTrack === "custom") {
    pickedLanguagePills = [];
    pickedSkillPills = [];
    renderSelectedLanguagePills();
    renderSelectedSkillPills();
    dom.skillAutoHint.textContent = "คุณเลือกระบุสายงานเอง — กรุณาเลือกหรือพิมพ์ภาษาโปรแกรมและทักษะด้วยตัวเอง";
    dom.skillAutoHint.hidden = false;
    return;
  }
  const recommended = TRACK_RECOMMENDED_PROFILE[chosenTrack];
  if (recommended) {
    pickedLanguagePills = [...recommended.languages];
    pickedSkillPills = [...recommended.skills];
    renderSelectedLanguagePills();
    renderSelectedSkillPills();
    dom.skillAutoHint.textContent = "ระบบแนะนำภาษาโปรแกรมและทักษะพื้นฐานของสายงานนี้ให้อัตโนมัติ (กด × ลบ หรือเพิ่มเองได้)";
    dom.skillAutoHint.hidden = false;
  } else {
    dom.skillAutoHint.hidden = true;
  }
});

dom.languagePicker.addEventListener("change", () => {
  const chosenLang = dom.languagePicker.value;
  if (!chosenLang) {
    return;
  }
  if (!pickedLanguagePills.includes(chosenLang)) {
    pickedLanguagePills.push(chosenLang);
    renderSelectedLanguagePills();
  }
  dom.languagePicker.value = "";
});

dom.skillPicker.addEventListener("change", () => {
  const chosenSkill = dom.skillPicker.value;
  if (!chosenSkill) {
    return;
  }
  if (!pickedSkillPills.includes(chosenSkill)) {
    pickedSkillPills.push(chosenSkill);
    renderSelectedSkillPills();
  }
  dom.skillPicker.value = "";
});

dom.toggleProfileBtn.addEventListener("click", () => {
  const shouldOpen = dom.profileForm.hidden;
  renderProfileSection(appState, shouldOpen);
});

dom.profileForm.addEventListener("submit", (event) => {
  event.preventDefault();
  hideProfileError();

  const timeAmount = Number(dom.profileTimeAmount.value);
  const level = Number(dom.profileLevel.value);
  const track = dom.profileTrack.value;
  const customTrackText = dom.profileCustomTrack.value.trim();
  const combinedLanguages = getCombinedLanguagesText();
  const combinedSkills = getCombinedSkillsText();

  if (!Number.isFinite(timeAmount) || timeAmount <= 0) {
    showProfileError("กรุณากรอกเวลาที่สะดวกฝึกมากกว่า 0 ชั่วโมงก่อนกด Save");
    dom.profileTimeAmount.focus();
    return;
  }
  if (!level) {
    showProfileError("กรุณาเลือกระดับประสบการณ์ของคุณ");
    dom.profileLevel.focus();
    return;
  }
  if (!track || (track === "custom" && !customTrackText)) {
    showProfileError("กรุณาเลือกสายงานหรือระบุสายงานของคุณเอง");
    return;
  }
  if (!combinedLanguages && !combinedSkills) {
    showProfileError("กรุณาเลือกภาษาโปรแกรมหรือทักษะอย่างน้อย 1 อย่าง");
    dom.languagePicker.focus();
    return;
  }

  appState.profile = {
    timeAmount,
    timeUnit: dom.profileTimeUnit.value === "week" ? "week" : "day",
    level,
    track,
    customTrackText,
    languagesText: combinedLanguages,
    skillsText: combinedSkills,
    aiToolsText: getCombinedAiToolsText(),
    personalNote: dom.profilePersonalNote.value.trim()
  };
  appState.profileSaved = true;
  appState.seenIds = [];

  const pickedIdea = selectRankedIdea(appState, null);
  appState.currentRecommendationId = pickedIdea ? pickedIdea.id : null;
  saveState(appState);

  renderProfileSection(appState, false);
  playRandomIdeaAnimation(pickedIdea, "ranked").then(() => {
    showFeedback("บันทึกข้อมูลส่วนตัวและซิงก์ไอเดียให้ตรงกับสายงาน ทักษะ และเวลาของคุณเรียบร้อยแล้ว");
  });
});

const DEFAULT_AI_TOOL_PRESETS = [
  "Antigravity",
  "Codex",
  "VS Code",
  "Claude Code",
  "Cursor",
  "GitHub Copilot",
  "Windsurf",
  "ChatGPT",
  "Gemini",
  "Claude"
];

let selectedCopyAiTarget = "__all__";

function resolveTargetAiToolsText(profile, targetAi) {
  if (targetAi === "__general__") {
    return "";
  }
  if (!targetAi || targetAi === "__all__") {
    return profile.aiToolsText || "";
  }
  return targetAi;
}

function buildAiToolSectionLines(aiToolsText, lang) {
  const chosenTools = splitCommaList(aiToolsText);
  if (chosenTools.length === 0) {
    return [];
  }
  const isEnglish = lang === "en";
  const header = isEnglish
    ? `## 5. Tool-Specific Adaptation (${chosenTools.join(", ")})`
    : `## 5. การปรับรูปแบบคำตอบให้เข้ากับ AI / เครื่องมือที่ใช้ (${chosenTools.join(", ")})`;

  const lines = [``, header];
  chosenTools.forEach((toolName) => {
    const preset = AI_TOOL_GUIDANCE[toolName.toLowerCase()];
    if (preset) {
      lines.push(`- ${isEnglish ? preset.en : preset.th}`);
      return;
    }
    const customLine = isEnglish
      ? `${toolName}: Tailor file layout, step boundaries, prompts, and verification commands specifically to work smoothly inside ${toolName}.`
      : `${toolName}: ปรับวิธีอธิบาย โครงสร้างไฟล์ คำสั่งเทสต์ และขั้นตอนลงมือทำทีละขั้นให้ทำงานร่วมกับ ${toolName} ได้คล่องตัวที่สุด`;
    lines.push(`- ${customLine}`);
  });

  if (chosenTools.length > 1) {
    lines.push(
      isEnglish
        ? `- Multi-Tool Workflow: Coordinate clearly across (${chosenTools.join(" + ")}), stating which actions belong in the editor/IDE, CLI/agent, or learning chat.`
        : `- การใช้งานร่วมกันหลายตัว (${chosenTools.join(" + ")}): ช่วยแยกให้ชัดเจนว่าขั้นตอนใดควรทำใน Editor/IDE, ส่วนใดควรรันคำสั่งหรือตรวจสอบใน Terminal/Agent และส่วนใดควรถามทบทวนความเข้าใจ`
    );
  }
  return lines;
}

function buildEnglishCopyPrompt(idea, profile, targetAi = "") {
  const adapted = getAdaptedIdeaStack(idea, profile);
  const allStack = [...new Set([...adapted.languages, ...adapted.skills])];
  const langText = adapted.languages.join(", ");
  const skillText = adapted.skills.join(", ");
  const trackLabel =
    profile.track === "custom" && profile.customTrackText
      ? profile.customTrackText
      : TRACK_LABELS[profile.track] || "General Software Engineering";
  const levelLabel = LEVEL_LABELS[profile.level] || "Developer";
  const unitLabel = profile.timeUnit === "week" ? "hours/week" : "hours/day";
  const activeAiTools = resolveTargetAiToolsText(profile, targetAi);
  const aiToolsLine = activeAiTools ? `- Target AI / Coding Tool: ${activeAiTools}` : "";
  const personalNoteLine = profile.personalNote ? `- Additional personal notes: ${profile.personalNote}` : "";
  const techLines = allStack.map((tag) => `  - ${tag}`);
  const aiToolSection = buildAiToolSectionLines(activeAiTools, "en");
  const environmentIntro = activeAiTools
    ? ` Tailor your workflow, instructions, and verification steps specifically for: ${activeAiTools}.`
    : "";

  return [
    `You are my senior software engineering mentor and coding coach.${environmentIntro} Help me research, architect, and build the project below step by step so I can learn deeply and create real working software.`,
    ``,
    `## 1. My Profile & Context`,
    `- Target Track / Goal: ${trackLabel}`,
    `- Experience Level: ${levelLabel}`,
    `- Available Study Time: ${profile.timeAmount} ${unitLabel}`,
    `- Programming Languages: ${profile.languagesText || langText}`,
    `- Frameworks, Tools & Skills: ${profile.skillsText || skillText}`,
    aiToolsLine,
    personalNoteLine,
    ``,
    `## 2. Project Specification (from NextCode)`,
    `- Project Title: ${idea.title}`,
    `- Category: ${CATEGORY_LABELS[idea.category] || idea.category}`,
    `- Overview: ${idea.description}`,
    `- Problem Solved / Value: ${idea.problem}`,
    `- Core Goal: ${idea.goal}`,
    `- Programming Languages: ${langText}`,
    `- Related Skills & Concepts: ${skillText}`,
    `- Estimated Scope: ~${idea.estimatedHours} hours total (${idea.timeReason})`,
    `- Definition of Done: ${idea.doneCriteria}`,
    `- Next-Level Extension: ${idea.nextExtension}`,
    ``,
    `## 3. Technologies & Concepts to Study`,
    ...techLines,
    ``,
    `## 4. Coaching Instructions`,
    `1. **Research Roadmap:** Order the exact concepts I should study first, plus search keywords and official documentation links to read.`,
    `2. **System Architecture:** Help me design a clean folder structure, data flow, and data model/API/state tailored to my "${levelLabel}" level.`,
    `3. **Time-Boxed Milestones:** Break the build into small verifiable milestones that fit my schedule of ${profile.timeAmount} ${unitLabel}.`,
    `4. **Common Pitfalls & Edge Cases:** Warn me about security, performance, or logic bugs common in this type of project.`,
    `5. **Portfolio Extensions:** Suggest 2–3 practical upgrades after completing the core version.`,
    `6. **Interactive Guidance:** Do NOT dump the full project code at once. Ask 2 quick comprehension check questions and give me ONLY Step 1 to implement first, along with how to verify it works.`,
    ...aiToolSection
  ]
    .filter((line, index, arr) => !(line === "" && (index === 0 || arr[index - 1] === "")))
    .join("\n");
}

function buildIdeaCopyText(idea, profile, lang = "th", targetAi = "") {
  if (lang === "en") {
    return buildEnglishCopyPrompt(idea, profile, targetAi);
  }
  const timeSummary = buildTimeSummary(idea, profile);
  const adapted = getAdaptedIdeaStack(idea, profile);
  const allStack = [...new Set([...adapted.languages, ...adapted.skills])];
  const langText = adapted.languages.join(", ");
  const skillText = adapted.skills.join(", ");
  const trackLabel =
    profile.track === "custom" && profile.customTrackText
      ? profile.customTrackText
      : TRACK_LABELS[profile.track] || "ทั่วไป";
  const levelLabel = LEVEL_LABELS[profile.level] || "ไม่ระบุ";
  const unitLabel = profile.timeUnit === "week" ? "ชั่วโมง/สัปดาห์" : "ชั่วโมง/วัน";
  const activeAiTools = resolveTargetAiToolsText(profile, targetAi);
  const aiToolsLine = activeAiTools ? `- AI / เครื่องมือปลายทางที่ใช้งานรอบนี้: ${activeAiTools}` : "";
  const personalNoteLine = profile.personalNote ? `- หมายเหตุเพิ่มเติมของผม: ${profile.personalNote}` : "";
  const techGlossaryLines = allStack.map((tag) => {
    const entry = getGlossaryEntry(tag);
    return `  - ${tag}: ${entry.what}`;
  });
  const aiToolSection = buildAiToolSectionLines(activeAiTools, "th");
  const environmentIntro = activeAiTools
    ? ` โดยช่วยปรับวิธีสอน ลำดับการทำงาน และคำสั่งตรวจสอบให้เหมาะกับการใช้งานบน ${activeAiTools} โดยเฉพาะ`
    : "";

  return [
    `คุณคือวิศวกรซอฟต์แวร์อาวุโสและโค้ชสอนเขียนโค้ดส่วนตัวของผม โปรดช่วยวิเคราะห์ ออกแบบโครงสร้าง และแนะนำแนวทางค้นคว้าสำหรับโปรเจกต์ด้านล่างนี้${environmentIntro} เพื่อให้ผมนำไปต่อยอดและลงมือสร้างได้จริง`,
    ``,
    `## 1. บริบทและข้อมูลส่วนตัวของผม`,
    `- สายงาน / เป้าหมายหลัก: ${trackLabel}`,
    `- ระดับประสบการณ์ปัจจุบัน: ${levelLabel}`,
    `- เวลาที่สะดวกฝึกจริง: ${profile.timeAmount} ${unitLabel}`,
    `- ภาษาโปรแกรมที่ใช้ / อยากฝึก: ${profile.languagesText || langText}`,
    `- ทักษะโปรแกรมและเครื่องมือ: ${profile.skillsText || skillText}`,
    aiToolsLine,
    personalNoteLine,
    ``,
    `## 2. รายละเอียดโปรเจกต์จาก NextCode`,
    `- ชื่อโปรเจกต์: ${idea.title}`,
    `- หมวดหมู่: ${CATEGORY_LABELS[idea.category] || idea.category}`,
    `- ภาพรวมโปรเจกต์: ${idea.description}`,
    `- ปัญหาที่แก้ / ประโยชน์ที่ได้จริง: ${idea.problem}`,
    `- เป้าหมายของโปรเจกต์: ${idea.goal}`,
    `- ภาษาโปรแกรมที่ใช้: ${langText}`,
    `- ทักษะและหัวข้อที่เกี่ยวข้อง: ${skillText}`,
    `- ประมาณการเวลาและเหตุผล: ${timeSummary.headline} (${timeSummary.reason})`,
    `- เกณฑ์ที่ถือว่าทำสำเร็จและใช้งานได้จริง: ${idea.doneCriteria}`,
    `- แนวทางต่อยอดหลังทำรุ่นแรกเสร็จ: ${idea.nextExtension}`,
    ``,
    `## 3. ความหมายของภาษาและเทคโนโลยีที่ต้องศึกษาในโปรเจกต์นี้`,
    ...techGlossaryLines,
    ``,
    `## 4. คำสั่งและแนวทางที่ต้องการให้โค้ชช่วย`,
    `1. **แผนที่การค้นคว้า (Research Roadmap):** เรียงลำดับหัวข้อที่ผมควรไปศึกษาจากพื้นฐานไปจนถึงส่วนเชื่อมต่อกัน พร้อมแนะนำคำค้นหา (Search Keywords) และเอกสารทางการ (Official Docs) ที่น่าเชื่อถือ`,
    `2. **สถาปัตยกรรมและโครงสร้างระบบ:** ช่วยร่างโครงสร้างโฟลเดอร์ (Folder Structure), การไหลของข้อมูล (Data Flow), และโครงสร้างข้อมูล/ตาราง/API หรือ State ที่เหมาะสมกับระดับ "${levelLabel}"`,
    `3. **แผนแบ่งงานตามเวลาจริง:** แตกงานเป็นช่วงย่อย (Milestones) พร้อมเกณฑ์เช็กว่าแต่ละช่วงเสร็จเมื่อใด ให้พอดีกับเวลา ${profile.timeAmount} ${unitLabel} ของผม`,
    `4. **จุดที่มักพลาด (Pitfalls & Edge Cases):** เตือนบั๊ก ความปลอดภัย หรือข้อควรระวังเชิงเทคนิคที่พบบ่อยในโปรเจกต์ลักษณะนี้`,
    `5. **ไอเดียต่อยอดระดับถัดไป:** เสนอแนวทางพัฒนาต่ออีก 2–3 ระดับเพื่อยกระดับงานนี้ให้โดดเด่นใน Portfolio`,
    `6. **วิธีเริ่มสอน:** อย่าส่งโค้ดทั้งโปรเจกต์มาให้คัดลอก ให้ตั้งคำถามเช็กความเข้าใจสั้น ๆ 2 ข้อ แล้วบอกเฉพาะ **ขั้นตอนแรกสุด** ที่ผมต้องลงมือทำก่อน พร้อมวิธีตรวจสอบผลด้วยตัวเอง`,
    ...aiToolSection
  ]
    .filter((line, index, arr) => !(line === "" && (index === 0 || arr[index - 1] === "")))
    .join("\n");
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // fallback below
    }
  }
  const helper = document.createElement("textarea");
  helper.value = text;
  helper.setAttribute("readonly", "");
  helper.style.position = "fixed";
  helper.style.opacity = "0";
  document.body.appendChild(helper);
  helper.select();
  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }
  document.body.removeChild(helper);
  return copied;
}

function createCopyAiButton(label, targetValue, extraClass = "") {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = extraClass ? `copy-ai-option ${extraClass}` : "copy-ai-option";
  btn.textContent = label;
  btn.dataset.aiTarget = targetValue;
  btn.addEventListener("click", () => showCopyLangStep(targetValue, label));
  return btn;
}

function renderCopyAiOptions() {
  if (!dom.copyAiOptions) {
    return;
  }
  dom.copyAiOptions.textContent = "";
  const profileTools = splitCommaList(appState.profile.aiToolsText);
  const profileLower = new Set(profileTools.map((entry) => entry.toLowerCase()));

  if (profileTools.length > 1) {
    dom.copyAiOptions.appendChild(
      createCopyAiButton(`ใช้ร่วมกันทุกตัว (${profileTools.length} ตัว)`, "__all__", "is-all-ai")
    );
  }

  profileTools.forEach((toolName) => {
    dom.copyAiOptions.appendChild(createCopyAiButton(`★ ${toolName}`, toolName, "is-profile-ai"));
  });

  DEFAULT_AI_TOOL_PRESETS.forEach((presetName) => {
    if (!profileLower.has(presetName.toLowerCase())) {
      dom.copyAiOptions.appendChild(createCopyAiButton(presetName, presetName));
    }
  });

  dom.copyAiOptions.appendChild(createCopyAiButton("ทั่วไป (ไม่ระบุ AI)", "__general__"));
}

function showCopyAiStep() {
  renderCopyAiOptions();
  if (dom.copyCustomAiInput) {
    dom.copyCustomAiInput.value = "";
  }
  if (dom.copyAiStep) {
    dom.copyAiStep.hidden = false;
  }
  if (dom.copyLangStep) {
    dom.copyLangStep.hidden = true;
  }
}

function showCopyLangStep(targetValue, displayLabel) {
  selectedCopyAiTarget = targetValue;
  const resolvedText = resolveTargetAiToolsText(appState.profile, targetValue);
  if (dom.copySelectedAiLabel) {
    dom.copySelectedAiLabel.textContent = resolvedText
      ? `เป้าหมาย Prompt: ${resolvedText}`
      : `เป้าหมาย Prompt: ${displayLabel || "ทั่วไป (ไม่ระบุ AI)"}`;
  }
  if (dom.copyAiStep) {
    dom.copyAiStep.hidden = true;
  }
  if (dom.copyLangStep) {
    dom.copyLangStep.hidden = false;
  }
}

async function executeCopyPrompt(lang) {
  const currentIdea = findIdeaById(appState.currentRecommendationId);
  if (!currentIdea) {
    return;
  }
  const briefText = buildIdeaCopyText(currentIdea, appState.profile, lang, selectedCopyAiTarget);
  const success = await copyTextToClipboard(briefText);
  if (dom.copyLangDialog && dom.copyLangDialog.open) {
    dom.copyLangDialog.close();
  }
  if (success) {
    const resolvedTarget = resolveTargetAiToolsText(appState.profile, selectedCopyAiTarget);
    const targetSuffix = resolvedTarget ? ` (สำหรับ ${resolvedTarget})` : "";
    const originalLabel = "คัดลอกเป็น Prompt (นำไปวางค้นคว้าหรือถาม AI ต่อได้เลย)";
    dom.copyIdeaBtn.textContent = lang === "en" ? "คัดลอก English Prompt แล้ว!" : "คัดลอก Prompt ภาษาไทยแล้ว!";
    showFeedback(
      lang === "en"
        ? `คัดลอก Prompt ภาษาอังกฤษ${targetSuffix} ลงคลิปบอร์ดแล้ว — นำไปวางใช้งานได้เลย`
        : `คัดลอก Prompt ภาษาไทย${targetSuffix} ลงคลิปบอร์ดแล้ว — นำไปวางใช้งานได้เลย`
    );
    window.setTimeout(() => {
      dom.copyIdeaBtn.textContent = originalLabel;
    }, 2200);
  } else {
    showFeedback("ไม่สามารถคัดลอกอัตโนมัติได้ กรุณาคัดลอกข้อความจากหน้าจอแทน");
  }
}

dom.copyIdeaBtn.addEventListener("click", () => {
  const currentIdea = findIdeaById(appState.currentRecommendationId);
  if (!currentIdea) {
    return;
  }
  if (dom.copyLangDialog && typeof dom.copyLangDialog.showModal === "function") {
    showCopyAiStep();
    dom.copyLangDialog.showModal();
    return;
  }
  executeCopyPrompt("th");
});

if (dom.copyCustomAiNextBtn) {
  dom.copyCustomAiNextBtn.addEventListener("click", () => {
    const customName = dom.copyCustomAiInput ? dom.copyCustomAiInput.value.trim() : "";
    if (!customName) {
      if (dom.copyCustomAiInput) {
        dom.copyCustomAiInput.focus();
      }
      return;
    }
    showCopyLangStep(customName, customName);
  });
}

if (dom.cancelCopyStep1Btn) {
  dom.cancelCopyStep1Btn.addEventListener("click", () => {
    if (dom.copyLangDialog) {
      dom.copyLangDialog.close();
    }
  });
}

if (dom.backCopyAiBtn) {
  dom.backCopyAiBtn.addEventListener("click", () => showCopyAiStep());
}

dom.copyThBtn.addEventListener("click", () => executeCopyPrompt("th"));
dom.copyEnBtn.addEventListener("click", () => executeCopyPrompt("en"));
dom.cancelCopyBtn.addEventListener("click", () => {
  if (dom.copyLangDialog) {
    dom.copyLangDialog.close();
  }
});

dom.startBtn.addEventListener("click", async () => {
  const currentId = appState.currentRecommendationId;
  if (!currentId) {
    return;
  }
  if (!appState.startedIds.includes(currentId)) {
    appState.startedIds.push(currentId);
  }
  appState.savedIds = appState.savedIds.filter((id) => id !== currentId);
  saveState(appState);
  renderHistory(appState);

  const startedIdea = findIdeaById(currentId);
  dom.startedDialogProjectTitle.textContent = startedIdea ? startedIdea.title : "";
  const msgIndex = appState.startedIds.length % START_ENCOURAGEMENTS.length;
  dom.startEncouragementText.textContent = START_ENCOURAGEMENTS[msgIndex];
  await playStartProjectChime();
  if (dom.startProjectDialog && typeof dom.startProjectDialog.showModal === "function") {
    dom.startProjectDialog.showModal();
  }
});

dom.goToHistoryBtn.addEventListener("click", () => {
  if (dom.startProjectDialog) {
    dom.startProjectDialog.close();
  }
  switchTab("history");
});

dom.closeStartDialogBtn.addEventListener("click", () => {
  if (dom.startProjectDialog) {
    dom.startProjectDialog.close();
  }
  showFeedback("บันทึกเข้า 'เริ่มทำ / กำลังทำอยู่' ในแท็บโปรเจกต์ของฉันแล้ว");
});

function executeRandomShuffle(saveCurrentFirst = false) {
  if (isShufflingIdea) {
    return;
  }
  const currentId = appState.currentRecommendationId;
  if (saveCurrentFirst && currentId && !appState.savedIds.includes(currentId)) {
    appState.savedIds.push(currentId);
    renderHistory(appState);
  }
  const randomIdea = selectRandomUniqueIdea(appState, currentId);
  appState.currentRecommendationId = randomIdea ? randomIdea.id : null;
  saveState(appState);
  hideFeedback();
  playRandomIdeaAnimation(randomIdea, "random").then(() => {
    if (saveCurrentFirst) {
      showFeedback("บันทึกโปรเจกต์เดิมไว้ใน 'สนใจ / ทำภายหลัง' และสุ่มโปรเจกต์ใหม่ให้แล้ว");
    }
  });
}

dom.randomBtn.addEventListener("click", () => {
  if (isShufflingIdea) {
    return;
  }
  const currentIdea = findIdeaById(appState.currentRecommendationId);
  dom.randomDialogCurrentTitle.textContent = currentIdea ? currentIdea.title : "";
  if (dom.confirmRandomDialog && typeof dom.confirmRandomDialog.showModal === "function") {
    dom.confirmRandomDialog.showModal();
    return;
  }
  executeRandomShuffle(false);
});

dom.cancelRandomBtn.addEventListener("click", () => {
  if (dom.confirmRandomDialog) {
    dom.confirmRandomDialog.close();
  }
});

dom.saveAndRandomBtn.addEventListener("click", () => {
  if (dom.confirmRandomDialog) {
    dom.confirmRandomDialog.close();
  }
  executeRandomShuffle(true);
});

dom.confirmRandomBtn.addEventListener("click", () => {
  if (dom.confirmRandomDialog) {
    dom.confirmRandomDialog.close();
  }
  executeRandomShuffle(false);
});

dom.saveBtn.addEventListener("click", () => {
  if (isShufflingIdea) {
    return;
  }
  const currentId = appState.currentRecommendationId;
  if (!currentId) {
    return;
  }
  if (!appState.savedIds.includes(currentId)) {
    appState.savedIds.push(currentId);
  }
  const nextIdea = selectRandomUniqueIdea(appState, currentId);
  appState.currentRecommendationId = nextIdea ? nextIdea.id : null;
  saveState(appState);
  renderHistory(appState);
  playRandomIdeaAnimation(nextIdea, "random").then(() => {
    showFeedback("บันทึกไว้ใน 'สนใจ / ทำภายหลัง' แล้ว และสุ่มโปรเจกต์ใหม่ที่ตรงโปรไฟล์ให้แทน");
  });
});

dom.clearHistoryBtn.addEventListener("click", () => {
  dom.confirmDialog.showModal();
});

dom.cancelClearBtn.addEventListener("click", () => {
  dom.confirmDialog.close();
});

dom.confirmClearBtn.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem("nextcode-state-v4");
  localStorage.removeItem("nextcode-state-v3");
  localStorage.removeItem("nextcode-state-v2");
  localStorage.removeItem("nextcode-state-v1");
  const freshState = createInitialState();
  Object.assign(appState, freshState);
  renderProfileSection(appState, true);
  renderHistory(appState);
  dom.confirmDialog.close();
  switchTab("discover");
});

let deferredInstallPrompt = null;

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
});

if (dom.installAppBtn) {
  dom.installAppBtn.addEventListener("click", async () => {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      const choice = await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      if (choice && choice.outcome === "accepted") {
        showFeedback("กำลังติดตั้ง NextCode ลงหน้าจอหลักของคุณ!");
      }
      return;
    }
    showFeedback("บน Android (Chrome): กดจุด 3 จุดมุมขวาบน > ติดตั้งแอป | บน iPhone: กดแชร์ > เพิ่มไปยังหน้าจอโฮม");
  });
}

if ("serviceWorker" in navigator) {
  const hadController = Boolean(navigator.serviceWorker.controller);
  let swRefreshing = false;

  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController || swRefreshing) {
      return;
    }
    swRefreshing = true;
    window.location.reload();
  });

  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js", { updateViaCache: "none" })
      .then((registration) =>
        registration.update().catch((err) => console.debug("SW update skipped:", err))
      )
      .catch((err) => console.debug("SW registration skipped:", err));
  });
}

initApp();
