// Rendering: life planner (schedule, goals, AI recommendation)
function renderLifePlanner(m) {
  document.getElementById("gpa-plan-badge").textContent = `เป้าหมาย ${state.targetGPA.toFixed(2)}`;
  document.getElementById("label-sleep").textContent = `${state.sleepHours} ชม./คืน`;
  document.getElementById("stat-study-hours").textContent = `${m.studyHours} ชม.`;
  document.getElementById("stat-free-hours").textContent = `≤ ${m.safeWorkHours} ชม.`;
  document.getElementById("stat-recommended-load").textContent = m.recommendedLoad;
  ["normal", "project", "exam"].forEach(p => {
    const btn = document.getElementById(`phase-${p}`);
    btn.className = state.academicPhase === p
      ? "min-h-[42px] rounded-xl text-sm font-semibold border bg-slate-900 text-white border-slate-900 transition-colors"
      : "min-h-[42px] rounded-xl text-sm font-medium border bg-white text-slate-600 border-slate-200 hover:border-slate-400 transition-colors";
  });
  document.getElementById("schedule-grid").innerHTML = DAYS.map(day => {
    const dayInfo = DAY_LABELS[day];
    const cells = TIME_SLOTS.map(slot => {
      const key = `${day}_${slot.id}`;
      const hasClass = !!state.schedule[key];
      return `<td><button onclick="toggleScheduleSlot('${key}')" class="w-full min-h-[42px] px-2 rounded-xl text-xs sm:text-sm font-medium transition-colors ${hasClass ? "bg-slate-800 text-white hover:bg-slate-700" : "bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100"}">${hasClass ? "มีเรียน" : "ว่าง"}</button></td>`;
    }).join("");
    return `<tr><td class="text-left pl-2 py-1 whitespace-nowrap"><span class="text-sm font-semibold ${dayInfo.isWeekend ? "text-sky-600" : "text-slate-700"}">${dayInfo.full}</span></td>${cells}</tr>`;
  }).join("");
  const summaryEl = document.getElementById("ai-profile-summary");
  if (!summaryEl.dataset.customAi) {
    const gapIncome = Math.max(0, state.targetIncome - m.monthlyIncome);
    summaryEl.innerHTML = `จากตารางเรียน <strong>${m.studyHours} ชม./สัปดาห์</strong> และพลังงานคงเหลือ <strong>${m.energy}%</strong> คุณรับงานได้อย่างเหมาะสมไม่เกิน <strong>${m.safeWorkHours} ชม./สัปดาห์</strong> ขณะนี้แนะนำ <strong>${m.recommendedLoad}</strong> ${gapIncome > 0 ? `และยังมีรายได้ที่ต้องเพิ่มอีกประมาณ <strong>฿${gapIncome.toLocaleString()}/เดือน</strong> เพื่อให้ถึงเป้าหมาย` : "โดยรายได้ถึงเป้าหมายที่ตั้งไว้แล้ว"} ทั้งนี้ควรติดตาม GPA เป้าหมาย <strong>${state.targetGPA.toFixed(2)}</strong> ควบคู่กัน`;
  }
  ["schedule", "simulation"].forEach(key => {
    document.getElementById(`life-subpage-${key}`).classList.toggle("hidden", activeLifeSubpage !== key);
    document.getElementById(`life-tab-btn-${key}`).classList.toggle("active", activeLifeSubpage === key);
  });
}
