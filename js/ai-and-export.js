// AI profile analysis, Resume summary export, Gemini API call
// 8. AI Analysis & Portfolio Export
async function runAIProfileAnalysis() {
  const m = calculateMetrics();
  const btn = document.getElementById("btn-ai-analyze");
  const summaryEl = document.getElementById("ai-profile-summary");
  btn.textContent = "กำลังวิเคราะห์...";
  btn.disabled = true;

  const majorName = MAJORS[state.major]?.name || "";
  const aiText = await callGeminiAPI(
    "คุณคือ TrueShift AI ที่ปรึกษาจัดสมดุลเรียน-งาน-เงินของนิสิตไทย ตอบกระชับ 2-3 ประโยค อบอุ่น เข้าใจง่าย เน้นปกป้องเกรด",
    `นิสิตชื่อ ${state.name} ปี ${state.year} สาขา ${majorName} GPA ปัจจุบัน ${state.gpa} เป้าหมาย GPA ${state.targetGPA} เป้ารายได้ ${state.targetIncome} บ./ด. เรียน ${m.studyHours} ชม./สัปดาห์ ทำงานปลอดภัยไม่เกิน ${m.safeWorkHours} ชม./สัปดาห์ พลังงานคงเหลือ ${m.energy}% ทักษะ: ${state.selectedSkills.join(", ")}`
  );

  if (aiText) {
    summaryEl.textContent = aiText.trim();
  } else {
    const gapIncome = Math.max(0, state.targetIncome - m.monthlyIncome);
    summaryEl.innerHTML = `จากตารางเรียน <strong>${m.studyHours} ชม./สัปดาห์</strong> และพลังงาน <strong>${m.energy}%</strong> คุณรับงานได้ปลอดภัยไม่เกิน <strong>${m.safeWorkHours} ชม./สัปดาห์</strong> แนะนำเลือกงานสาย <strong>${majorName}</strong> ที่ทำออนไลน์ช่วงเย็นหรือเสาร์-อาทิตย์ ${gapIncome > 0 ? `เพื่อเก็บเพิ่มอีก <strong>฿${gapIncome.toLocaleString()}/ด.</strong> ให้ถึงเป้า` : `ซึ่งตอนนี้รายได้ถึงเป้าหมายแล้ว`} โดยไม่กระทบเป้า GPA <strong>${state.targetGPA.toFixed(2)}</strong>`;
  }
  summaryEl.dataset.customAi = "true";
  btn.textContent = "วิเคราะห์ใหม่";
  btn.disabled = false;
  showToast("อัปเดตผลวิเคราะห์จาก AI แล้ว");
}

function copyPortfolioSummary() {
  const m = calculateMetrics();
  const majorName = MAJORS[state.major]?.name || "";
  const skillsText = state.selectedSkills.join(", ") || "-";
  const worksText = state.uploadedWorks.length > 0
    ? state.uploadedWorks.map((w, i) => `${i + 1}. ${w.title} (${w.category})${w.link ? " - " + w.link : ""}`).join("\n")
    : "- ยังไม่มีผลงานที่อัปโหลด";
  const badgesText = m.appliedJobs.length > 0
    ? m.appliedJobs.map(j => `• ${j.badge.name} (${j.company} · ${j.hoursPerWeek * 16} ชม./เทอม)`).join("\n")
    : "- อยู่ระหว่างสะสมประสบการณ์";

  const fullSummary = [
    `=== TRUESHIFT STUDENT PORTFOLIO ===`,
    `ชื่อ: ${state.name} | ชั้นปีที่ ${state.year} | สาขา: ${majorName}`,
    `GPA ปัจจุบัน: ${state.gpa.toFixed(2)} (เป้าหมาย: ${state.targetGPA.toFixed(2)})`,
    ``,
    `[ทักษะและความสามารถ]`,
    skillsText,
    ``,
    `[ผลงานและโปรเจกต์]`,
    worksText,
    ``,
    `[Verified Skill Badges]`,
    badgesText
  ].join("\n");

  copyToClipboard(fullSummary, "คัดลอกสรุปพอร์ตโฟลิโอใส่ Resume แล้ว!");
}

async function callGeminiAPI(systemPrompt, userPrompt) {
  if (!apiKey) return null;
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;
  const payload = {
    contents: [{ parts: [{ text: userPrompt }] }],
    systemInstruction: { parts: [{ text: systemPrompt }] }
  };

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!response.ok) return null;
    const data = await response.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text || null;
  } catch (err) {
    return null;
  }
}
