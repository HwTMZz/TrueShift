# TrueShift

เว็บแอปต้นแบบ "AI จัดสมดุล เรียน-งาน-เงิน" สำหรับนักศึกษา ไม่ต้องติดตั้งหรือ build อะไร
**เปิด `index.html` ด้วยการดับเบิลคลิกได้เลย** (ต้องต่ออินเทอร์เน็ตเพื่อโหลด Tailwind, pdf.js และฟอนต์จาก CDN)

## โครงสร้างโฟลเดอร์

```
index.html              โครงหน้าเว็บ (HTML ล้วน แบ่งส่วนด้วยคอมเมนต์: Profile / Job Search / Life Planner / Modals)
css/
  base.css              พื้นฐาน: body, scrollbar, animation
  navigation.css        header และเมนูนำทาง
  components.css        ส่วนประกอบใช้ซ้ำ: ปุ่ม ฟอร์ม การ์ด modal
  profile.css           ส่วนหัวโปรไฟล์: ปก รูปโปรไฟล์
  sections.css          สไตล์เฉพาะแต่ละหน้า
  responsive.css        กฎตามขนาดหน้าจอ
  theme-v3.css          ธีมสีใหม่ (#0088FF) โหลดหลังสุดเพื่อทับไฟล์ก่อนหน้า
js/
  tailwind-config.js    ฟอนต์และสีของ Tailwind
  config.js             API key ของ Gemini และตั้งค่า pdf.js
  data/                 ข้อมูลตัวอย่าง: majors, skills, jobs (14 งาน), schedule
  state.js              state ของแอปและ UI
  calc.js               ตรรกะคำนวณ: พลังงาน ชั่วโมงปลอดภัย รายได้ GPA คะแนน Match
  render/               ฟังก์ชันวาดหน้าจอ: core, profile, life-planner, jobs, simulation, portfolio
  profile-edit.js       หน้าต่างแก้ไขโปรไฟล์
  services.js           บริการที่ประกาศ
  history.js            ประวัติงาน
  navigation.js         สลับแท็บ แท็บย่อย ตัวกรองงาน เมนูข้าง
  life-planner-actions.js  ตารางเรียน เป้าหมาย สถานการณ์ช่วงสอบ
  skills.js             เพิ่ม/เลือก/ขยายทักษะ
  portfolio-upload.js   อัปโหลดและดูไฟล์ผลงาน
  modal-risk.js         หน้าต่างประเมินความเสี่ยงก่อนรับงาน
  modal-negotiate.js    หน้าต่างต่อรองค่าจ้าง
  ai-and-export.js      วิเคราะห์ด้วย AI, คัดลอกสรุปใส่ Resume, เรียก Gemini
  utils.js              modal, toast, คัดลอกข้อความ
  main.js               จุดเริ่มต้น (ต้องโหลดเป็นไฟล์สุดท้าย)
```

## ข้อควรรู้

- **ลำดับ `<script>` ใน `index.html` สำคัญ** ทุกไฟล์ใช้ตัวแปร/ฟังก์ชันร่วมกันแบบ global (ไม่ใช่ ES Modules) จึงดับเบิลคลิกเปิดได้ ถ้าเพิ่มไฟล์ใหม่ให้วางก่อน `main.js`
- **ลำดับ CSS สำคัญ** ไฟล์ท้าย ๆ ทับไฟล์ก่อนหน้า และลิงก์ CSS ส่วนใหญ่อยู่ใน `<body>` โดยตั้งใจ เพื่อให้ทับสไตล์ของ Tailwind CDN ได้
- ใส่ Gemini API key ที่ `js/config.js` (ตัวแปร `apiKey`) ถ้าเว้นว่างระบบจะใช้ข้อความสำรองแทน AI
- ข้อมูลทั้งหมดเป็นข้อมูลตัวอย่างและเก็บในหน่วยความจำของหน้าเว็บ ไม่มีฐานข้อมูล
