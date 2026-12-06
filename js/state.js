// Application state and UI state
// 4. สถานะของแอป (Application State)
const state = {
  name: "น้องนนท์",
  year: "2",
  major: "it",
  gpa: 3.45,
  targetGPA: 3.50,
  targetIncome: 6000,
  sleepHours: 7,
  academicPhase: "normal",
  selectedSkills: ["เขียนโค้ด Python/JS", "วิเคราะห์ข้อมูล", "ใช้ AI ช่วยทำงาน", "แก้ปัญหาเฉพาะหน้า"],
  customSkills: [],
  schedule: {
    mon_am: true,  tue_am: true,  wed_am: false, thu_am: true,  fri_am: true,  sat_am: false, sun_am: false,
    mon_pm: true,  tue_pm: false, wed_pm: true,  thu_pm: true,  fri_pm: false, sat_pm: false, sun_pm: false,
    mon_eve: false, tue_eve: false, wed_eve: false, thu_eve: false, fri_eve: false, sat_eve: false, sun_eve: false
  },
  appliedJobIds: [],
  pendingJobId: null,
  negotiateJobId: null,
  uploadedWorks: [
    {
      id: "w_sample",
      title: "ตัวอย่าง: เว็บไซต์แนะนำชมรมมหาลัย",
      category: "Tech & Coding",
      desc: "ออกแบบหน้าเว็บและระบบลงทะเบียนสมาชิกใหม่ด้วย HTML/Tailwind",
      link: "",
      fileName: "club-showcase.png",
      fileType: "image",
      fileUrl: "https://placehold.co/600x340/E0F2FE/0369A1?text=Portfolio+Sample",
      previewUrl: "https://placehold.co/600x340/E0F2FE/0369A1?text=Portfolio+Sample"
    }
  ],
  pendingUploadFile: null,
  userId: "@trueshift_user",
  mainJob: "นักศึกษา · Freelance",
  university: "มหาวิทยาลัยของคุณ",
  followers: 0,
  profileAvatarUrl: "",
  profileCoverUrl: "",
  services: [],
  completedJobIds: [],
  serviceContactId: null
};

// UI state for the redesigned navigation and nested pages.
let activeTab = "profile";
let activeJobsView = "discover";
let activeProfileSubpage = "portfolio";
let activeLifeSubpage = "schedule";
let pendingAvatarUrl = "";
let pendingCoverUrl = "";
