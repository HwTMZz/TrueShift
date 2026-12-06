// Data: majors and future careers
// 1. ข้อมูลสายการเรียนและอาชีพแห่งอนาคต
const MAJORS = {
  it: {
    name: "วิทยาการคอมพิวเตอร์ / IT",
    subjects: ["Data Structures & Algo", "Database Systems", "Web Programming", "Probability & Stats"],
    defaultSkills: ["เขียนโค้ด Python/JS", "วิเคราะห์ข้อมูล", "ใช้ AI ช่วยทำงาน", "แก้ปัญหาเฉพาะหน้า"],
    futureJobs: [
      { title: "AI Automation Specialist", demand: "+45%", salary: "฿35k - ฿65k" },
      { title: "Junior Data & BI Analyst", demand: "+32%", salary: "฿30k - ฿50k" },
      { title: "No-Code Product Builder", demand: "+38%", salary: "฿28k - ฿48k" }
    ]
  },
  comm: {
    name: "นิเทศศาสตร์ / การตลาดดิจิทัล",
    subjects: ["Digital Storytelling", "Consumer Behavior", "Media Production", "Brand Strategy"],
    defaultSkills: ["ตัดต่อวิดีโอสั้น/Reels", "เขียนคอนเทนต์", "ใช้ AI ช่วยทำงาน", "สื่อสารและนำเสนอ"],
    futureJobs: [
      { title: "AI Content Strategist", demand: "+40%", salary: "฿28k - ฿55k" },
      { title: "Short-Form Commerce Producer", demand: "+35%", salary: "฿25k - ฿48k" },
      { title: "Creator & Community Manager", demand: "+28%", salary: "฿26k - ฿45k" }
    ]
  },
  biz: {
    name: "บริหารธุรกิจ / การเงิน / บัญชี",
    subjects: ["Financial Accounting", "Business Analytics", "Marketing Management", "Corporate Finance"],
    defaultSkills: ["Excel / Google Sheets", "วิเคราะห์ข้อมูล", "ทำบัญชีเบื้องต้น", "สื่อสารและนำเสนอ"],
    futureJobs: [
      { title: "FinTech & Business Analyst", demand: "+36%", salary: "฿30k - ฿55k" },
      { title: "E-Commerce Growth Ops", demand: "+42%", salary: "฿28k - ฿50k" },
      { title: "ESG Data Coordinator", demand: "+30%", salary: "฿27k - ฿45k" }
    ]
  },
  edu: {
    name: "ศึกษาศาสตร์ / ภาษา / มนุษยศาสตร์",
    subjects: ["Educational Psychology", "English Communication", "Curriculum Design", "Assessment"],
    defaultSkills: ["สอนพิเศษ / ติวหนังสือ", "ภาษาอังกฤษ / แปลภาษา", "สื่อสารและนำเสนอ", "เขียนคอนเทนต์"],
    futureJobs: [
      { title: "Learning Experience Designer", demand: "+34%", salary: "฿28k - ฿50k" },
      { title: "AI Language & Localization", demand: "+30%", salary: "฿26k - ฿48k" },
      { title: "Corporate EdTech Trainer", demand: "+25%", salary: "฿30k - ฿52k" }
    ]
  },
  design: {
    name: "ศิลปกรรม / ออกแบบ / ครีเอทีฟ",
    subjects: ["Visual Communication", "UI/UX Principles", "Typography & Layout", "Design Studio"],
    defaultSkills: ["ออกแบบกราฟิก Canva/Figma", "ถ่ายภาพ / แต่งรูป", "ตัดต่อวิดีโอสั้น/Reels", "ใช้ AI ช่วยทำงาน"],
    futureJobs: [
      { title: "UX/UI & AI Designer", demand: "+44%", salary: "฿32k - ฿60k" },
      { title: "Creative Technologist", demand: "+35%", salary: "฿30k - ฿55k" },
      { title: "Motion & Brand Designer", demand: "+29%", salary: "฿28k - ฿48k" }
    ]
  },
  eng: {
    name: "วิศวกรรมศาสตร์ / วิทยาศาสตร์",
    subjects: ["Engineering Calculus", "Physics & Lab", "Systems Modeling", "Applied Programming"],
    defaultSkills: ["วิเคราะห์ข้อมูล", "เขียนโค้ด Python/JS", "สอนพิเศษ / ติวหนังสือ", "แก้ปัญหาเฉพาะหน้า"],
    futureJobs: [
      { title: "Smart IoT & Automation", demand: "+40%", salary: "฿35k - ฿62k" },
      { title: "Green Energy Analyst", demand: "+37%", salary: "฿32k - ฿55k" },
      { title: "Technical Product Specialist", demand: "+30%", salary: "฿30k - ฿52k" }
    ]
  }
};
