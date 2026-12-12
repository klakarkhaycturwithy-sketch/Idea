window.NEXTCODE_IDEAS = [
  {
    "id": "fe-01",
    "title": "DevSprint — ตัวจับเวลาฝึกโค้ดและสรุปชั่วโมงตามตารางส่วนตัว",
    "category": "web",
    "tracks": [
      "frontend",
      "general"
    ],
    "difficulty": 1,
    "estimatedHours": 6,
    "timeReason": "ต้องวางโครงสร้างหน้าจับเวลาที่เดินตรงด้วย Date.now() จัดสไตล์ตัวเลขไม่ให้สั่น และเขียนระบบบันทึกประวัติลงเบราว์เซอร์",
    "problem": "ผู้เรียนมักฝึกโค้ดแบบไม่มีเวลาพักที่ชัดเจน ทำให้ล้าและประเมินเวลาที่ฝึกจริงในแต่ละวันได้ยาก",
    "description": "เว็บจับเวลาสลับรอบโฟกัสและรอบพัก พร้อมบันทึกหัวข้อที่ฝึกและสรุปชั่วโมงสะสม",
    "goal": "สร้างเว็บจับเวลาถอยหลังที่แม่นยำ มีเสียงแจ้งเตือนเมื่อครบเวลา และเก็บประวัติชั่วโมงฝึกไว้ดูย้อนหลังได้",
    "doneCriteria": "จับเวลาครบ 1 รอบได้ยินเสียงเตือน บันทึกประวัติทันที และรีเฟรชหน้าแล้วข้อมูลสะสมยังอยู่ครบ",
    "nextExtension": "เพิ่มกราฟแท่งสรุปชั่วโมงฝึกแยกตามหัวข้อและส่งออกเป็นไฟล์ CSV",
    "languages": [
      "JavaScript"
    ],
    "skills": [
      "HTML",
      "CSS",
      "localStorage",
      "Web Audio API",
      "Git"
    ]
  },
  {
    "id": "fe-02",
    "title": "ClipVault — คลังเก็บโค้ดสั้นส่วนตัวพร้อมค้นหาและคัดลอก",
    "category": "web",
    "tracks": [
      "frontend",
      "general"
    ],
    "difficulty": 1,
    "estimatedHours": 6,
    "timeReason": "ใช้เวลาสร้างระบบ CRUD ในหน้าเว็บ ฟิลเตอร์ค้นหาแบบเรียลไทม์ และเชื่อม Clipboard API สำหรับปุ่มคัดลอก",
    "problem": "จำคำสั่ง Git, CSS หรือฟังก์ชันที่ใช้บ่อยไม่ได้ ต้องเสียเวลาค้นหาซ้ำทุกครั้งที่เขียนโค้ด",
    "description": "เว็บจัดเก็บโค้ดสั้น ๆ แยกตามภาษา ค้นหาด้วยคำสำคัญ และคัดลอกใช้งานได้ในคลิกเดียว",
    "goal": "สร้างคลังเก็บโค้ดส่วนตัวที่เพิ่ม แก้ไข ลบ ค้นหา และคัดลอกลงคลิปบอร์ดได้ทันที",
    "doneCriteria": "เพิ่มโค้ดใหม่ ค้นหาเจอ กดคัดลอกแล้วนำไปวางได้จริง และข้อมูลอยู่ครบหลังเปิดเบราว์เซอร์ใหม่",
    "nextExtension": "เพิ่มระบบนำเข้า/ส่งออกคลังโค้ดทั้งหมดเป็นไฟล์ JSON",
    "languages": [
      "JavaScript"
    ],
    "skills": [
      "HTML",
      "CSS",
      "Clipboard API",
      "localStorage",
      "Git"
    ]
  },
  {
    "id": "fe-03",
    "title": "ColorContrastLab — เครื่องมือตรวจคู่สี WCAG และจำลองธีม UI",
    "category": "web",
    "tracks": [
      "frontend",
      "uiux"
    ],
    "difficulty": 2,
    "estimatedHours": 7,
    "timeReason": "ต้องเขียนสูตรคำนวณค่าความสว่างสัมพัทธ์ (Luminance) และอัตราส่วน Contrast ของคู่สี พร้อมพรีวิว UI แบบเรียลไทม์",
    "problem": "การเลือกสีพื้นหลังกับตัวอักษรด้วยสายตาอาจทำให้อ่านยากบนจอมือถือหรือแสงจ้า",
    "description": "เครื่องมือทดสอบอัตราส่วนความเปรียบต่างของสี พร้อมตัวอย่างการ์ดและปุ่มแบบเรียลไทม์",
    "goal": "สร้างเว็บคำนวณค่า Contrast Ratio ตามเกณฑ์ AA/AAA ได้ถูกต้อง พร้อมคัดลอกชุด CSS Variables ไปใช้",
    "doneCriteria": "คำนวณค่า Contrast ตรงตามสูตรมาตรฐานและคัดลอกชุดสีออกไปใช้ในโปรเจกต์อื่นได้จริง",
    "nextExtension": "เพิ่มระบบสุ่มชุดสีโหมดมืด/สว่างที่ผ่านเกณฑ์ความคมชัดอัตโนมัติ",
    "languages": [
      "JavaScript"
    ],
    "skills": [
      "HTML",
      "CSS",
      "CSS Variables",
      "Git"
    ]
  },
  {
    "id": "fe-04",
    "title": "MarkdownNote — สมุดโน้ต Markdown พร้อมระบบพรีวิวสดและป้องกัน XSS",
    "category": "web",
    "tracks": [
      "frontend"
    ],
    "difficulty": 2,
    "estimatedHours": 9,
    "timeReason": "ต้องออกแบบตัวแปลง Markdown เป็น HTML ที่ปลอดภัยจากแท็กอันตรายและซิงก์หน้าจอซ้าย-ขวาแบบเรียลไทม์",
    "problem": "เขียนเอกสาร README หรือโน้ตโค้ดด้วย Markdown แล้วต้องคอยเดาว่าผลลัพธ์จริงจะจัดหน้าอย่างไร",
    "description": "หน้าจอเขียนโน้ต 2 ฝั่งที่แปลง Markdown เป็น HTML พรีวิวทันทีอย่างปลอดภัยและดาวน์โหลดได้",
    "goal": "สร้างตัวแปลง Markdown พื้นฐานเองที่ป้องกัน XSS และบันทึกจัดการโน้ตหลายไฟล์ได้ในเครื่อง",
    "doneCriteria": "พิมพ์ฝั่งซ้ายแล้วเห็นผลฝั่งขวาทันที ป้องกันแท็ก script แปลกปลอมได้ และส่งออกเป็นไฟล์ .md ได้",
    "nextExtension": "เพิ่มปุ่มลัดแทรกรูปแบบ Markdown และตัวค้นหาคำในทุกโน้ต",
    "languages": [
      "JavaScript"
    ],
    "skills": [
      "HTML",
      "CSS",
      "RegExp",
      "localStorage"
    ]
  },
  {
    "id": "fe-05",
    "title": "ReactComponentGallery — คลังคอมโพเนนต์ UI ส่วนตัวพร้อมหน้าปรับ Props สด",
    "category": "web",
    "tracks": [
      "frontend",
      "fullstack",
      "uiux"
    ],
    "difficulty": 2,
    "estimatedHours": 10,
    "timeReason": "ต้องออกแบบโครงสร้าง Component ที่รับ Props ยืดหยุ่น (ปุ่ม, การ์ด, Modal, Alert) และสร้างแผงควบคุมทดลองค่า",
    "problem": "เวลาเริ่มเว็บใหม่ต้องคอยเขียนปุ่ม ฟอร์ม และหน้าต่างแจ้งเตือนซ้ำ ๆ ไม่มีชุดมาตรฐานของตัวเอง",
    "description": "Showcase คอมโพเนนต์ React ที่ทดลองเปลี่ยนสถานะ สี ขนาด และข้อความผ่านหน้าเว็บได้ทันที",
    "goal": "สร้างคลัง UI Component อย่างน้อย 6 ชิ้นที่นำกลับมาใช้ซ้ำได้จริงและรองรับการเข้าถึงด้วยคีย์บอร์ด",
    "doneCriteria": "ปรับ Props ของแต่ละ Component บนหน้าเว็บได้จริง และใช้งานปุ่ม/Modal ด้วยคีย์บอร์ดได้ครบ",
    "nextExtension": "เพิ่มฟังก์ชันแสดงโค้ด JSX ที่สร้างตาม Props ที่เลือกเพื่อให้คัดลอกไปใช้ต่อได้",
    "languages": [
      "TypeScript"
    ],
    "skills": [
      "React",
      "HTML",
      "CSS",
      "Git"
    ]
  },
  {
    "id": "fe-06",
    "title": "DataGridVirtualizer — ตารางแสดงข้อมูลหมื่นแถวที่เลื่อนลื่นไม่กระตุก",
    "category": "web",
    "tracks": [
      "frontend"
    ],
    "difficulty": 3,
    "estimatedHours": 12,
    "timeReason": "ต้องคำนวณช่วงแถวที่มองเห็นในหน้าจอ (Windowing/Virtual Scroll) แทนการสร้าง DOM หมื่นแถวพร้อมกัน",
    "problem": "การแสดงตารางข้อมูลจำนวนมากพร้อมกันใน DOM ทำให้เบราว์เซอร์ค้างและเลื่อนหน้าจอกระตุก",
    "description": "ตารางข้อมูลที่เรนเดอร์เฉพาะแถวที่อยู่ในสายตา พร้อมระบบเรียงลำดับและค้นหาอย่างรวดเร็ว",
    "goal": "สร้าง Virtual List/Grid ที่เลื่อนข้อมูล 10,000+ แถวได้ลื่นไหล 60fps โดยใช้หน่วยความจำต่ำ",
    "doneCriteria": "โหลดข้อมูล 10,000 แถวแล้วเลื่อนขึ้นลงลื่นไม่ค้าง พร้อมเรียงลำดับและค้นหาได้ทันที",
    "nextExtension": "เพิ่มฟีเจอร์ปักหมุดคอลัมน์ซ้ายสุด (Sticky Column) และปรับความกว้างคอลัมน์",
    "languages": [
      "JavaScript",
      "TypeScript"
    ],
    "skills": [
      "React",
      "CSS",
      "Performance Optimization"
    ]
  },
  {
    "id": "fe-07",
    "title": "FormBuilderEngine — ตัวสร้างแบบฟอร์มอัตโนมัติจาก JSON Schema",
    "category": "web",
    "tracks": [
      "frontend",
      "fullstack"
    ],
    "difficulty": 3,
    "estimatedHours": 12,
    "timeReason": "ต้องออกแบบ Schema มาตรฐานสำหรับฟิลด์หลายชนิด เงื่อนไขซ่อน/แสดงฟิลด์ และระบบตรวจความถูกต้อง (Validation)",
    "problem": "การเขียนหน้าฟอร์มยาว ๆ ทีละหน้าเมื่อมีหลายระบบทำให้โค้ดซ้ำซ้อนและแก้ Validation ยาก",
    "description": "เอนจินอ่านไฟล์ JSON Schema แล้วสร้างฟอร์มพร้อมกฎตรวจสอบข้อมูลและเงื่อนไขข้ามฟิลด์อัตโนมัติ",
    "goal": "สร้าง Dynamic Form Engine ที่รองรับฟิลด์พื้นฐาน เงื่อนไขซ่อน/แสดงตามคำตอบ และ Error Message ชัดเจน",
    "doneCriteria": "เปลี่ยน JSON แล้วฟอร์มเปลี่ยนตามทันที และดัก Error ก่อนกดส่งข้อมูลได้ครบทุกเงื่อนไข",
    "nextExtension": "สร้างหน้า UI ลากวางเพื่อช่วยสร้าง JSON Schema โดยไม่ต้องเขียนเอง",
    "languages": [
      "TypeScript"
    ],
    "skills": [
      "React",
      "Vue",
      "HTML",
      "CSS",
      "JSON"
    ]
  },
  {
    "id": "fe-08",
    "title": "OfflinePWAWorkspace — ระบบจัดการโน้ตและซิงก์คิวงานเมื่อเน็ตกลับมา",
    "category": "web",
    "tracks": [
      "frontend",
      "fullstack",
      "mobile"
    ],
    "difficulty": 4,
    "estimatedHours": 16,
    "timeReason": "ต้องจัดการฐานข้อมูล IndexedDB ในเบราว์เซอร์ คิวการซิงก์เมื่อออฟไลน์ และการผสานสถานะเมื่อออนไลน์อีกครั้ง",
    "problem": "เว็บทั่วไปพังหรือข้อมูลหายทันทีเมื่อผู้ใช้พิมพ์งานระหว่างที่อินเทอร์เน็ตหลุด",
    "description": "เว็บแอปที่ทำงานเต็มรูปแบบแม้ออฟไลน์ เก็บรายการแก้ไขลงคิว IndexedDB แล้วซิงก์เมื่อเชื่อมต่อใหม่",
    "goal": "ออกแบบสถาปัตยกรรม Offline-First ด้วย Service Worker + IndexedDB + Background Sync Queue",
    "doneCriteria": "ปิดเน็ตแล้วสร้าง/แก้ไขข้อมูลได้ ปิดเปิดแท็บใหม่ข้อมูลไม่หาย และเมื่อเปิดเน็ตคิวงานถูกซิงก์ครบ",
    "nextExtension": "เพิ่มตัวตรวจจับ Conflict เมื่อแก้ไขรายการเดียวกันจาก 2 หน้าจอ",
    "languages": [
      "TypeScript",
      "JavaScript"
    ],
    "skills": [
      "IndexedDB",
      "Service Worker",
      "HTML",
      "CSS"
    ]
  },
  {
    "id": "fs-01",
    "title": "BookShelfTracker — เว็บบันทึกหนังสือและบทความที่อ่านเชื่อมต่อฐานข้อมูลจริง",
    "category": "web",
    "tracks": [
      "fullstack",
      "backend",
      "general"
    ],
    "difficulty": 1,
    "estimatedHours": 8,
    "timeReason": "ต้องเชื่อมตั้งแต่หน้าเว็บ React ไปยัง API หลังบ้าน และออกแบบตาราง MySQL พื้นฐานสำหรับเก็บสถานะการอ่าน",
    "problem": "จดรายชื่อหนังสือหรือบทความที่จะอ่านไว้ในแชตแล้วลืม ไม่รู้ว่าอ่านจบไปกี่เรื่องแล้ว",
    "description": "เว็บ Full-Stack สำหรับเพิ่มรายชื่อหนังสือ อัปเดตสถานะ (อยากอ่าน / กำลังอ่าน / จบแล้ว) ลงฐานข้อมูลจริง",
    "goal": "สร้างระบบ CRUD ครบวงจรตั้งแต่หน้าบ้าน React -> API -> ฐานข้อมูล MySQL พร้อมประวัติใน Git",
    "doneCriteria": "เพิ่ม แก้ไข ลบ และเปลี่ยนสถานะหนังสือจากหน้าเว็บแล้วข้อมูลถูกบันทึกจริงใน MySQL",
    "nextExtension": "เพิ่มช่องค้นหา กรองตามหมวด และสรุปจำนวนเล่มที่อ่านจบในแต่ละเดือน",
    "languages": [
      "SQL"
    ],
    "skills": [
      "HTML",
      "CSS",
      "React",
      "Node.js",
      "MySQL",
      "Git"
    ]
  },
  {
    "id": "fs-02",
    "title": "HabitSync — แอปติดตามนิสัยประจำวันพร้อม REST API และ Database",
    "category": "web",
    "tracks": [
      "fullstack",
      "frontend"
    ],
    "difficulty": 1,
    "estimatedHours": 8,
    "timeReason": "ต้องสร้างหน้าตารางเช็กชื่อรายวัน เชื่อม API บันทึกวันที่ทำสำเร็จ และคำนวณสถิติทำต่อเนื่อง (Streak)",
    "problem": "การทำนิสัยดี ๆ อย่างฝึกโค้ดหรือออกกำลังกายมักขาดช่วงเพราะไม่เห็นความต่อเนื่องแบบรายสัปดาห์",
    "description": "เว็บเช็กชื่อนิสัยประจำวันที่เก็บข้อมูลลงฐานข้อมูลจริงและคำนวณ Streak ต่อเนื่องอัตโนมัติ",
    "goal": "สร้างหน้าเว็บ React ที่เช็กสถานะรายวันได้ไว เชื่อม API บันทึกผลลงฐานข้อมูล และแสดง Streak ปัจจุบัน",
    "doneCriteria": "ติ๊กเช็กนิสัยแล้วรีเฟรชข้อมูลยังอยู่ คำนวณจำนวนวันต่อเนื่องถูกต้องแม้ข้ามวัน",
    "nextExtension": "เพิ่มมุมมองปฏิทินความถี่รายเดือน (Heatmap) และปุ่มกรองเฉพาะนิสัยที่ยังไม่ทำวันนี้",
    "languages": [
      "JavaScript",
      "SQL"
    ],
    "skills": [
      "HTML",
      "CSS",
      "React",
      "Node.js",
      "SQLite / MySQL",
      "Git"
    ]
  },
  {
    "id": "fs-03",
    "title": "PocketLedgerFS — ระบบบันทึกรายรับรายจ่ายพร้อมฐานข้อมูลและสรุปยอด SQL",
    "category": "web",
    "tracks": [
      "fullstack",
      "backend"
    ],
    "difficulty": 2,
    "estimatedHours": 10,
    "timeReason": "ต้องออกแบบตารางหมวดหมู่และรายการเงินใน MySQL เขียน API สรุปยอดด้วย SQL และทำหน้าเว็บกรองตามเดือน",
    "problem": "การเก็บรายการเงินในเบราว์เซอร์อย่างเดียวเสี่ยงหายและสรุปยอดข้ามเดือนด้วย SQL ไม่ได้",
    "description": "เว็บแอปจดรายรับ–รายจ่ายที่มีฐานข้อมูล MySQL หลังบ้าน แยกหมวดหมู่และสรุปยอดรายเดือน",
    "goal": "สร้างระบบการเงินส่วนตัว Full-Stack ที่หน้าบ้านแสดงผลชัดเจนและหลังบ้านสรุปยอดด้วย SQL Query",
    "doneCriteria": "บันทึกรายการรับ/จ่าย กรองตามช่วงวันที่และหมวดหมู่ได้ โดยยอดรวมตรงกับฐานข้อมูล 100%",
    "nextExtension": "เพิ่มระบบอัปโหลด/ส่งออกรายการเป็น CSV และตั้งงบประมาณเตือนรายหมวด",
    "languages": [
      "TypeScript",
      "SQL"
    ],
    "skills": [
      "HTML",
      "CSS",
      "React",
      "Node.js",
      "MySQL",
      "Git"
    ]
  },
  {
    "id": "fs-04",
    "title": "StockMiniERP — ระบบจัดการสต็อกสินค้าและแจ้งเตือนของใกล้หมด",
    "category": "web",
    "tracks": [
      "fullstack",
      "backend"
    ],
    "difficulty": 2,
    "estimatedHours": 11,
    "timeReason": "ต้องสร้างระบบรับเข้า-เบิกออกสินค้า ตรวจสต็อกไม่ให้ติดลบด้วย Transaction และแจ้งเตือนรายการต่ำกว่าเกณฑ์",
    "problem": "ร้านค้าขนาดเล็กมักนับสต็อกผิดพลาดหรือรู้ตัวช้าเมื่อสินค้าขายดีหมดคลัง",
    "description": "ระบบจัดการคลังสินค้าขนาดย่อมที่มีหน้า Dashboard, ประวัติรับเข้า-เบิกออก และจุดสั่งซื้อขั้นต่ำ",
    "goal": "สร้างเว็บ Full-Stack ที่ป้องกันการตัดสต็อกจนติดลบ และบันทึกประวัติทุกการเคลื่อนไหวของสินค้า",
    "doneCriteria": "เพิ่มสินค้า รับเข้า เบิกออกได้ถูกต้อง ห้ามเบิกเกินจำนวนที่มีจริง และแสดงรายการใกล้หมดทันที",
    "nextExtension": "สร้างระบบสแกนบาร์โค้ด/QR ด้วยกล้องมือถือเพื่อค้นหาและตัดสต็อกเร็วขึ้น",
    "languages": [
      "SQL"
    ],
    "skills": [
      "HTML",
      "CSS",
      "React",
      "Node.js",
      "MySQL",
      "REST API",
      "Git"
    ]
  },
  {
    "id": "fs-05",
    "title": "KanbanTeamBoard — กระดานจัดการงานแบบลากวางพร้อมฐานข้อมูลและ REST API",
    "category": "web",
    "tracks": [
      "fullstack",
      "frontend"
    ],
    "difficulty": 3,
    "estimatedHours": 13,
    "timeReason": "ต้องผสาน UI ลากวาง (Drag & Drop) เข้ากับ API บันทึกลำดับและสถานะการ์ดลงฐานข้อมูลอย่างไม่กระตุก",
    "problem": "รายการสิ่งที่ต้องทำยาวเป็นพืด ทำให้มองไม่เห็นสถานะงานและซิงก์สถานะหลังบ้านไม่ได้",
    "description": "กระดานแบ่งสถานะ Todo / Doing / Done ที่ลากย้ายการ์ดและบันทึกลำดับลงฐานข้อมูลจริง",
    "goal": "สร้างบอร์ดที่ย้ายการ์ดข้ามคอลัมน์ได้ลื่นไหล (Optimistic UI) และบันทึกลง MySQL ถูกต้อง",
    "doneCriteria": "ลากย้ายการ์ดแล้วสถานะและลำดับอัปเดตในฐานข้อมูลจริง รีเฟรชหน้าแล้วยังเรียงตรงเดิม",
    "nextExtension": "เพิ่มตัวกรองตามแท็ก ป้ายความสำคัญ และประวัติการย้ายสถานะของการ์ด",
    "languages": [
      "TypeScript",
      "SQL"
    ],
    "skills": [
      "HTML",
      "CSS",
      "React",
      "Node.js",
      "MySQL",
      "Git"
    ]
  },
  {
    "id": "fs-06",
    "title": "BookingSlotSystem — ระบบจองคิวและป้องกันการจองเวลาชนกัน",
    "category": "web",
    "tracks": [
      "fullstack",
      "backend"
    ],
    "difficulty": 3,
    "estimatedHours": 13,
    "timeReason": "ต้องจัดการการตรวจสอบช่วงเวลาซ้อนทับระดับ Database Transaction เพื่อกัน 2 คนจองเวลาเดียวกันพร้อมกัน",
    "problem": "ระบบจองคิวทั่วไปมักเกิดปัญหาจองซ้ำซ้อน (Double Booking) เมื่อมีคนกดจองเวลาเดียวกัน",
    "description": "เว็บเลือกวันเวลาจองคิวที่ตรวจช่องว่างแบบเรียลไทม์และล็อกการจองซ้ำซ้อนฝั่งฐานข้อมูล",
    "goal": "สร้างระบบจองคิวที่มีปฏิทินเลือกเวลาชัดเจน และป้องกัน Double Booking ด้วย Transaction/Locking",
    "doneCriteria": "จำลองการกดจองช่วงเวลาเดียวกันพร้อมกัน 2 คำขอแล้วสำเร็จเพียง 1 คำขอ อีกคำขอได้รับแจ้งเตือนชัดเจน",
    "nextExtension": "เพิ่มการยกเลิก/เลื่อนเวลาจองและหน้าจัดการตารางเวลาของผู้ให้บริการ",
    "languages": [
      "TypeScript",
      "SQL"
    ],
    "skills": [
      "React",
      "Node.js",
      "MySQL",
      "Database Transactions",
      "Git"
    ]
  },
  {
    "id": "fs-07",
    "title": "AuthSessionLab — ระบบสมาชิก JWT, Refresh Token Rotation และสิทธิ์ผู้ใช้",
    "category": "web",
    "tracks": [
      "fullstack",
      "backend"
    ],
    "difficulty": 3,
    "estimatedHours": 14,
    "timeReason": "ต้องจัดการวงจร Access/Refresh Token อย่างปลอดภัย การแฮชรหัสผ่าน และหน้าเว็บทดสอบต่ออายุ Token อัตโนมัติ",
    "problem": "ระบบล็อกอินที่ทำแบบง่ายมักมีช่องโหว่เรื่อง Token หมดอายุแล้วเด้งออก หรือนำ Token เก่ามาใช้ซ้ำได้",
    "description": "ระบบยืนยันตัวตนครบวงจรที่มี Token Rotation, ตรวจจับการใช้ Token ซ้ำ และแยกสิทธิ์ User/Admin",
    "goal": "สร้างระบบ Auth ที่ปลอดภัยระดับใช้งานจริง พร้อมหน้าเว็บที่ต่ออายุ Session เบื้องหลังอัตโนมัติ",
    "doneCriteria": "ล็อกอิน รีเฟรช Token อัตโนมัติได้ และหากนำ Refresh Token เก่ามาใช้ซ้ำระบบจะเพิกถอน Session ทันที",
    "nextExtension": "เพิ่ม Rate Limiting กันเดารหัสผ่านและบันทึก Log การเข้าสู่ระบบแต่ละอุปกรณ์",
    "languages": [
      "TypeScript",
      "Python",
      "SQL"
    ],
    "skills": [
      "React",
      "Node.js",
      "MySQL",
      "JWT",
      "Git"
    ]
  },
  {
    "id": "fs-08",
    "title": "RealtimeCollabBoard — กระดานโน้ตร่วมกันแบบเรียลไทม์ด้วย WebSocket",
    "category": "web",
    "tracks": [
      "fullstack",
      "backend"
    ],
    "difficulty": 4,
    "estimatedHours": 18,
    "timeReason": "ต้องออกแบบสถาปัตยกรรม WebSocket, จัดการการแก้ไขชนกันของหลายคน และกู้คืนสถานะเมื่อเน็ตหลุด",
    "problem": "เมื่อหลายคนแก้ไขเอกสารหรือบอร์ดเดียวกันพร้อมกัน ข้อมูลมักเขียนทับกันและสูญหาย",
    "description": "เว็บแอปที่มีห้องทำงานร่วมกัน เห็นตำแหน่งเคอร์เซอร์และการแก้ไขของแต่ละคนแบบเรียลไทม์",
    "goal": "สร้างระบบซิงก์สถานะเรียลไทม์ผ่าน WebSocket ที่จัดการ Conflict และ Reconnection ได้สมบูรณ์",
    "doneCriteria": "เปิด 2 แท็บแก้ไขพร้อมกันแล้วข้อมูลตรงกัน และเมื่อตัดเน็ตชั่วคราวแล้วต่อใหม่ข้อมูลซิงก์กลับมาครบ",
    "nextExtension": "เพิ่มระบบ Presence รายชื่อผู้ใช้ออนไลน์และ Snapshot ย้อนดูเวอร์ชันก่อนหน้า",
    "languages": [
      "TypeScript",
      "Go / Rust"
    ],
    "skills": [
      "React",
      "Node.js",
      "WebSockets",
      "Redis/MySQL",
      "Git"
    ]
  },
  {
    "id": "fs-09",
    "title": "MultiTenantSaaSStarter — ระบบองค์กรหลายทีม (Multi-Tenant + RBAC)",
    "category": "web",
    "tracks": [
      "fullstack",
      "backend"
    ],
    "difficulty": 4,
    "estimatedHours": 20,
    "timeReason": "ต้องออกแบบการแยกข้อมูลระหว่างองค์กร (Tenant Isolation) และสิทธิ์บทบาท Owner/Admin/Member ทั้งหน้า-หลังบ้าน",
    "problem": "ระบบที่มีหลายทีมใช้งานร่วมกันมักเกิดบั๊กข้อมูลข้ามองค์กรรั่วไหลหากไม่ได้ออกแบบ Tenant Isolation",
    "description": "โครงสร้างแอปแบบ SaaS ที่สร้างทีม เชิญสมาชิก กำหนดบทบาทสิทธิ์ และสลับ Workspace ได้",
    "goal": "สร้างระบบ Multi-Tenant ที่แยกข้อมูลแต่ละทีมอย่างเด็ดขาดพร้อมตรวจสิทธิ์ RBAC ทุก Endpoint",
    "doneCriteria": "ผู้ใช้ทีม A ไม่มีทางเข้าถึงข้อมูลทีม B ได้แม้เปลี่ยน ID ใน URL และสิทธิ์ Member ไม่สามารถลบทีมได้",
    "nextExtension": "เพิ่ม Audit Log บันทึกทุกการเปลี่ยนแปลงสำคัญภายในแต่ละองค์กร",
    "languages": [
      "TypeScript",
      "SQL"
    ],
    "skills": [
      "React",
      "Node.js",
      "PostgreSQL / MySQL",
      "RBAC",
      "Git"
    ]
  },
  {
    "id": "be-01",
    "title": "URLShortenerAPI — บริการย่อลิงก์พร้อมนับสถิติการคลิกและป้องกันลิงก์เสีย",
    "category": "web",
    "tracks": [
      "backend",
      "fullstack"
    ],
    "difficulty": 1,
    "estimatedHours": 6,
    "timeReason": "ต้องสร้าง Endpoint รับลิงก์ยาว ตรวจ URL ให้ถูกต้อง สุ่มรหัสสั้นไม่ซ้ำในฐานข้อมูล และ Redirect 302",
    "problem": "ลิงก์ยาว ๆ แชร์ยากและไม่รู้ว่ามีคนกดเปิดลิงก์นั้นกี่ครั้ง",
    "description": "REST API สำหรับสร้างลิงก์สั้น ตั้งรหัสเองได้ Redirect ไปปลายทาง และเก็บยอดผู้เข้าชม",
    "goal": "สร้าง API ย่อลิงก์และ Redirect ได้รวดเร็ว พร้อมตรวจจับ URL ไม่ถูกต้องและนับจำนวนคลิกจริง",
    "doneCriteria": "ยิง POST สร้างลิงก์สั้นได้ เข้าลิงก์สั้นแล้ว Redirect ถูกต้อง และยอดคลิกในฐานข้อมูลเพิ่มขึ้นจริง",
    "nextExtension": "เพิ่มวันหมดอายุของลิงก์และการสร้าง QR Code ให้ลิงก์สั้นอัตโนมัติ",
    "languages": [
      "Python",
      "Go / Rust",
      "SQL"
    ],
    "skills": [
      "Node.js",
      "MySQL",
      "REST API",
      "Git"
    ]
  },
  {
    "id": "be-02",
    "title": "WebhookRelay — ตัวรับ ตรวจสอบลายเซ็น และส่งต่อ Webhook อย่างปลอดภัย",
    "category": "web",
    "tracks": [
      "backend",
      "cybersecurity"
    ],
    "difficulty": 2,
    "estimatedHours": 8,
    "timeReason": "ต้องเรียนรู้การตรวจลายเซ็น HMAC ป้องกันการปลอมแปลงคำขอ และระบบบันทึก Event ป้องกันรับซ้ำ",
    "problem": "เวลาเชื่อมต่อระบบชำระเงินหรือ GitHub Webhook หากไม่ตรวจลายเซ็นจะถูกยิงข้อมูลปลอมเข้ามาได้",
    "description": "Backend Service รับ Webhook ตรวจ HMAC Signature และบันทึก Log พร้อมลองส่งซ้ำเมื่อปลายทางล่ม",
    "goal": "สร้างตัวรับ Webhook ที่ยืนยันความถูกต้องของ Signature และป้องกันการประมวลผล Event ID ซ้ำ",
    "doneCriteria": "ปฏิเสธคำขอที่ Signature ผิด (401) และยอมรับพร้อมประมวลผลครั้งเดียวเมื่อส่ง Event ID เดิมซ้ำ",
    "nextExtension": "เพิ่มหน้าเว็บดูประวัติ Webhook Event และปุ่มกด Replay Event",
    "languages": [
      "Python",
      "Go / Rust"
    ],
    "skills": [
      "Node.js",
      "HMAC-SHA256",
      "REST API",
      "Git"
    ]
  },
  {
    "id": "be-03",
    "title": "RateLimiterMiddleware — ระบบจำกัดอัตราการยิง API (Token Bucket / Sliding Window)",
    "category": "web",
    "tracks": [
      "backend"
    ],
    "difficulty": 2,
    "estimatedHours": 8,
    "timeReason": "ต้องเขียนอัลกอริทึม Token Bucket หรือ Sliding Window และคืน Header มาตรฐาน 429 Too Many Requests",
    "problem": "API ที่ไม่มี Rate Limit จะถูกบอทยิงถล่มจนเซิร์ฟเวอร์ล่มหรือฐานข้อมูลรับภาระเกินขนาด",
    "description": "Middleware จำกัดจำนวนคำขอต่อนาทีตาม IP หรือ API Key พร้อม Header แจ้งโควตาที่เหลือ",
    "goal": "สร้าง Rate Limiter ใช้งานได้จริงที่คืน HTTP 429 และ Retry-After Header เมื่อยิงเกินกำหนด",
    "doneCriteria": "ทดสอบยิงเกินโควตาแล้วถูกบล็อกด้วย 429 ทันที และกลับมายิงได้เมื่อเวลาครบกำหนด",
    "nextExtension": "รองรับโควตาต่างกันตามระดับผู้ใช้ (Free vs Pro) และเก็บตัวนับใน Redis",
    "languages": [
      "Go / Rust",
      "Python"
    ],
    "skills": [
      "Node.js",
      "Redis",
      "HTTP Headers"
    ]
  },
  {
    "id": "be-04",
    "title": "MiniAPIStudio — สนามจำลอง REST API และทดสอบ Payload ในเครื่อง",
    "category": "web",
    "tracks": [
      "backend",
      "fullstack"
    ],
    "difficulty": 3,
    "estimatedHours": 11,
    "timeReason": "ต้องสร้างตัวจำลอง Routing, Parsing JSON, Status Code หลากหลาย และจัดการหน่วงเวลา Latency",
    "problem": "การพัฒนาฝั่งหน้าบ้านมักต้องรอหลังบ้านทำ API เสร็จก่อนจึงจะทดสอบเคส Error ต่าง ๆ ได้",
    "description": "เครื่องมือสร้าง Mock Endpoint (GET/POST/PUT/DELETE) และจำลอง Status Code กับ Latency",
    "goal": "สร้างเครื่องมือจำลอง API พร้อมเก็บประวัติการยิงทดสอบและแสดงข้อผิดพลาดของ JSON ได้ชัดเจน",
    "doneCriteria": "จำลองการตอบกลับ 200, 201, 400, 404, 500 พร้อม Latency และตรวจ Syntax JSON ผิดพลาดได้",
    "nextExtension": "สร้างโค้ดตัวอย่าง fetch() หรือ curl อัตโนมัติจาก Endpoint ที่ตั้งค่าไว้",
    "languages": [
      "JavaScript",
      "TypeScript"
    ],
    "skills": [
      "HTML",
      "CSS",
      "REST API",
      "JSON"
    ]
  },
  {
    "id": "be-05",
    "title": "SearchAutocompleteAPI — API แนะนำคำค้นหาความเร็วสูงด้วย Trie / Prefix Index",
    "category": "web",
    "tracks": [
      "backend",
      "data"
    ],
    "difficulty": 3,
    "estimatedHours": 10,
    "timeReason": "ต้องสร้างโครงสร้างข้อมูล Trie ในหน่วยความจำ เรียงอันดับคำค้นยอดนิยม และวัดเวลาตอบสนองระดับมิลลิวินาที",
    "problem": "การใช้ SQL LIKE '%word%' บนคำศัพท์หลักแสนคำทำให้ช่องค้นหาช้าและกินทรัพยากรฐานข้อมูล",
    "description": "API แนะนำคำค้นหาอัตโนมัติ (Autocomplete) ที่จัดอันดับผลลัพธ์ตามความถี่การใช้งาน",
    "goal": "สร้าง Trie Index ที่ค้นหา Top 10 คำแนะนำได้ภายในเสี้ยววินาทีและอัปเดตน้ำหนักความนิยมได้",
    "doneCriteria": "ทดสอบกับคำศัพท์ 50,000+ คำแล้วคืนผล Top 10 ได้ภายใน <10ms อย่างสม่ำเสมอ",
    "nextExtension": "รองรับการแก้คำสะกดผิดเบื้องต้น (Fuzzy Match / Edit Distance 1 ตัวอักษร)",
    "languages": [
      "Go / Rust",
      "Python",
      "Java",
      "C#"
    ],
    "skills": [
      "Data Structures (Trie)",
      "REST API"
    ]
  },
  {
    "id": "be-06",
    "title": "TaskQueueEngine — ระบบคิวงานเบื้องหลังพร้อม Retry และ Dead-Letter Queue",
    "category": "web",
    "tracks": [
      "backend",
      "devops"
    ],
    "difficulty": 4,
    "estimatedHours": 18,
    "timeReason": "ต้องจัดการ Worker Pool ทำงานขนาน ระบบลองใหม่แบบ Exponential Backoff และแยกงานที่ล้มเหลวถาวร",
    "problem": "งานที่ใช้เวลานานหากทำใน Request หลักจะทำให้ API ช้าและงานหายกลางทางเมื่อระบบรีสตาร์ท",
    "description": "ระบบ Job Queue Service พร้อม Worker หลายตัว, Backoff Retry และ Dead-Letter Queue",
    "goal": "สร้างระบบคิวงานที่รับประกันว่างานไม่หายเมื่อ Worker ล่มกลางทาง และสั่ง Retry งานจาก DLQ ได้",
    "doneCriteria": "จำลอง Worker พังกลางคันแล้วงานถูกหยิบทำใหม่ครบ งานพังเกินโควตาเข้า DLQ และกด Retry ได้",
    "nextExtension": "รองรับงานตั้งเวลาล่วงหน้า (Delayed Jobs) และ Idempotency Key",
    "languages": [
      "Go / Rust",
      "TypeScript",
      "Python",
      "C#"
    ],
    "skills": [
      "PostgreSQL / Redis",
      "Docker"
    ]
  },
  {
    "id": "be-07",
    "title": "MiniDBEngine — เครื่องยนต์เก็บข้อมูล Key-Value แบบ Append-Only Log + Hash Index",
    "category": "python",
    "tracks": [
      "backend",
      "python"
    ],
    "difficulty": 4,
    "estimatedHours": 16,
    "timeReason": "ต้องเขียนโครงสร้างไฟล์ไบนารี กู้ Index กลับเข้าแรมตอนเปิดโปรแกรม และทำ Log Compaction ลดขนาดไฟล์",
    "problem": "ใช้งานฐานข้อมูลมาตลอดแต่ไม่เห็นกลไกภายในว่าจัดการการอ่านเขียนลงดิสก์ให้เร็วและทนทานได้อย่างไร",
    "description": "สร้าง Storage Engine แบบ Bitcask: เขียนต่อท้ายไฟล์ (Append-only) + ดัชนีตำแหน่งไบต์ + Compaction",
    "goal": "สร้างเอนจินอ่าน/เขียน Key-Value ลงไฟล์จริงที่กู้สถานะได้หลังรีสตาร์ทและบีบอัดข้อมูลเก่าได้",
    "doneCriteria": "บันทึก/อ่านข้อมูลหลักพันรายการได้เร็ว กู้คืน Index หลังรีสตาร์ทครบ และ Compaction ลดขนาดไฟล์ได้จริง",
    "nextExtension": "ครอบ TCP Protocol อย่างง่ายให้โปรแกรมอื่นเชื่อมต่อเข้ามาใช้งานผ่านพอร์ตได้",
    "languages": [
      "Python",
      "Go / Rust",
      "C / C++"
    ],
    "skills": [
      "File I/O",
      "Hashing"
    ]
  },
  {
    "id": "be-08",
    "title": "DistributedIdGenerator — บริการสร้าง Unique ID ความเร็วสูงแบบ Snowflake",
    "category": "web",
    "tracks": [
      "backend"
    ],
    "difficulty": 4,
    "estimatedHours": 14,
    "timeReason": "ต้องออกแบบโครงสร้างบิต (Timestamp + Machine ID + Sequence) ป้องกัน Thread ชนกันและนาฬิกาย้อนกลับ",
    "problem": "การใช้ Auto-Increment ID บนระบบหลายเซิร์ฟเวอร์เกิดเลขชนกัน ส่วน UUIDv4 ยาวและเรียงตามเวลาไม่ได้",
    "description": "เซอร์วิสสร้าง 64-bit ID ที่เรียงตามเวลาได้ ไม่ซ้ำข้ามเครื่อง และรองรับการเรียกพร้อมกันสูง",
    "goal": "สร้าง Snowflake ID Generator ที่ปลอดภัยจาก Race Condition และรับมือกรณี System Clock ถอยหลัง",
    "doneCriteria": "ยิงสร้าง ID พร้อมกันหลายหมื่นครั้งใน 1 วินาทีแล้วไม่มีเลขซ้ำแม้แต่ตัวเดียวและเรียงตามเวลาได้",
    "nextExtension": "เพิ่มหน้า Endpoint ถอดรหัส ID กลับเป็น Timestamp และ Worker ID เพื่อใช้ Debug",
    "languages": [
      "Go / Rust",
      "Java",
      "C#"
    ],
    "skills": [
      "Bitwise Operations",
      "Concurrency"
    ]
  },
  {
    "id": "py-01",
    "title": "FolderTidy — สคริปต์ Python จัดระเบียบโฟลเดอร์ Downloads อัตโนมัติ",
    "category": "python",
    "tracks": [
      "python",
      "general"
    ],
    "difficulty": 1,
    "estimatedHours": 5,
    "timeReason": "ใช้เวลาจัดการเส้นทางไฟล์ ตรวจนามสกุล สร้างโหมด --dry-run เพื่อความปลอดภัย และดักกรณีชื่อไฟล์ซ้ำ",
    "problem": "โฟลเดอร์ Downloads เต็มไปด้วยไฟล์หลายประเภทปะปนกันจนหาเอกสารสำคัญไม่เจอ",
    "description": "โปรแกรม CLI จัดแยกไฟล์เข้าโฟลเดอร์ย่อยตามประเภท พร้อมโหมดทดสอบก่อนย้ายจริง",
    "goal": "สร้างสคริปต์ที่พรีวิวแผนการย้ายได้ด้วย --dry-run และย้ายไฟล์จริงโดยไม่เขียนทับไฟล์ชื่อซ้ำ",
    "doneCriteria": "ทดสอบกับโฟลเดอร์จำลองแล้วย้ายไฟล์ครบทุกนามสกุล ไม่มีไฟล์หาย และจัดการชื่อซ้ำได้ถูกต้อง",
    "nextExtension": "เพิ่มไฟล์บันทึก Log เพื่อรองรับคำสั่งย้อนกลับ (--undo)",
    "languages": [
      "Python"
    ],
    "skills": [
      "pathlib",
      "shutil",
      "argparse",
      "Git"
    ]
  },
  {
    "id": "py-02",
    "title": "PassCheck — โปรแกรมวิเคราะห์จุดอ่อนรหัสผ่านและสุ่ม Passphrase ปลอดภัย",
    "category": "python",
    "tracks": [
      "python",
      "general",
      "cybersecurity"
    ],
    "difficulty": 1,
    "estimatedHours": 5,
    "timeReason": "ต้องเขียนกฎตรวจรูปแบบรหัสผ่านอ่อนแอ คำนวณคะแนน และใช้โมดูล secrets สุ่มคำอย่างปลอดภัย",
    "problem": "ผู้ใช้มักตั้งรหัสผ่านที่เดาง่ายหรือซ้ำกันเพราะไม่รู้จุดอ่อนของรหัสผ่านตัวเอง",
    "description": "เครื่องมือ CLI ตรวจจุดอ่อนรหัสผ่านพร้อมคำแนะนำ และสุ่ม Passphrase ที่จำง่ายแต่เดายาก",
    "goal": "สร้างโปรแกรมที่ให้คะแนนและเหตุผลชัดเจน พร้อมสุ่ม Passphrase ด้วย CSPRNG (secrets)",
    "doneCriteria": "ตรวจพบรูปแบบรหัสอ่อนที่พบบ่อยได้แม่นยำ และสุ่ม Passphrase ด้วย secrets ได้ทุกครั้ง",
    "nextExtension": "เพิ่มการคำนวณค่า Entropy (บิต) เพื่อประเมินระยะเวลาที่คาดว่าจะถูกสุ่มเดา",
    "languages": [
      "Python"
    ],
    "skills": [
      "secrets",
      "RegExp",
      "CLI"
    ]
  },
  {
    "id": "py-03",
    "title": "CSVGradeReporter — ตัวสรุปผลคะแนนและรายงานอัตโนมัติจากไฟล์ CSV",
    "category": "python",
    "tracks": [
      "python",
      "data"
    ],
    "difficulty": 1,
    "estimatedHours": 6,
    "timeReason": "ต้องจัดการการอ่านตาราง CSV ที่มีค่าว่าง คำนวณค่าทางสถิติ และจัดรูปแบบรายงานผลลัพธ์",
    "problem": "ข้อมูลคะแนนดิบในตาราง CSV อ่านยากและต้องคอยคำนวณค่าเฉลี่ย สูงสุด ต่ำสุดซ้ำ ๆ",
    "description": "สคริปต์อ่านไฟล์ CSV จัดการข้อมูลขาดหาย คำนวณสถิติ และสร้างรายงานสรุปอัตโนมัติ",
    "goal": "สร้างตัวประมวลผล CSV ที่ไม่พังเมื่อเจอแถวข้อมูลว่างและส่งออกรายงานตารางสถิติอ่านง่าย",
    "doneCriteria": "อ่านไฟล์ที่มีค่าว่างหรือรูปแบบผิดปกติบางแถวได้โดยไม่ Crash และสรุปผลสถิติถูกต้อง",
    "nextExtension": "ส่งออกรายงานเป็นหน้าเว็บ HTML พร้อมสีแยกช่วงคะแนนอัตโนมัติ",
    "languages": [
      "Python"
    ],
    "skills": [
      "csv",
      "statistics",
      "Markdown"
    ]
  },
  {
    "id": "py-04",
    "title": "ImageBatchResizer — โปรแกรมย่อขนาดและแปลงไฟล์ภาพทั้งโฟลเดอร์",
    "category": "python",
    "tracks": [
      "python"
    ],
    "difficulty": 2,
    "estimatedHours": 6,
    "timeReason": "ต้องอ่านข้อมูลภาพ คุมอัตราส่วนภาพไม่ให้บิดเบี้ยว หมุนภาพตาม EXIF และบันทึกแยกโฟลเดอร์ไม่ทับต้นฉบับ",
    "problem": "รูปถ่ายขนาดใหญ่ทำให้อัปโหลดขึ้นเว็บช้า และต้องมานั่งย่อขนาดทีละรูปเสียเวลา",
    "description": "เครื่องมือ Python ย่อและแปลงรูปทั้งโฟลเดอร์ตามความกว้างสูงสุดที่กำหนดพร้อมคงอัตราส่วนเดิม",
    "goal": "สร้างสคริปต์ที่แปลง PNG/JPG/WebP ยกโฟลเดอร์ได้โดยไม่ทำลายภาพต้นฉบับและสรุปพื้นที่ที่ประหยัดได้",
    "doneCriteria": "แปลงรูปได้ครบทุกไฟล์โดยสัดส่วนภาพไม่เพี้ยน ไม่กลับหัว และรายงาน % พื้นที่ที่ลดลงถูกต้อง",
    "nextExtension": "เพิ่มตัวเลือกใส่ลายน้ำข้อความหรือโลโก้มุมภาพอัตโนมัติ",
    "languages": [
      "Python"
    ],
    "skills": [
      "Pillow (PIL)",
      "pathlib",
      "CLI"
    ]
  },
  {
    "id": "py-05",
    "title": "DuplicateFinder — ค้นหาไฟล์ซ้ำในเครื่องด้วยแฮช SHA-256 แบบประหยัดแรม",
    "category": "python",
    "tracks": [
      "python"
    ],
    "difficulty": 2,
    "estimatedHours": 8,
    "timeReason": "ต้องจัดกลุ่มไฟล์ขนาดเท่ากันก่อนแล้วอ่านไฟล์ใหญ่ทีละก้อน (Chunk) มาคำนวณ SHA-256 เพื่อไม่ให้แรมเต็ม",
    "problem": "เก็บไฟล์งานและรูปซ้ำไว้หลายโฟลเดอร์โดยตั้งชื่อต่างกัน ทำให้เปลืองพื้นที่จัดเก็บ",
    "description": "โปรแกรมสแกนไฟล์ที่มีเนื้อหาเหมือนกันเป๊ะด้วยขนาดไฟล์และแฮช SHA-256 พร้อมสรุปพื้นที่ที่ซ้ำ",
    "goal": "สร้างเครื่องมือหาไฟล์ซ้ำที่ทำงานเร็วกับไฟล์ขนาดใหญ่และรายงานผลอย่างปลอดภัยโดยไม่ลบเองอัตโนมัติ",
    "doneCriteria": "ตรวจพบไฟล์ซ้ำที่ตั้งชื่อต่างกันได้ 100% โดยใช้แรมคงที่แม้เจอไฟล์ขนาดหลาย GB",
    "nextExtension": "เพิ่มตัวเลือกย้ายไฟล์ซ้ำไปยังโฟลเดอร์กักกันเพื่อให้ตรวจยืนยันก่อนลบ",
    "languages": [
      "Python"
    ],
    "skills": [
      "hashlib",
      "pathlib",
      "File Streaming"
    ]
  },
  {
    "id": "py-06",
    "title": "LogAnalyzer — ตัววิเคราะห์ Server Log เพื่อหา Error และหน้าที่ช้า",
    "category": "python",
    "tracks": [
      "python",
      "data",
      "backend"
    ],
    "difficulty": 2,
    "estimatedHours": 8,
    "timeReason": "ต้องเขียน Pattern แยก Timestamp, Status, Latency จาก Log และรวบรวมสถิติ Top Error กับ P95 Latency",
    "problem": "เมื่อระบบขัดข้อง ไฟล์ Log ยาวหลายหมื่นบรรทัดทำให้ไล่หาสาเหตุและ Route ที่มีปัญหาได้ช้า",
    "description": "สคริปต์อ่าน Log แยกโครงสร้างข้อมูล กรองตามช่วงเวลา/ระดับ Error และสรุปสถิติสำคัญ",
    "goal": "สร้างตัววิเคราะห์ Log ที่รับมือบรรทัดรูปแบบเพี้ยนได้และสรุปอันดับ Error กับ Route ที่ช้าสุด",
    "doneCriteria": "สรุปผล Log หลายพันบรรทัดได้แม่นยำ ข้ามบรรทัดเสียได้ไม่ Crash และกรองเฉพาะ Error ได้",
    "nextExtension": "รองรับการอ่านไฟล์ Log แบบ Streaming และส่งออกรายงาน JSON",
    "languages": [
      "Python"
    ],
    "skills": [
      "RegExp",
      "collections",
      "CLI",
      "JSON"
    ]
  },
  {
    "id": "py-07",
    "title": "StudyHabitDB — ระบบจัดการบันทึกการฝึกด้วย Python + SQLite/SQL",
    "category": "python",
    "tracks": [
      "python",
      "data",
      "backend"
    ],
    "difficulty": 2,
    "estimatedHours": 10,
    "timeReason": "ต้องออกแบบ Schema ฐานข้อมูล เขียนคำสั่ง SQL ปลอดภัยจาก SQL Injection และสรุปรายงานด้วย GROUP BY",
    "problem": "การเก็บข้อมูลในไฟล์ข้อความเริ่มค้นหายากและสรุปสถิติตามช่วงเวลาไม่สะดวก",
    "description": "โปรแกรมจัดการประวัติการเรียนรู้บนฐานข้อมูลเชิงสัมพันธ์ พร้อมคำสั่งสืบค้นและสรุปรายงาน SQL",
    "goal": "สร้างระบบ CRUD ที่ใช้ Parameterized Query ครบถ้วน และสรุปข้อมูลด้วย SQL Aggregation ได้จริง",
    "doneCriteria": "เพิ่ม แก้ไข ลบ และรัน SQL สรุปผลตามหมวด/สัปดาห์ได้ถูกต้องโดยปลอดภัยจาก SQL Injection",
    "nextExtension": "เพิ่มระบบ Export ข้อมูลเป็น CSV และ Script สำรองฐานข้อมูล",
    "languages": [
      "Python",
      "SQL"
    ],
    "skills": [
      "SQLite",
      "MySQL",
      "Git"
    ]
  },
  {
    "id": "py-08",
    "title": "ExpenseCSVInsights — Pipeline วิเคราะห์สเตทเมนต์และจับรายจ่ายซ้ำซ้อน",
    "category": "python",
    "tracks": [
      "data",
      "python"
    ],
    "difficulty": 3,
    "estimatedHours": 10,
    "timeReason": "ต้องทำความสะอาดรูปแบบวันที่และสกุลเงินที่หลากหลาย จัดหมวดด้วยกฎ และตรวจหารายการที่ตัดเงินซ้ำรายเดือน",
    "problem": "รายการเดินบัญชีมักมีข้อความสับสน ทำให้มองไม่เห็นค่าใช้จ่ายย่อยและ Subscription ที่หักซ้ำ",
    "description": "Pipeline ทำความสะอาดข้อมูล CSV จัดหมวดรายจ่าย และแจ้งเตือนรายการที่เกิดซ้ำตามรอบเวลา",
    "goal": "สร้างระบบประมวลผลข้อมูลการเงินที่รับ CSV หลายรูปแบบได้และตรวจจับรายการตัดซ้ำแม่นยำ",
    "doneCriteria": "ระบุรายการที่ตัดซ้ำรายเดือนได้ถูกต้องและยอดรวมตรงกับยอดจริงในไฟล์ต้นฉบับ 100%",
    "nextExtension": "สร้างแดชบอร์ดกราฟสรุปแนวโน้มรายจ่ายรายเดือนเป็นหน้าเว็บ",
    "languages": [
      "Python",
      "SQL"
    ],
    "skills": [
      "csv",
      "Data Cleaning",
      "Git"
    ]
  },
  {
    "id": "py-09",
    "title": "ETLPipelineMonitor — ระบบดึง แปลง และตรวจคุณภาพข้อมูลแบบ Idempotent",
    "category": "python",
    "tracks": [
      "data",
      "backend",
      "python"
    ],
    "difficulty": 4,
    "estimatedHours": 18,
    "timeReason": "ต้องออกแบบ Pipeline ที่รันซ้ำแล้วข้อมูลไม่เบิ้ล แยกข้อมูลผิด Schema ออกมาตรวจสอบ และเก็บ Metric การรัน",
    "problem": "การนำเข้าข้อมูลจากหลายแหล่งมักพังกลางทางเมื่อข้อมูลต้นทางผิดรูปแบบหรือถูกส่งมาซ้ำ",
    "description": "ระบบ Extract-Transform-Load ที่มีด่านตรวจคุณภาพข้อมูล (Data Quality Gate) และQuarantine แถวที่เสีย",
    "goal": "สร้างท่อส่งข้อมูลที่รันซ้ำกี่ครั้งผลปลายทางก็ถูกต้องเท่าเดิม (Idempotent) และไม่ทำข้อมูลเสียปะปน",
    "doneCriteria": "รันไฟล์เดิมซ้ำ 2 รอบแล้วข้อมูลไม่เบิ้ล และแยกแถวที่ผิด Schema ออกมาแจ้งเตือนได้ครบ",
    "nextExtension": "เพิ่มการแจ้งเตือนสรุปผลการรันและวัดเวลาที่ใช้ในแต่ละขั้นตอนของ Pipeline",
    "languages": [
      "Python",
      "SQL"
    ],
    "skills": [
      "ETL",
      "Data Validation",
      "Docker",
      "Git"
    ]
  },
  {
    "id": "ai-01",
    "title": "RuleBotTH — แชตบอทจำแนกเจตนาคำถามด้วยคะแนนความคล้ายของข้อความ",
    "category": "ai",
    "tracks": [
      "ai",
      "frontend",
      "general"
    ],
    "difficulty": 1,
    "estimatedHours": 7,
    "timeReason": "ต้องสร้างตัวตัดคำและเทียบความคล้ายกับประโยคตัวอย่าง พร้อมตั้งค่า Threshold สำหรับคำถามที่ไม่มั่นใจ",
    "problem": "บอทแบบจับคำตรงตัวเป๊ะมักตอบไม่ได้ทันทีเมื่อผู้ใช้พิมพ์คำถามต่างจากตัวอย่างเล็กน้อย",
    "description": "แชตบอทหน้าเว็บที่วิเคราะห์คำและคำนวณคะแนนความคล้ายเพื่อจำแนกเจตนา (Intent) พร้อม % ความมั่นใจ",
    "goal": "สร้างระบบจำแนกเจตนาอย่างน้อย 6 หมวด ที่รู้จักตอบเลี่ยงอย่างสุภาพเมื่อความมั่นใจต่ำกว่าเกณฑ์",
    "doneCriteria": "พิมพ์คำถามที่ปรับรูปประโยคแล้วยังทาย Intent ถูก และแสดงข้อความสำรองเมื่อไม่มั่นใจ",
    "nextExtension": "เปิดให้ผู้ใช้สอนประโยคตัวอย่างใหม่ผ่านหน้าเว็บแล้วบันทึกไว้ใช้งานต่อ",
    "languages": [
      "JavaScript",
      "Python"
    ],
    "skills": [
      "HTML",
      "CSS",
      "NLP"
    ]
  },
  {
    "id": "ai-02",
    "title": "SentimentMeter — ตัววิเคราะห์อารมณ์ข้อความพร้อมจับคำปฏิเสธ",
    "category": "ai",
    "tracks": [
      "ai",
      "data",
      "python"
    ],
    "difficulty": 1,
    "estimatedHours": 6,
    "timeReason": "ต้องสร้างคลังน้ำหนักคำ จัดการตรรกะกลับขั้วเมื่อมีคำปฏิเสธ (เช่น 'ไม่ดี') และอธิบายคำที่ส่งผลต่อคะแนน",
    "problem": "คอมเมนต์จำนวนมากคัดแยกด้วยมือไม่ทัน และการนับคำบวก/ลบตรง ๆ มักพลาดประโยคปฏิเสธ",
    "description": "เครื่องมือวิเคราะห์โทนข้อความ (บวก/กลาง/ลบ) พร้อมชี้แจงว่าคำใดทำให้คะแนนเปลี่ยน",
    "goal": "สร้างตัววิเคราะห์ความรู้สึกที่จัดการคำปฏิเสธได้ถูกต้องและแสดงเหตุผลของผลลัพธ์ได้",
    "doneCriteria": "แยกประโยคชมจริงกับประโยคปฏิเสธ ('ดีมาก' vs 'ไม่ดีเลย') ได้ถูกต้องและไฮไลต์คำสำคัญได้",
    "nextExtension": "รองรับการวิเคราะห์ชุดรีวิวหลายสิบประโยคพร้อมสรุปสัดส่วนความพึงพอใจรวม",
    "languages": [
      "Python",
      "JavaScript"
    ],
    "skills": [
      "NLP",
      "Data Analysis"
    ]
  },
  {
    "id": "ai-03",
    "title": "PromptWorkbench — สนามประกอบและจัดการโครงสร้าง Prompt แบบมีตัวแปร",
    "category": "ai",
    "tracks": [
      "ai",
      "frontend"
    ],
    "difficulty": 1,
    "estimatedHours": 6,
    "timeReason": "ต้องออกแบบตัวแยกโครงสร้าง Prompt, ตัวแทนค่าตัวแปร {{var}} แบบเรียลไทม์ และคลังเก็บส่วนตัว",
    "problem": "การเขียน Prompt แบบสดมักลืมใส่บริบท ข้อห้าม หรือรูปแบบคำตอบ ทำให้ได้ผลลัพธ์ไม่สม่ำเสมอ",
    "description": "เว็บประกอบ Prompt แยกองค์ประกอบ พร้อมระบบแทนค่าตัวแปรและบันทึกเทมเพลตที่ใช้บ่อย",
    "goal": "สร้างเครื่องมือประกอบและจัดการเทมเพลต Prompt ที่แทนค่าตัวแปรและบันทึกไว้เรียกใช้ซ้ำได้",
    "doneCriteria": "เปลี่ยนค่าตัวแปรแล้วข้อความ Prompt อัปเดตทันที คัดลอกได้ และบันทึกเทมเพลตใหม่ลงเครื่องได้",
    "nextExtension": "เพิ่มระบบบันทึกโน้ตเปรียบเทียบผลลัพธ์ระหว่าง Prompt เวอร์ชันเก่ากับใหม่",
    "languages": [
      "JavaScript",
      "TypeScript"
    ],
    "skills": [
      "HTML",
      "CSS",
      "Prompt Engineering"
    ]
  },
  {
    "id": "ai-04",
    "title": "CosineSearch — ระบบค้นหาเอกสารเชิงความหมายด้วย TF-IDF และ Cosine Similarity",
    "category": "ai",
    "tracks": [
      "ai",
      "python",
      "data",
      "backend"
    ],
    "difficulty": 2,
    "estimatedHours": 9,
    "timeReason": "ต้องเขียนสมการ TF-IDF และ Vector Cosine Similarity จากศูนย์เพื่อให้เข้าใจกลไกการจัดอันดับเอกสาร",
    "problem": "การค้นหาแบบตรงตัวหาเอกสารไม่เจอเมื่อผู้ใช้พิมพ์คำค้นสลับตำแหน่งหรือใช้คำใกล้เคียง",
    "description": "เอนจินค้นหาขนาดเล็กใน Python ที่แปลงเอกสารเป็นเวกเตอร์ TF-IDF แล้วเรียงอันดับด้วย Cosine Similarity",
    "goal": "สร้างระบบค้นหาเอกสารจากศูนย์โดยไม่พึ่งโมเดลสำเร็จรูป พร้อมแสดงคะแนนความเหมือน 0.00–1.00",
    "doneCriteria": "ค้นหาด้วยประโยคคำถามหลายคำแล้วจัดอันดับเอกสารที่ตรงประเด็นขึ้นมาอันดับ 1 ได้จริง",
    "nextExtension": "นำไปใช้เป็นตัวดึงข้อมูล (Retriever) ให้ระบบถาม-ตอบเอกสารส่วนตัว",
    "languages": [
      "Python"
    ],
    "skills": [
      "TF-IDF",
      "Vector Math",
      "NLP"
    ]
  },
  {
    "id": "ai-05",
    "title": "LocalRAGSimulator — ห้องจำลองกลไก RAG (Chunking, Retrieval, Context)",
    "category": "ai",
    "tracks": [
      "ai",
      "fullstack"
    ],
    "difficulty": 2,
    "estimatedHours": 9,
    "timeReason": "ต้องสร้างตัวแบ่ง Chunk แบบมี Overlap, ระบบให้คะแนนค้นหา และแสดงวิธีประกอบ Context ที่ป้องกันการแต่งคำตอบเอง",
    "problem": "เข้าใจคำว่า RAG แบบผิวเผิน แต่ไม่เห็นผลกระทบของขนาด Chunk และ Overlap ต่อความแม่นยำ",
    "description": "เว็บจำลองขั้นตอน RAG ตั้งแต่หั่นบทความ ค้นหาส่วนที่ตรงคำถาม และประกอบ Prompt อ้างอิงแหล่งที่มา",
    "goal": "สร้างเครื่องมือที่ปรับ Chunk Size, Overlap และ Top-K ได้ พร้อมเห็นข้อความที่ถูกดึงมาใช้อ้างอิงชัดเจน",
    "doneCriteria": "เห็นครบทั้ง 3 ขั้นตอนของ RAG และระบบปฏิเสธคำถามเมื่อไม่มีข้อมูลอยู่ในเอกสารต้นฉบับ",
    "nextExtension": "เพิ่มชุดคำถามทดสอบอัตโนมัติเพื่อหาค่า Chunk Size ที่แม่นยำที่สุด",
    "languages": [
      "JavaScript",
      "TypeScript",
      "Python"
    ],
    "skills": [
      "NLP",
      "HTML",
      "CSS"
    ]
  },
  {
    "id": "ai-06",
    "title": "DecisionTreeQuiz — ระบบสร้างและเรียนรู้โครงสร้างต้นไม้ตัดสินใจ",
    "category": "ai",
    "tracks": [
      "ai",
      "frontend",
      "python"
    ],
    "difficulty": 2,
    "estimatedHours": 8,
    "timeReason": "ต้องออกแบบโครงสร้าง Tree แบบ Node/Branch การเดินหน้า-ย้อนกลับ และระบบต่อกิ่งความรู้ใหม่",
    "problem": "อ่านทฤษฎีต้นไม้ตัดสินใจแล้วนึกภาพการแตกแขนงคำถามจนได้คำตอบไม่ค่อยออก",
    "description": "แอปทายผลแบบต้นไม้ตัดสินใจที่แสดงเส้นทางที่ตอบผ่านมาและให้ผู้ใช้สอนกิ่งความรู้ใหม่เพิ่มได้",
    "goal": "สร้างระบบ Decision Tree ที่เดินตามกิ่ง ย้อนกลับ และเพิ่ม Node ใหม่ต่อท้ายแล้วบันทึกถาวรได้",
    "doneCriteria": "เดินผ่านต้นไม้หลายชั้น ย้อนกลับแก้ไขคำตอบ และสอนกิ่งคำถามใหม่เพิ่มได้จริง",
    "nextExtension": "คำนวณค่า Gini Impurity หรือ Entropy จากตารางข้อมูลตัวอย่างเพื่อเลือกคำถามแรกที่ดีที่สุด",
    "languages": [
      "JavaScript",
      "Python",
      "TypeScript"
    ],
    "skills": [
      "Data Structures (Tree)",
      "localStorage"
    ]
  },
  {
    "id": "ai-07",
    "title": "NaiveBayesSpam — ตัวจำแนกข้อความสแปมด้วยความน่าจะเป็นจากศูนย์",
    "category": "ai",
    "tracks": [
      "ai",
      "data",
      "python"
    ],
    "difficulty": 3,
    "estimatedHours": 10,
    "timeReason": "ต้องเขียนขั้นตอน fit/predict ด้วย Log Probability + Laplace Smoothing และวัดผลด้วย Confusion Matrix",
    "problem": "การใช้กฎ if/else ดักข้อความสแปมล้มเหลวเมื่อมีรูปแบบข้อความใหม่ที่เปลี่ยนคำหลบเลี่ยง",
    "description": "ฝึกสอนโมเดล Naive Bayes ใน Python พร้อมแยก Train/Test Split และคำนวณ Precision/Recall/F1",
    "goal": "สร้างตัวจำแนกข้อความจากศูนย์ที่ประเมินผลบนชุดทดสอบที่ไม่เคยเห็นได้อย่างเป็นระบบ",
    "doneCriteria": "วัดค่า Precision, Recall และ Accuracy บนชุด Test ได้ถูกต้องโดยไม่เกิด Numerical Underflow",
    "nextExtension": "ดึงรายชื่อคำที่มีน้ำหนักผลักไปทางสแปมสูงสุด 10 อันดับมาแสดงเพื่อตรวจสอบอคติโมเดล",
    "languages": [
      "Python"
    ],
    "skills": [
      "Probability Math",
      "NLP",
      "Model Evaluation"
    ]
  },
  {
    "id": "ai-08",
    "title": "KMeansVisual — สนามทดลองจัดกลุ่มข้อมูล K-Means Clustering บน Canvas",
    "category": "ai",
    "tracks": [
      "ai",
      "data",
      "frontend"
    ],
    "difficulty": 3,
    "estimatedHours": 11,
    "timeReason": "ต้องวาดจุดบน Canvas 2D เขียนอัลกอริทึมจัดกลุ่มทีละ Step และแสดงค่าความคลาดเคลื่อน Inertia ทุกรอบ",
    "problem": "อัลกอริทึมจัดกลุ่มมักดูเหมือนกล่องดำเพราะมองไม่เห็นจังหวะที่จุดศูนย์กลางขยับเข้ากลุ่ม",
    "description": "เว็บจำลองให้วางจุดข้อมูล เลือกจำนวนกลุ่ม K แล้วกดเดินทีละ Step เพื่อดูจุดศูนย์กลางขยับจนนิ่ง",
    "goal": "สร้าง Visualization ที่แยกขั้นตอน Assign/Update ชัดเจนและคำนวณ Inertia ในแต่ละรอบ",
    "doneCriteria": "เห็น Centroids ขยับเข้าหากลุ่มและหยุดเมื่อนิ่ง รวมถึงเทียบผลเมื่อสุ่มจุดเริ่มต้นต่างกันได้",
    "nextExtension": "เพิ่มวิธีเลือกจุดเริ่มต้นแบบ K-Means++ และกราฟ Elbow Method",
    "languages": [
      "JavaScript",
      "TypeScript"
    ],
    "skills": [
      "HTML Canvas",
      "CSS",
      "Machine Learning"
    ]
  },
  {
    "id": "ai-09",
    "title": "MiniPerceptron — ห้องทดลองสอนโครงข่ายประสาทเทียมแก้โจทย์ Non-Linear (XOR)",
    "category": "ai",
    "tracks": [
      "ai",
      "python",
      "frontend"
    ],
    "difficulty": 4,
    "estimatedHours": 15,
    "timeReason": "ต้องเขียนสมการ Forward/Backward Propagation และ Gradient Descent ด้วยตัวเองพร้อมวาด Decision Boundary",
    "problem": "การใช้ไลบรารี ML สำเร็จรูปทำให้ไม่เข้าใจกลไกปรับ Weight, Bias และปัญหาที่เส้นตรงเดียวแยกไม่ได้",
    "description": "สร้าง Multi-Layer Perceptron จากศูนย์เพื่อสอนให้แก้ปัญหา XOR พร้อมแสดงเส้นแบ่งพื้นที่และกราฟ Loss",
    "goal": "สร้างเอนจินฝึก Neural Network ขนาดเล็กที่ปรับน้ำหนักด้วย Backpropagation จริงจน Loss ลดลงใกล้ศูนย์",
    "doneCriteria": "ฝึกโมเดลแก้ปัญหา XOR ได้สำเร็จและเห็นเส้นแบ่งกลุ่มเปลี่ยนแปลงแบบเรียลไทม์",
    "nextExtension": "เพิ่มตัวเลือกเปรียบเทียบ Activation Function (Sigmoid, Tanh, ReLU)",
    "languages": [
      "JavaScript",
      "Python",
      "TypeScript"
    ],
    "skills": [
      "HTML Canvas",
      "Neural Networks"
    ]
  },
  {
    "id": "gd-01",
    "title": "Canvas2DRunner — เกมวิ่งหลบสิ่งกีดขวาง 2D บนเบราว์เซอร์ (Delta Time + Hitbox)",
    "category": "web",
    "tracks": [
      "gamedev",
      "frontend",
      "general"
    ],
    "difficulty": 1,
    "estimatedHours": 6,
    "timeReason": "ต้องเขียน Game Loop ด้วย requestAnimationFrame + Delta Time, ระบบกระโดดตามแรงโน้มถ่วง และตรวจการชน AABB",
    "problem": "เกมบนเว็บที่ผูกความเร็วกับ Frame Rate มักเดินเร็ว/ช้าไม่เท่ากันในจอ 60Hz กับ 144Hz",
    "description": "เกม 2D Side-Scroller บน HTML5 Canvas ที่ความเร็วคงที่ทุกหน้าจอ พร้อมบันทึกคะแนนสูงสุด",
    "goal": "สร้างเกมที่กระโดดหลบสิ่งกีดขวางได้อย่างลื่นไหลด้วย Delta Time และมีความยากเพิ่มขึ้นตามเวลา",
    "doneCriteria": "ความเร็วเกมสม่ำเสมอทั้งจอ 60Hz/120Hz ตรวจจับการชนแม่นยำ และบันทึก High Score ลงเครื่องได้",
    "nextExtension": "เพิ่มระบบ Double Jump, เสียงเอฟเฟกต์ Web Audio และฉากหลังเคลื่อนที่แบบ Parallax",
    "languages": [
      "JavaScript"
    ],
    "skills": [
      "HTML Canvas",
      "CSS",
      "Game Loop",
      "localStorage"
    ]
  },
  {
    "id": "gd-02",
    "title": "TopDownShooterEngine — เกมยิงมุมมองบน 2D พร้อม Object Pooling",
    "category": "web",
    "tracks": [
      "gamedev",
      "frontend"
    ],
    "difficulty": 2,
    "estimatedHours": 10,
    "timeReason": "ต้องคำนวณเวกเตอร์เล็งทิศทางเมาส์ ควบคุมการยิง และใช้ Object Pool นำกระสุน/ศัตรูกลับมาใช้ซ้ำไม่ให้กระตุก",
    "problem": "การสร้างและทำลาย Object กระสุนจำนวนมากทุกวินาทีทำให้เกมกระตุกจาก Garbage Collection",
    "description": "เกม 2D Top-Down ที่เล็งยิงตามมุมเมาส์ เคลื่อนที่ 8 ทิศทาง และจัดการ Entity ด้วย Object Pooling",
    "goal": "สร้างแกนเกม 2D ที่แยก Update/Render ชัดเจนและใช้ Object Pool จัดการกระสุนและศัตรูได้อย่างลื่นไหล",
    "doneCriteria": "ยิงกระสุนต่อเนื่องได้ลื่นไม่กระตุก คำนวณทิศทางเมาส์แม่นยำ และจำนวน Object ใน Pool คงที่",
    "nextExtension": "เพิ่มระบบ Dash หลบหลีกมีคูลดาวน์ และคลื่นศัตรูหลายประเภท",
    "languages": [
      "TypeScript",
      "JavaScript"
    ],
    "skills": [
      "HTML Canvas",
      "Vector Math",
      "Object Pooling"
    ]
  },
  {
    "id": "gd-03",
    "title": "GridPuzzleSolver — เกมปริศนาเดินช่องแบบ Turn-Based พร้อมระบบ Undo",
    "category": "web",
    "tracks": [
      "gamedev",
      "frontend"
    ],
    "difficulty": 2,
    "estimatedHours": 9,
    "timeReason": "ต้องออกแบบตารางด่าน ระบบดันกล่อง/กลไกสวิตช์ และใช้ Command Stack สำหรับย้อนกลับทีละตา (Undo)",
    "problem": "เกมแนว Puzzle ที่เดินพลาดแล้วต้องเริ่มใหม่ทั้งด่านทำให้ผู้เล่นหงุดหงิดหากไม่มีระบบ Undo",
    "description": "เกมปริศนาบนตาราง (คล้าย Sokoban) ที่โหลดด่านจาก JSON และกดย้อนกลับได้ไม่จำกัดครั้ง",
    "goal": "สร้างเกม Puzzle หลายด่านที่ใช้ Command Pattern บันทึกทุกการเดินเพื่อ Undo/Reset ได้ทันที",
    "doneCriteria": "เล่นผ่านด่าน ตรวจเงื่อนไขชนะถูกต้อง และกด Undo ย้อนกลับได้ทุกตาจนถึงจุดเริ่มต้น",
    "nextExtension": "สร้างเครื่องมือ Level Editor ให้ผู้เล่นออกแบบและแชร์ด่านเป็นโค้ด JSON",
    "languages": [
      "TypeScript",
      "JavaScript"
    ],
    "skills": [
      "HTML",
      "CSS",
      "Command Pattern",
      "Git"
    ]
  },
  {
    "id": "gd-04",
    "title": "GodotDashPlatformer — ระบบควบคุมตัวละคร 2D ที่กระโดดหนึบใน Godot (Coyote Time)",
    "category": "roblox",
    "tracks": [
      "gamedev"
    ],
    "difficulty": 2,
    "estimatedHours": 9,
    "timeReason": "ต้องเขียนระบบฟิสิกส์ 2D ใส่เทคนิค Coyote Time (กระโดดหลังพ้นขอบเสี้ยววิ) และ Jump Buffering ให้คุมสนุก",
    "problem": "เกม Platformer มือใหม่มักบังคับแข็งทื่อและกระโดดไม่ติดเมื่อกดก่อนถึงพื้นเสี้ยววินาที",
    "description": "โปรเจกต์ Godot 2D เน้นความรู้สึกการบังคับตัวละครระดับมืออาชีพ (Coyote Time, Jump Buffer, Dash)",
    "goal": "สร้างตัวละคร 2D ใน Godot ที่ควบคุมลื่นไหล กระโดดติดมือ และมีด่านทดสอบระยะกระโดด",
    "doneCriteria": "กระโดดพ้นขอบแพลตฟอร์มเสี้ยววินาทีติดจริง กดกระโดดก่อนถึงพื้นเล็กน้อยตัวละครเด้งขึ้นทันที",
    "nextExtension": "เพิ่มระบบ Wall Slide / Wall Jump และอนุภาคฝุ่นตอนลงพื้น",
    "languages": [
      "JavaScript"
    ],
    "skills": [
      "Godot Engine",
      "GDScript",
      "2D Physics",
      "State Machine"
    ]
  },
  {
    "id": "gd-05",
    "title": "UnityTurnBasedRPG — ระบบต่อสู้สลับเทิร์นและสกิลใน Unity (C#)",
    "category": "roblox",
    "tracks": [
      "gamedev"
    ],
    "difficulty": 3,
    "estimatedHours": 14,
    "timeReason": "ต้องแยกข้อมูลสกิลด้วย ScriptableObject ออกแบบ Turn Queue และเชื่อม UI แถบเลือดกับแอนิเมชันเทิร์น",
    "problem": "การเขียนข้อมูลตัวละครและท่าโจมตีฝังตายตัวในสคริปต์ทำให้เพิ่มตัวละครหรือปรับสมดุลยาก",
    "description": "ระบบ Turn-Based Combat ใน Unity ที่ใช้ ScriptableObject เก็บข้อมูลสกิลและสถานะบัฟ/ดีบัฟ",
    "goal": "สร้างระบบต่อสู้สลับเทิร์นแบบ Data-Driven ที่เพิ่มสกิลและศัตรูใหม่ได้โดยไม่ต้องแก้โค้ดระบบหลัก",
    "doneCriteria": "ต่อสู้จนชนะหรือแพ้ครบวงจร ระบบคำนวณลำดับเทิร์นและสถานะติดพิษ/บัฟทำงานถูกต้องทุกตา",
    "nextExtension": "เพิ่มระบบบันทึกความคืบหน้าของปาร์ตี้ลงไฟล์ JSON ระหว่างด่าน",
    "languages": [
      "C#"
    ],
    "skills": [
      "Unity",
      "ScriptableObjects",
      "State Machine",
      "Git"
    ]
  },
  {
    "id": "gd-06",
    "title": "ProceduralDungeonGen — ตัวสร้างแผนที่ดันเจี้ยนสุ่มอัตโนมัติ (BSP / Random Walk)",
    "category": "python",
    "tracks": [
      "gamedev",
      "python",
      "ai"
    ],
    "difficulty": 3,
    "estimatedHours": 11,
    "timeReason": "ต้องเขียนอัลกอริทึมวางห้องไม่ซ้อนกัน เชื่อมทางเดินให้เดินถึงกันได้ทุกห้อง (Flood Fill Verification)",
    "problem": "การสุ่มแผนที่เกมแบบมั่ว ๆ มักเกิดห้องปิดตายที่ผู้เล่นเดินไปไม่ถึง",
    "description": "ตัวสร้างแผนที่ดันเจี้ยน 2D จาก Seed ที่รับประกันว่าทุกห้องเชื่อมต่อถึงกันหมดและแสดงภาพตัวอย่างได้",
    "goal": "สร้างอัลกอริทึมสุ่มห้องและทางเดินที่ตรวจยืนยันการเชื่อมถึงกัน 100% พร้อมระบบ Seed ซ้ำได้",
    "doneCriteria": "ใส่ Seed เดิมได้แผนที่เดิมทุกครั้ง และตรวจสอบด้วย BFS/Flood Fill แล้วไม่เคยมีห้องถูกตัดขาด",
    "nextExtension": "สุ่มวางจุดเกิดศัตรู หีบสมบัติ และทางลงชั้นถัดไปตามระยะห่างจากจุดเริ่มต้น",
    "languages": [
      "Python",
      "JavaScript",
      "C#"
    ],
    "skills": [
      "Procedural Generation",
      "Pathfinding"
    ]
  },
  {
    "id": "gd-07",
    "title": "GameEconomySim — เครื่องมือจำลองสมดุลเศรษฐกิจเกมด้วย Python/JS",
    "category": "python",
    "tracks": [
      "gamedev",
      "data",
      "python"
    ],
    "difficulty": 3,
    "estimatedHours": 10,
    "timeReason": "ต้องจำลองอัตราการหาเงิน (Faucet) เทียบกับจุดใช้เงิน (Sink) ข้าม 1,000 รอบเล่นเพื่อตรวจเงินเฟ้อ",
    "problem": "เกม RPG หรือ Tycoon มักพังเพราะผู้เล่นเงินล้นระบบหรือเก็บเงินซื้อของไม่ได้จริง",
    "description": "โปรแกรมจำลองเศรษฐกิจเกมระยะยาวเพื่อทดสอบราคาไอเทม อัตราดรอป และระยะเวลาอัปเกรด",
    "goal": "สร้างตัวจำลอง Monte Carlo วิ่งทดสอบผู้เล่น 100 คน แล้วสรุปกราฟเงินเฟ้อและจุดคอขวดของเกม",
    "doneCriteria": "ปรับอัตราดรอปหรือราคาของแล้วเห็นผลกระทบต่อจำนวนเงินเฉลี่ยในระบบอย่างชัดเจน",
    "nextExtension": "เพิ่มหน้าเว็บปรับ Slider ค่าพารามิเตอร์แล้วจำลองกราฟเปรียบเทียบ 2 สมดุลพร้อมกัน",
    "languages": [
      "Python",
      "JavaScript"
    ],
    "skills": [
      "Simulation",
      "CSV / Chart"
    ]
  },
  {
    "id": "gd-08",
    "title": "MultiplayerLobbySync — ห้องรอเล่นเกมเรียลไทม์ด้วย WebSocket + State Sync",
    "category": "web",
    "tracks": [
      "gamedev",
      "backend",
      "fullstack"
    ],
    "difficulty": 4,
    "estimatedHours": 16,
    "timeReason": "ต้องสร้างห้อง Room Code, ระบบ Ready Check, Server-Authoritative Tick และจัดการคนหลุดกลางเกม",
    "problem": "เกมหลายผู้เล่นที่เชื่อข้อมูลจากฝั่งผู้เล่นตรง ๆ มักถูกโกงและพังเมื่อมีคนเน็ตหลุด",
    "description": "เซิร์ฟเวอร์เกมเรียลไทม์ที่จัดการห้อง Lobby, ตรวจสถานะพร้อมเล่น และซิงก์ตำแหน่งผู้เล่นแบบ Server-Authoritative",
    "goal": "สร้างระบบสร้าง/เข้าร่วมห้องด้วยรหัส และซิงก์การเคลื่อนที่ระหว่างผู้เล่นหลายหน้าจอโดย Server เป็นคนตัดสิน",
    "doneCriteria": "ผู้เล่น 2–4 หน้าจอเข้าห้องเดียวกัน เดินเห็นกันเรียลไทม์ และหลุด/เข้าใหม่ได้โดยห้องไม่พัง",
    "nextExtension": "เพิ่ม Client-Side Prediction และการเกลี่ยตำแหน่ง (Interpolation) เพื่อลดอาการกระตุกเมื่อ Ping สูง",
    "languages": [
      "TypeScript",
      "Go / Rust"
    ],
    "skills": [
      "Node.js",
      "WebSockets",
      "Game Networking"
    ]
  },
  {
    "id": "gd-09",
    "title": "ObbyCheckpoint — ระบบด่านกระโดดพื้นฐานพร้อมจุดเซฟใน Roblox Studio",
    "category": "roblox",
    "tracks": [
      "gamedev"
    ],
    "difficulty": 1,
    "estimatedHours": 6,
    "timeReason": "ต้องเชื่อมระบบ leaderstats บันทึกด่านล่าสุดและเทเลพอร์ตตัวละครกลับจุดเซฟทุกครั้งที่เกิดใหม่",
    "problem": "การเริ่มทำเกม Roblox ด้วยระบบใหญ่เกินไปมักทำให้ทำไม่จบตั้งแต่โครงสร้างพื้นฐาน",
    "description": "แมปด่านกระโดดขนาดเล็กที่มีระบบจุดเซฟและกระดานคะแนน Stage ของผู้เล่น",
    "goal": "สร้างระบบ Checkpoint ที่จำด่านล่าสุดและส่งตัวละครกลับจุดเซฟล่าสุดทุกครั้งที่ตาย",
    "doneCriteria": "เหยียบ Checkpoint แล้ว Stage เพิ่มจริง และเมื่อตัวละครตายจะเกิดใหม่ที่ด่านล่าสุดถูกต้อง",
    "nextExtension": "เพิ่มกับดัก Kill Brick และเสียงตอบรับเบา ๆ เมื่อผ่านแต่ละด่าน",
    "languages": [
      "Luau"
    ],
    "skills": [
      "Roblox Studio",
      "Touched Event",
      "leaderstats"
    ]
  },
  {
    "id": "gd-10",
    "title": "CoinCollector — ระบบเก็บไอเทมหมุนได้พร้อมกันซ้ำ (Debounce) ใน Roblox",
    "category": "roblox",
    "tracks": [
      "gamedev"
    ],
    "difficulty": 1,
    "estimatedHours": 6,
    "timeReason": "ต้องจัดการจังหวะการชนไม่ให้บวกคะแนนเบิ้ลด้วย Debounce และซ่อนเหรียญชั่วคราวก่อนเกิดใหม่",
    "problem": "การตรวจการชนมักทำงานซ้ำหลายสิบครั้งในเสี้ยววินาทีจนคะแนนบวกเกินจริง",
    "description": "สร้างไอเทมเก็บคะแนนในฉากที่หมุนเคลื่อนไหวได้ ป้องกันการเก็บซ้ำ และเกิดใหม่ตามเวลาที่ตั้งไว้",
    "goal": "สร้างระบบเก็บของที่นับคะแนนแม่นยำ 1 ครั้งต่อ 1 ชิ้น และนำกลับมาให้เก็บใหม่ได้อัตโนมัติ",
    "doneCriteria": "เดินชนแล้วคะแนนเพิ่มทีละ 1 เสมอ ไอเทมหายไปชั่วคราวแล้วกลับมาเกิดใหม่ได้โดยไม่มี Error",
    "nextExtension": "ใช้ CollectionService จัดการไอเทมทั้งแมปด้วยสคริปต์เดียว",
    "languages": [
      "Luau"
    ],
    "skills": [
      "Roblox Studio",
      "Debounce",
      "TweenService"
    ]
  },
  {
    "id": "gd-11",
    "title": "ProximityDoor — ประตูและสวิตช์โต้ตอบในฉากด้วย ProximityPrompt (Roblox)",
    "category": "roblox",
    "tracks": [
      "gamedev"
    ],
    "difficulty": 1,
    "estimatedHours": 6,
    "timeReason": "ต้องสร้างแอนิเมชันประตูเลื่อนด้วย TweenService และล็อกสถานะป้องกันการกดปุ่มซ้ำระหว่างประตูกำลังขยับ",
    "problem": "ผู้เล่นต้องการโต้ตอบกับวัตถุในฉากแบบตั้งใจ ไม่ใช่แค่เดินชนแล้วเปิดเอง",
    "description": "ระบบเปิด–ปิดประตูอัตโนมัติเมื่อผู้เล่นเดินเข้าใกล้และกดปุ่มโต้ตอบ",
    "goal": "สร้างประตูที่เปิดนุ่มนวล ป้องกันการกดซ้ำระหว่างเคลื่อนที่ และปิดกลับอัตโนมัติ",
    "doneCriteria": "กดปุ่มแล้วประตูเลื่อนเปิด–ปิดราบรื่น เดินผ่านได้จริง และไม่ค้างเมื่อกดย้ำรัว ๆ",
    "nextExtension": "เพิ่มเงื่อนไขต้องเก็บกุญแจก่อนจึงจะปลดล็อกประตูบานนี้ได้",
    "languages": [
      "Luau"
    ],
    "skills": [
      "Roblox Studio",
      "ProximityPrompt",
      "TweenService"
    ]
  },
  {
    "id": "gd-12",
    "title": "SpeedPad & JumpBoost — ระบบบัฟตัวละครแยกคูลดาวน์รายคนใน Roblox",
    "category": "roblox",
    "tracks": [
      "gamedev"
    ],
    "difficulty": 2,
    "estimatedHours": 6,
    "timeReason": "ต้องจัดการตารางคูลดาวน์รายผู้เล่นเพื่อไม่ให้เวลาบัฟซ้อนทับกันเมื่อมีคนเหยียบหลายคนพร้อมกัน",
    "problem": "การเปลี่ยนค่าความเร็วตัวละครมักบั๊กเมื่อผู้เล่นเหยียบซ้ำหรือมีหลายคนเล่นพร้อมกัน",
    "description": "แผ่นเร่งความเร็วและกระโดดสูงชั่วคราวที่เก็บสถานะและเวลาคูลดาวน์แยกตามผู้เล่นแต่ละคน",
    "goal": "สร้างระบบบัฟชั่วคราวที่คืนค่าเดิมถูกต้องเสมอแม้ผู้เล่นเหยียบซ้ำหรือออกจากเกมกลางคัน",
    "doneCriteria": "หลายคนเหยียบพร้อมกันได้โดยบัฟไม่ตีกัน และความเร็วกลับสู่ปกติครบตามเวลาที่ตั้งไว้",
    "nextExtension": "ส่งสัญญาณบอกหน้าจอผู้เล่นเพื่อแสดงแถบนับถอยหลังเวลาบัฟที่เหลือ",
    "languages": [
      "Luau"
    ],
    "skills": [
      "Roblox Studio",
      "Humanoid",
      "Cooldown Table"
    ]
  },
  {
    "id": "gd-13",
    "title": "MovingPlatform — แท่นเคลื่อนที่ด้วย Physics Constraints ใน Roblox",
    "category": "roblox",
    "tracks": [
      "gamedev"
    ],
    "difficulty": 2,
    "estimatedHours": 8,
    "timeReason": "ต้องตั้งค่า Attachments และ PrismaticConstraint เพื่อใช้ฟิสิกส์จริงพาตัวละครขยับตามแท่น",
    "problem": "การขยับแท่นยืนด้วย TweenService ตรง ๆ มักทำให้ตัวละครผู้เล่นลื่นหลุดออกจากแท่น",
    "description": "สร้างแท่นเคลื่อนที่ไป–กลับด้วย Physics Constraints เพื่อให้ตัวละครเกาะตามแท่นอย่างเป็นธรรมชาติ",
    "goal": "สร้างแท่นยืนที่เคลื่อนที่สม่ำเสมอและพาตัวละครผู้เล่นเคลื่อนที่ไปด้วยโดยไม่ลื่นตก",
    "doneCriteria": "ยืนนิ่งหรือกระโดดบนแท่นขณะเคลื่อนที่ได้จริงโดยตัวละครขยับตามแท่นไปตลอดทาง",
    "nextExtension": "เพิ่มแท่นหมุนด้วย Motor Constraint เป็นอุปสรรคเพิ่มอีก 1 รูปแบบ",
    "languages": [
      "Luau"
    ],
    "skills": [
      "Roblox Studio",
      "Physics Constraints",
      "Attachments"
    ]
  },
  {
    "id": "gd-14",
    "title": "ShopGUI — ร้านค้าในเกมและตรวจสิทธิ์ซื้อฝั่ง Server (RemoteEvent)",
    "category": "roblox",
    "tracks": [
      "gamedev"
    ],
    "difficulty": 3,
    "estimatedHours": 10,
    "timeReason": "ต้องแยก Client/Server ชัดเจน ส่งคำขอผ่าน RemoteEvent และตรวจยอดเงินฝั่ง Server ป้องกันการโกง",
    "problem": "หากให้หน้าจอผู้เล่นหักเงินเองโดยไม่ตรวจฝั่ง Server เกมจะถูกโปรแกรมโกงเจาะได้ง่าย",
    "description": "หน้าต่างร้านค้าที่ Client ส่งคำขอซื้อแล้วให้ Server ตรวจสอบเงินใน leaderstats ก่อนอนุมัติจริง",
    "goal": "วางระบบ Client–Server ที่ Server ปฏิเสธคำขอที่เงินไม่พอหรือข้อมูลปลอมได้อย่างปลอดภัย",
    "doneCriteria": "ซื้อสำเร็จเมื่อเงินพอ ซื้อไม่ผ่านเมื่อเงินไม่พอ และคำนวณหักเงินฝั่ง Server อย่างปลอดภัย",
    "nextExtension": "บันทึกไอเทมที่ซื้อแล้วลงระบบคลังส่วนตัวของผู้เล่น",
    "languages": [
      "Luau"
    ],
    "skills": [
      "Roblox Studio",
      "ScreenGui",
      "RemoteEvent"
    ]
  },
  {
    "id": "gd-15",
    "title": "InventoryHotbar — ระบบช่องเก็บไอเทมและคีย์ลัด 1–3 ใน Roblox",
    "category": "roblox",
    "tracks": [
      "gamedev"
    ],
    "difficulty": 3,
    "estimatedHours": 10,
    "timeReason": "ต้องปิด Backpack เดิม จัดทำ UI 3 ช่อง จับปุ่มกด UserInputService และซิงก์ไอเทมที่ถือกับ Server",
    "problem": "แถบ Backpack มาตรฐานปรับแต่งหน้าตาได้จำกัดและไม่เข้ากับธีมของเกม",
    "description": "สร้างแถบ Hotbar เองพร้อมปุ่มกดสลับถือไอเทมและการซิงก์สถานะไอเทมระหว่าง Server กับ UI",
    "goal": "ปิด Backpack เดิมและสร้าง Hotbar ที่กดเลขหรือคลิกเลือกใช้งานไอเทมได้จริงแบบไม่บั๊ก",
    "doneCriteria": "เก็บไอเทมเข้าช่องว่าง กด 1–3 สลับถือได้ และ UI แสดงตรงกับไอเทมที่ตัวละครถือจริง",
    "nextExtension": "เพิ่มระบบโยนไอเทมกลับลงฉากและการรวมจำนวนไอเทมชนิดเดียวกัน",
    "languages": [
      "Luau"
    ],
    "skills": [
      "Roblox Studio",
      "UserInputService",
      "StarterGui"
    ]
  },
  {
    "id": "gd-16",
    "title": "RoundStateMachine — ระบบวนรอบเกม State Machine (Lobby -> Match)",
    "category": "roblox",
    "tracks": [
      "gamedev"
    ],
    "difficulty": 4,
    "estimatedHours": 14,
    "timeReason": "ต้องออกแบบ State Machine ที่แยกสถานะชัดเจนและรับมือผู้เล่นเข้า–ออกกลางรอบโดยลูปไม่ค้าง",
    "problem": "ลูปเกมที่เขียนเงื่อนไขพันกันมักค้างเมื่อผู้เล่นออกกลางรอบหรือเหลือผู้เล่นไม่พอ",
    "description": "ออกแบบ Game Loop แยกสถานะ Intermission, Playing และ RoundEnd เพื่อความเสถียรของเซิร์ฟเวอร์",
    "goal": "สร้างระบบวนรอบเกมที่รองรับคนเข้า–ออกกลางคันได้โดยไม่ค้างและประกาศผลจบรอบถูกต้อง",
    "doneCriteria": "ทดสอบคนออกกลางเกมหรือชนะก่อนหมดเวลาแล้วลูปตัดเข้าสู่สรุปผลและกลับ Lobby ได้ไม่ติดขัด",
    "nextExtension": "เพิ่มระบบโหวตแผนที่ระหว่างรอใน Lobby ก่อนเริ่มรอบถัดไป",
    "languages": [
      "Luau"
    ],
    "skills": [
      "Roblox Studio",
      "State Machine",
      "Game Loop"
    ]
  },
  {
    "id": "gd-17",
    "title": "WaveSurvival — ระบบศัตรูเดินอ้อมสิ่งกีดขวางและ Wave Spawner",
    "category": "roblox",
    "tracks": [
      "gamedev",
      "ai"
    ],
    "difficulty": 4,
    "estimatedHours": 16,
    "timeReason": "ต้องใช้ PathfindingService คำนวณเส้นทางอ้อมกำแพงและคุมจังหวะคำนวณ Path ไม่ให้เซิร์ฟเวอร์แลค",
    "problem": "การสั่งให้ศัตรูเดินตรงเข้าหาผู้เล่นจะทำให้ติดกำแพง และคำนวณ Path ถี่เกินไปทำให้เกมกระตุก",
    "description": "ระบบสร้างศัตรูเป็นระลอกที่ใช้ PathfindingService อ้อมสิ่งกีดขวางและปรับสมดุล Wave",
    "goal": "สร้าง Wave Spawner ที่ศัตรูเดินอ้อมกำแพงได้จริง คำนวณ Path เป็นจังหวะเหมาะสม และเพิ่มความท้าทายตามรอบ",
    "doneCriteria": "ศัตรูเดินอ้อมสิ่งกีดขวางมาหาผู้เล่นได้โดยเซิร์ฟเวอร์ไม่กระตุก และเริ่ม Wave ถัดไปเมื่อกำจัดครบ",
    "nextExtension": "เพิ่มระบบ Object Pooling นำศัตรูกลับมาใช้ซ้ำแทนการสร้าง–ทำลายใหม่ทุกครั้ง",
    "languages": [
      "Luau"
    ],
    "skills": [
      "Roblox Studio",
      "PathfindingService",
      "Performance Optimization"
    ]
  },
  {
    "id": "mob-01",
    "title": "SplitBillMobile — แอปหารค่าอาหารและทริปเดินทางแบบใช้งานมือเดียวบนมือถือ",
    "category": "web",
    "tracks": [
      "mobile",
      "frontend"
    ],
    "difficulty": 1,
    "estimatedHours": 6,
    "timeReason": "ต้องออกแบบ UI ให้กดด้วยนิ้วโป้งสะดวก คำนวณหารไม่ลงตัวโดยไม่ขาด/เกิน 1 บาท และรองรับหน้าจอมือถือ",
    "problem": "เวลาไปกินข้าวหรือเที่ยวกับเพื่อน มักสับสนว่าใครจ่ายอะไรไปแล้วและต้องโอนคืนกันเท่าไร",
    "description": "แอปมือถือ PWA จดรายการค่าใช้จ่าย แยกคนจ่าย/คนหาร และสรุปยอดโอนสุทธิให้น้อยครั้งที่สุด",
    "goal": "สร้างเว็บแอปมือถือที่ติดตั้งลงหน้าจอโฮมได้ คำนวณยอดโอนขั้นต่ำถูกต้อง และใช้งานแบบออฟไลน์ได้",
    "doneCriteria": "หารบิลหลายคนได้ยอดรวมตรง 100% ปุ่มกดถนัดมือบนจอ 390px และเปิดใช้งานตอนไม่มีเน็ตได้",
    "nextExtension": "สร้าง QR PromptPay หรือภาพสรุปยอดส่งเข้าแชตกลุ่มได้ทันที",
    "languages": [
      "JavaScript"
    ],
    "skills": [
      "HTML",
      "CSS",
      "React",
      "PWA",
      "localStorage"
    ]
  },
  {
    "id": "mob-02",
    "title": "ExpoHabitTracker — แอปมือถือติดตามกิจวัตรประจำวันพร้อม Local Notifications",
    "category": "web",
    "tracks": [
      "mobile",
      "fullstack"
    ],
    "difficulty": 2,
    "estimatedHours": 10,
    "timeReason": "ต้องจัดการ Navigation ระหว่างหน้าจอ แจ้งเตือนตามเวลาในเครื่อง และเก็บประวัติใน AsyncStorage/SQLite",
    "problem": "เว็บแอปอย่างเดียวอาจไม่เตือนผู้ใช้เมื่อถึงเวลาฝึกหรือทำกิจวัตรบนมือถือ",
    "description": "แอปมือถือข้ามแพลตฟอร์ม (Android/iOS) สำหรับตั้งเป้าหมายรายวันพร้อมระบบแจ้งเตือนในเครื่อง",
    "goal": "สร้างแอป React Native / Expo ที่แจ้งเตือนตามเวลาที่ตั้งไว้และคำนวณสถิติต่อเนื่องได้แม่นยำ",
    "doneCriteria": "ตั้งเวลาเตือนในเครื่องได้จริง ปิดเปิดแอปแล้วประวัติยังอยู่ และรองรับ Dark Mode ของระบบ",
    "nextExtension": "เพิ่ม Widget หน้าจอโฮมหรือซิงก์ข้อมูลสำรองผ่านไฟล์ JSON",
    "languages": [
      "TypeScript",
      "JavaScript"
    ],
    "skills": [
      "React Native",
      "AsyncStorage",
      "Git"
    ]
  },
  {
    "id": "mob-03",
    "title": "QRInventoryScanner — แอปสแกน QR/บาร์โค้ดด้วยกล้องมือถือเพื่อเช็กสต็อกออฟไลน์",
    "category": "web",
    "tracks": [
      "mobile",
      "fullstack"
    ],
    "difficulty": 3,
    "estimatedHours": 13,
    "timeReason": "ต้องเชื่อมต่อกล้องมือถือ ถอดรหัส Barcode/QR และบันทึกรายการนับสต็อกแบบออฟไลน์ก่อนซิงก์",
    "problem": "การจดรหัสสินค้าด้วยมือผิดพลาดง่ายและช้า โดยเฉพาะในคลังสินค้าที่สัญญาณอินเทอร์เน็ตอับ",
    "description": "แอปมือถือใช้กล้องสแกนรหัสสินค้า เพิ่ม/ลดจำนวน และบันทึกคิวอัปเดตไว้ในฐานข้อมูลบนเครื่อง",
    "goal": "สร้างตัวสแกนที่อ่านรหัสเร็ว ป้องกันการสแกนซ้ำติดกัน และส่งออกรายงานการนับสต็อกเป็น CSV",
    "doneCriteria": "สแกน QR ต่อเนื่องได้แม่นยำ มีเสียง/สั่นตอบรับเมื่อสแกนติด และส่งออกไฟล์ CSV จากมือถือได้",
    "nextExtension": "เพิ่มโหมดซิงก์ข้อมูลเข้า REST API หลังบ้านเมื่อกลับมาเชื่อมต่อ Wi-Fi",
    "languages": [
      "TypeScript",
      "SQL"
    ],
    "skills": [
      "React Native",
      "Camera API",
      "IndexedDB",
      "SQLite"
    ]
  },
  {
    "id": "sec-01",
    "title": "SecurityHeaderAuditor — เครื่องมือตรวจ HTTP Security Headers และตั้งค่าป้องกันเว็บ",
    "category": "python",
    "tracks": [
      "cybersecurity",
      "backend"
    ],
    "difficulty": 1,
    "estimatedHours": 6,
    "timeReason": "ต้องศึกษาความหมายของ Header ป้องกันภัย (CSP, HSTS, X-Frame-Options) และเขียนรายงานแนะนำการแก้ไข",
    "problem": "เว็บที่สร้างเสร็จแล้วมักลืมตั้งค่า HTTP Header ป้องกัน XSS, Clickjacking และการดักฟัง",
    "description": "เครื่องมือตรวจสอบ Security Headers ของเว็บตัวอย่าง/เซิร์ฟเวอร์ในเครื่อง พร้อมให้คะแนนและคำแนะนำแก้",
    "goal": "สร้าง CLI ตรวจ Header สำคัญอย่างน้อย 6 ตัวและอธิบายความเสี่ยงของแต่ละตัวเป็นภาษาที่เข้าใจง่าย",
    "doneCriteria": "ทดสอบกับเว็บจำลองที่ตั้งค่าไม่ครบแล้วชี้จุดเสี่ยงและบอกวิธีตั้งค่าที่ถูกต้องได้ครบ",
    "nextExtension": "เพิ่มตัวสร้างโค้ด CSP (Content-Security-Policy) ตามทรัพยากรที่เว็บใช้งานจริง",
    "languages": [
      "Python"
    ],
    "skills": [
      "HTTP Headers",
      "CSP",
      "CORS",
      "Security Audit"
    ]
  },
  {
    "id": "sec-02",
    "title": "JWTInspectorSandbox — ห้องทดลองตรวจสอบช่องโหว่ JWT และ Signature Verification",
    "category": "web",
    "tracks": [
      "cybersecurity",
      "backend",
      "fullstack"
    ],
    "difficulty": 2,
    "estimatedHours": 9,
    "timeReason": "ต้องเข้าใจโครงสร้าง Base64URL ของ Header/Payload/Signature และการป้องกันช่องโหว่ alg=none หรือ Secret อ่อน",
    "problem": "นักพัฒนาจำนวนมากใช้ JWT โดยไม่รู้ว่าข้อมูลใน Payload ไม่ได้ถูกเข้ารหัสลับและมีช่องโหว่หากตรวจไม่รอบคอบ",
    "description": "เว็บถอดรหัสและทดสอบการยืนยันลายเซ็น JWT พร้อมจำลองช่องโหว่ทั่วไปเพื่อเรียนรู้วิธีป้องกัน",
    "goal": "สร้าง Sandbox ที่ถอดรหัส JWT ตรวจลายเซ็น HMAC และสาธิตการบล็อก Token ที่แก้ Payload หรือ alg=none",
    "doneCriteria": "ปฏิเสธ Token ที่ถูกแก้ไข Payload หรือเปลี่ยน Algorithm เป็น none ได้ 100%",
    "nextExtension": "เพิ่มการทดสอบ Asymmetric Key (RS256) และการตรวจสอบค่า exp / nbf / iss",
    "languages": [
      "TypeScript",
      "JavaScript"
    ],
    "skills": [
      "Node.js",
      "JWT",
      "HMAC-SHA256"
    ]
  },
  {
    "id": "sec-03",
    "title": "SecretLeakScanner — สคริปต์สแกนหา API Key และ Token หลุดก่อน Commit ลง Git",
    "category": "python",
    "tracks": [
      "cybersecurity",
      "devops",
      "python"
    ],
    "difficulty": 3,
    "estimatedHours": 10,
    "timeReason": "ต้องผสานการตรวจ Pattern ของ Secret กับค่า Entropy ของสตริงเพื่อลด False Positive และเชื่อม Git pre-commit",
    "problem": "เผลอ push ไฟล์ที่มีรหัสผ่านหรือ API Key ขึ้น GitHub สาธารณะเป็นสาเหตุการถูกเจาะระบบที่พบบ่อยมาก",
    "description": "เครื่องมือสแกนไฟล์ที่กำลังจะ commit ด้วย Regex + Entropy Analysis เพื่อเตือนและบล็อกก่อนหลุด",
    "goal": "สร้าง Pre-commit Scanner ที่ตรวจพบรหัสลับจำลองในโค้ดและแยกความต่างจากข้อความทั่วไปได้",
    "doneCriteria": "ตรวจจับ API Key จำลองก่อน commit ได้จริง และไม่แจ้งเตือนมั่วกับชื่อตัวแปรธรรมดา",
    "nextExtension": "รองรับการสแกนย้อนหลังทั้งประวัติ Git Commit เพื่อเช็กว่าเคยหลุดในอดีตหรือไม่",
    "languages": [
      "Python"
    ],
    "skills": [
      "RegExp",
      "Shannon Entropy",
      "Git Hooks",
      "CLI"
    ]
  },
  {
    "id": "ops-01",
    "title": "MultiServiceDockerLab — จำลองระบบเว็บ + API + ฐานข้อมูลด้วย Docker Compose",
    "category": "web",
    "tracks": [
      "devops",
      "backend",
      "fullstack"
    ],
    "difficulty": 2,
    "estimatedHours": 8,
    "timeReason": "ต้องเขียน Dockerfile แบบ Multi-stage ตั้งค่า Network ระหว่าง Container, Volume เก็บข้อมูล และ Healthcheck",
    "problem": "ปัญหายอดฮิต 'โค้ดรันบนเครื่องฉันได้ แต่พอขึ้นเครื่องอื่นแล้วพัง' เพราะสภาพแวดล้อมไม่ตรงกัน",
    "description": "โปรเจกต์จัดชุด Reverse Proxy (Nginx) + Backend API + MySQL ให้รันพร้อมกันด้วยคำสั่งเดียว",
    "goal": "สร้าง docker-compose.yml ที่ทุกบริการคุยกันผ่าน Internal Network และข้อมูล MySQL ไม่หายเมื่อปิด Container",
    "doneCriteria": "สั่ง docker compose up แล้วใช้งานผ่าน Reverse Proxy ได้ และลบ/สร้าง Container ใหม่ข้อมูลยังอยู่",
    "nextExtension": "ลดขนาด Image ด้วย Multi-stage Build และเพิ่มไฟล์ .env.example พร้อมสคริปต์ตรวจ Health",
    "languages": [
      "SQL"
    ],
    "skills": [
      "Docker",
      "Nginx",
      "Node.js",
      "MySQL",
      "Git"
    ]
  },
  {
    "id": "ops-02",
    "title": "HealthWatchMonitor — ระบบตรวจสุขภาพบริการและแจ้งเตือนเมื่อ API ล่มหรือช้า",
    "category": "python",
    "tracks": [
      "devops",
      "backend",
      "python"
    ],
    "difficulty": 3,
    "estimatedHours": 11,
    "timeReason": "ต้องวนตรวจ Endpoint แบบ Concurrent บันทึก Response Time, Latency Spike และป้องกันการแจ้งเตือนซ้ำถี่เกินไป",
    "problem": "เวลาเซิร์ฟเวอร์หรือหน้าเว็บล่ม ทีมงานมักรู้ช้ากว่าผู้ใช้งานจริง",
    "description": "บริการ Monitor คอยยิงเช็กหลาย URL พร้อมคำนวณ Uptime % และบันทึกช่วงเวลา Down/Recovery",
    "goal": "สร้าง Uptime Monitor ที่เช็กหลายบริการพร้อมกัน บันทึกประวัติ Down/Up และป้องกัน Alert Spam",
    "doneCriteria": "จำลองปิดเซิร์ฟเวอร์แล้วตรวจพบสถานะ Down ทันที และรายงาน Recovery เมื่อกลับมาปกติ",
    "nextExtension": "สร้างหน้า Status Page แสดงกราฟ Latency ย้อนหลัง 24 ชั่วโมง",
    "languages": [
      "Python",
      "Go / Rust"
    ],
    "skills": [
      "Docker",
      "HTTP Status",
      "Logging"
    ]
  },
  {
    "id": "qa-01",
    "title": "APITestSuiteRunner — ชุดทดสอบอัตโนมัติสำหรับตรวจ Schema และ Edge Case ของ API",
    "category": "python",
    "tracks": [
      "qa",
      "backend",
      "python"
    ],
    "difficulty": 2,
    "estimatedHours": 8,
    "timeReason": "ต้องเขียน Test Fixture จำลองข้อมูล ทดสอบทั้ง Happy Path และกรณีส่งข้อมูลผิดรูปแบบหรือเกินขอบเขต",
    "problem": "การเปิด Postman กดเทสด้วยมือทีละเส้นช้าและมักลืมเทสเคสที่เคยผ่านไปแล้วหลังแก้โค้ด",
    "description": "Automated API Test Suite ตรวจ Status Code, โครงสร้าง JSON, และ Boundary Cases พร้อมออกรายงานสรุป",
    "goal": "สร้างชุดทดสอบที่แยกข้อมูล Test ออกเป็น Fixture และตรวจความถูกต้องของ Schema อัตโนมัติ",
    "doneCriteria": "รันคำสั่งเดียวทดสอบได้ครบทั้ง 200, 400, 404 และจับบั๊กเมื่อแอบเปลี่ยนโครงสร้าง JSON ได้",
    "nextExtension": "เชื่อมต่อ GitHub Actions ฟรีเพื่อรัน Test Suite อัตโนมัติทุกครั้งที่ Push โค้ด",
    "languages": [
      "Python"
    ],
    "skills": [
      "pytest",
      "REST API",
      "JSON Schema",
      "Git"
    ]
  },
  {
    "id": "qa-02",
    "title": "E2ECartRegressionLab — ชุดทดสอบ E2E จำลองพฤติกรรมผู้ใช้จริงตั้งแต่ค้นหาถึงชำระเงิน",
    "category": "web",
    "tracks": [
      "qa",
      "frontend",
      "fullstack"
    ],
    "difficulty": 3,
    "estimatedHours": 11,
    "timeReason": "ต้องวางโครงสร้าง Page Object Model จัดการตัวรอแบบไม่ใช้ Sleep ตายตัว และจับภาพหน้าจอเมื่อเทสพัง",
    "problem": "ฟังก์ชันเล็ก ๆ อย่างปุ่มเพิ่มตะกร้าหรือส่วนลดมักพังเงียบ ๆ บนเบราว์เซอร์จริงแม้ Unit Test จะผ่าน",
    "description": "โปรเจกต์ฝึกเขียน End-to-End Test บนเบราว์เซอร์จริงครอบคลุม Flow เพิ่มสินค้า คำนวณคูปอง และตรวจ Responsive",
    "goal": "สร้างชุดทดสอบ E2E ด้วย Playwright ที่ไม่ Flaky และทดสอบทั้งหน้าจอคอมพิวเตอร์กับมือถือ",
    "doneCriteria": "รันทดสอบ Flow หลักผ่านซ้ำ 5 รอบติดโดยไม่ Flaky และบันทึก Trace/Screenshot เมื่อจงใจทำให้พัง",
    "nextExtension": "เพิ่ม Accessibility Audit ตรวจ Label และ Contrast อัตโนมัติในชุดทดสอบ",
    "languages": [
      "TypeScript",
      "JavaScript"
    ],
    "skills": [
      "Playwright",
      "HTML",
      "Git"
    ]
  },
  {
    "id": "ux-01",
    "title": "MicroInteractionShowcase — คลังแอนิเมชัน UI และสถานะ Loading/Empty/Error",
    "category": "web",
    "tracks": [
      "uiux",
      "frontend"
    ],
    "difficulty": 1,
    "estimatedHours": 6,
    "timeReason": "ต้องออกแบบ Micro-interaction ที่ลื่นไหล 60fps เคารพ prefers-reduced-motion และครอบคลุมทุกสถานะของหน้าจอ",
    "problem": "หน้าเว็บส่วนใหญ่ทำแค่ตอนมีข้อมูล แต่ขาด Skeleton Loading, Empty State และ Error State ที่เป็นมิตร",
    "description": "หน้าแสดงต้นแบบ UX ครบ 4 สถานะ (Loading, Empty, Error, Success) พร้อมปุ่มและฟอร์มที่ตอบสนองลื่นตา",
    "goal": "สร้างชุดต้นแบบ UI State ที่ใช้งานจริงได้ รองรับคีย์บอร์ด และลดแอนิเมชันอัตโนมัติสำหรับผู้แพ้การเคลื่อนไหว",
    "doneCriteria": "สลับดูทั้ง 4 สถานะได้ครบ ใช้งานด้วย Tab/Enter ได้ทุกปุ่ม และเคารพ prefers-reduced-motion",
    "nextExtension": "ทำ Token Editor ให้ปรับความโค้งมน ระยะห่าง และความเร็วแอนิเมชันแบบเรียลไทม์",
    "languages": [
      "JavaScript"
    ],
    "skills": [
      "HTML",
      "CSS",
      "CSS Variables",
      "Accessibility"
    ]
  },
  {
    "id": "ux-02",
    "title": "DesignTokenStudio — ระบบจัดการ Design Token และส่งออกเป็น CSS/JSON อัตโนมัติ",
    "category": "web",
    "tracks": [
      "uiux",
      "frontend"
    ],
    "difficulty": 3,
    "estimatedHours": 11,
    "timeReason": "ต้องจัดลำดับชั้น Primitive -> Semantic Tokens (สี, Typography, Spacing) พร้อมพรีวิวธีมหลายชุดทันที",
    "problem": "นักออกแบบและนักพัฒนาใช้ชื่อสีไม่ตรงกัน ทำให้หน้าเว็บหลายหน้ามีสีและระยะห่างเพี้ยนไปคนละทาง",
    "description": "เว็บจัดการ Design System Tokens ที่ปรับค่าสี 8px Grid และ Scale ฟอนต์แล้วส่งออกเป็นไฟล์ CSS Variables",
    "goal": "สร้างเครื่องมือแก้ไข Token แบบ 2 ชั้น (Primitive -> Semantic) พร้อมหน้าพรีวิว UI และปุ่ม Export",
    "doneCriteria": "เปลี่ยนค่า Semantic Token แล้วองค์ประกอบพรีวิวอัปเดตทันที และส่งออกไฟล์ CSS/JSON นำไปใช้ได้จริง",
    "nextExtension": "เพิ่มตัวตรวจ Contrast Ratio เตือนอัตโนมัติเมื่อคู่สีใน Token อ่านยาก",
    "languages": [
      "TypeScript"
    ],
    "skills": [
      "HTML",
      "CSS",
      "CSS Variables",
      "JSON",
      "Git"
    ]
  },
  {
    "id": "mob-04",
    "title": "QuickExpenseAndroid — แอปจดรายจ่ายออฟไลน์บน Android ด้วย Kotlin + Room DB",
    "category": "web",
    "tracks": [
      "mobile",
      "general"
    ],
    "languages": [
      "Kotlin",
      "SQL"
    ],
    "skills": [
      "Android Studio",
      "Room Database",
      "Material Design",
      "Git"
    ],
    "difficulty": 2,
    "estimatedHours": 10,
    "timeReason": "ต้องออกแบบหน้าจอ Jetpack Compose/XML ฐานข้อมูล Room บนเครื่อง และสรุปยอดรายวัน",
    "problem": "ต้องการแอปจดรายจ่ายที่เปิดเร็วบนมือถือ Android และเก็บข้อมูลในเครื่องโดยไม่ต้องต่อเน็ต",
    "description": "แอป Android เนทีฟเขียนด้วย Kotlin สำหรับบันทึกรายจ่ายประจำวันและดูสรุปยอดตามหมวด",
    "goal": "สร้างแอป Android ด้วย Kotlin ที่บันทึก อ่าน และลบรายการผ่าน Room Database ได้สมบูรณ์",
    "doneCriteria": "เพิ่ม/ลบรายการบน Emulator หรือเครื่องจริงได้ และรีสตาร์ทแอปแล้วข้อมูลยังคงอยู่ครบ",
    "nextExtension": "เพิ่มวิดเจ็ตหน้าจอโฮมสำหรับกดบันทึกรายจ่ายด่วนใน 1 แตะ"
  },
  {
    "id": "mob-05",
    "title": "FocusTimerSwift — แอปจับเวลาโฟกัสสำหรับ iPhone / Mac ด้วย SwiftUI",
    "category": "web",
    "tracks": [
      "mobile",
      "uiux"
    ],
    "languages": [
      "Swift"
    ],
    "skills": [
      "SwiftUI",
      "Xcode",
      "UserNotifications",
      "Git"
    ],
    "difficulty": 2,
    "estimatedHours": 9,
    "timeReason": "ต้องออกแบบหน้าปัดนับถอยหลังใน SwiftUI, จัดการ Timer เบื้องหลัง และแจ้งเตือนเมื่อครบเวลา",
    "problem": "ต้องการแอปจับเวลาที่เรียบง่ายกลมกลืนกับระบบ iOS/macOS และแจ้งเตือนเมื่อหมดรอบ",
    "description": "แอปเนทีฟสาย Apple พัฒนาด้วย SwiftUI สำหรับจับเวลาฝึกทักษะพร้อมบันทึกประวัติรายวัน",
    "goal": "สร้างแอป SwiftUI ที่มีวงแหวนนับถอยหลัง แจ้งเตือน Local Notification และบันทึกสถิติลง UserDefaults",
    "doneCriteria": "จับเวลาครบ 1 รอบมีแจ้งเตือนขึ้นจริง และสลับดูประวัติการฝึกย้อนหลังได้",
    "nextExtension": "รองรับ Live Activity บน Lock Screen ของ iPhone"
  },
  {
    "id": "be-09",
    "title": "PHPCustomerPortal — ระบบแจ้งซ่อมและติดตามสถานะงานด้วย PHP + MySQL",
    "category": "web",
    "tracks": [
      "backend",
      "fullstack"
    ],
    "languages": [
      "PHP",
      "SQL"
    ],
    "skills": [
      "HTML",
      "CSS",
      "MySQL",
      "PDO Prepared Statements",
      "Git"
    ],
    "difficulty": 2,
    "estimatedHours": 9,
    "timeReason": "ต้องสร้างฟอร์มรับแจ้งงาน ระบบค้นหาสถานะด้วยเลข Ticket และป้องกัน SQL Injection ด้วย PDO",
    "problem": "ร้านหรือทีมขนาดเล็กมักรับแจ้งปัญหาผ่านแชตทำให้ตกหล่นและเช็กสถานะย้อนหลังไม่ได้",
    "description": "เว็บระบบออกรหัส Ticket แจ้งซ่อม ติดตามสถานะ (รอตรวจ/กำลังทำ/เสร็จสิ้น) ด้วย PHP + MySQL",
    "goal": "สร้างระบบ Ticket Flow ที่ใช้ PDO Prepared Statements ปลอดภัยและอัปเดตสถานะได้ครบวงจร",
    "doneCriteria": "สร้าง Ticket ใหม่ได้ ค้นหาด้วยรหัส Ticket เจอ และป้องกัน SQL Injection ทุกจุด",
    "nextExtension": "เพิ่มระบบแนบรูปอาการเสียและแจ้งเตือนเมื่อสถานะเปลี่ยน"
  },
  {
    "id": "sys-01",
    "title": "FastTextGrepCPP — เครื่องมือค้นหาข้อความในไฟล์ขนาดใหญ่ความเร็วสูงด้วย C / C++",
    "category": "python",
    "tracks": [
      "backend",
      "devops",
      "general"
    ],
    "languages": [
      "C / C++"
    ],
    "skills": [
      "File I/O",
      "Memory Buffer",
      "CLI",
      "Algorithms",
      "Git"
    ],
    "difficulty": 3,
    "estimatedHours": 12,
    "timeReason": "ต้องจัดการ Buffer อ่านไฟล์ทีละก้อนไม่ให้กินแรม และเขียนลูปค้นหาสตริงให้ทำงานเร็วกับไฟล์ระดับร้อย MB",
    "problem": "โปรแกรมเปิดไฟล์ทั่วไปมักค้างเมื่อต้องการค้นหาข้อความในไฟล์ Log ขนาดหลายร้อยเมกะไบต์",
    "description": "เครื่องมือ Command Line ภาษา C/C++ ที่สแกนหาคำค้นและพิมพ์เลขบรรทัดได้อย่างรวดเร็ว",
    "goal": "สร้าง CLI ค้นหาข้อความแบบ Case-insensitive ที่สแกนไฟล์ขนาดใหญ่โดยใช้หน่วยความจำต่ำ",
    "doneCriteria": "ค้นหาคำในไฟล์ขนาด 100MB+ ได้ภายในไม่กี่วินาทีพร้อมแสดงเลขบรรทัดแม่นยำ",
    "nextExtension": "รองรับการสแกนหลายไฟล์พร้อมกันด้วย Multithreading (std::thread)"
  },
  {
    "id": "sys-02",
    "title": "JavaInventoryCLI — ระบบคลังสินค้าและโครงสร้าง OOP ครบวงจรด้วย Java",
    "category": "web",
    "tracks": [
      "backend",
      "qa"
    ],
    "languages": [
      "Java",
      "SQL"
    ],
    "skills": [
      "OOP Architecture",
      "JUnit",
      "JDBC",
      "Git"
    ],
    "difficulty": 2,
    "estimatedHours": 9,
    "timeReason": "ต้องออกแบบ Class/Interface แยกชั้น Service กับ Repository และเขียน Unit Test ด้วย JUnit",
    "problem": "โค้ดจัดการธุรกิจที่เขียนรวมกันไฟล์เดียวทำให้ขยายฟีเจอร์ยากและทดสอบแยกส่วนไม่ได้",
    "description": "แอปจัดการสต็อกสินค้าภาษา Java ที่ออกแบบตามหลัก OOP + JDBC และมีชุดเทส JUnit",
    "goal": "สร้างระบบสินค้าที่มี Repository/Service Pattern ชัดเจนและรัน JUnit ตรวจความถูกต้องได้",
    "doneCriteria": "เพิ่ม/เบิกสต็อกผ่าน Service ได้ถูกต้อง และ JUnit ผ่านครบทุกเคสสำคัญ",
    "nextExtension": "ครอบด้วย REST Controller (Spring Boot) เพื่อเปิดใช้งานผ่าน HTTP API"
  }
];
