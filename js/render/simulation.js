// Rendering: semester simulation and careers
function renderSemesterSimulation(m) {
  document.getElementById("sim-gpa-after").textContent = m.projectedGPA.toFixed(2);
  const diffEl = document.getElementById("sim-gpa-diff");
  diffEl.textContent = `${m.gpaDiff >= 0 ? "+" : ""}${m.gpaDiff.toFixed(2)}`;
  diffEl.className = `text-[11px] font-bold px-2 py-0.5 rounded-full ${
        m.gpaDiff < -0.15 ? "bg-rose-100 text-rose-700" : m.gpaDiff < 0 ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"
      }`;

  const vsTarget = document.getElementById("sim-gpa-vs-target");
  if (m.projectedGPA >= state.targetGPA) {
    vsTarget.textContent = `✓ ถึงเป้าหมายที่ตั้งไว้ (${state.targetGPA.toFixed(2)})`;
    vsTarget.className = "text-[11px] font-semibold text-emerald-600";
  } else {
    vsTarget.textContent = `ต่ำกว่าเป้าหมาย (${state.targetGPA.toFixed(2)}) อยู่ ${(state.targetGPA - m.projectedGPA).toFixed(2)}`;
    vsTarget.className = "text-[11px] font-medium text-amber-600";
  }

  document.getElementById("sim-monthly-income").textContent = `฿${m.monthlyIncome.toLocaleString()}`;
  const incomePct = Math.min(100, Math.round((m.monthlyIncome / Math.max(1, state.targetIncome)) * 100));
  document.getElementById("sim-income-bar").style.width = `${incomePct}%`;
  document.getElementById("sim-term-income-label").textContent = `ครบเทอม 16 สัปดาห์: ฿${m.termIncome.toLocaleString()} (${incomePct}% ของเป้า)`;

  document.getElementById("sim-total-hours").textContent = `${m.workHours} ชม.`;
  const workStatus = document.getElementById("sim-workload-status");
  if (m.workHours === 0) {
    workStatus.textContent = "ยังไม่ได้รับงาน";
    workStatus.className = "text-[11px] text-slate-400";
  } else if (m.workHours <= m.safeWorkHours) {
    workStatus.textContent = `ปลอดภัย (เกณฑ์ ≤ ${m.safeWorkHours} ชม.)`;
    workStatus.className = "text-[11px] font-semibold text-emerald-600";
  } else {
    workStatus.textContent = `เกินเกณฑ์ +${m.workHours - m.safeWorkHours} ชม.`;
    workStatus.className = "text-[11px] font-semibold text-rose-600";
  }

  document.getElementById("sim-burnout-score").textContent = `${m.burnout}%`;
  const bBar = document.getElementById("sim-burnout-bar");
  bBar.style.width = `${m.burnout}%`;
  bBar.className = `h-full rounded-full transition-colors duration-500 ${m.burnout >= 65 ? "bg-rose-500" : m.burnout >= 45 ? "bg-amber-500" : "bg-cyan-500"}`;

  const verdictBadge = document.getElementById("sim-verdict-badge");
  if (m.gpaDiff <= -0.15) {
    verdictBadge.textContent = "เสี่ยงเกรดตก ควรลดงาน";
    verdictBadge.className = "text-xs font-semibold px-3 py-1 rounded-full bg-rose-100 text-rose-700";
  } else if (m.gpaDiff < 0) {
    verdictBadge.textContent = "เกรดลดเล็กน้อย";
    verdictBadge.className = "text-xs font-semibold px-3 py-1 rounded-full bg-amber-100 text-amber-700";
  } else {
    verdictBadge.textContent = "เกรดปลอดภัย";
    verdictBadge.className = "text-xs font-semibold px-3 py-1 rounded-full bg-emerald-100 text-emerald-700";
  }

  const toLetter = (v) => v >= 3.75 ? "A" : v >= 3.35 ? "B+" : v >= 2.85 ? "B" : v >= 2.35 ? "C+" : "C";
  document.getElementById("subject-impact-list").innerHTML = MAJORS[state.major].subjects.map((subj, idx) => {
    const base = Math.min(4.0, Math.max(2.0, state.gpa + (idx % 2 === 0 ? 0.15 : -0.1)));
    const after = Math.min(4.0, Math.max(1.5, +(base + m.gpaDiff * (idx < 2 ? 1.2 : 0.85)).toFixed(2)));
    const dropped = after < base - 0.08;
    return `
          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-xs">
              <span class="font-medium text-slate-700">${subj}</span>
              <span class="font-bold ${dropped ? "text-rose-600" : "text-emerald-600"}">${toLetter(base)} → ${toLetter(after)} (${after.toFixed(2)})</span>
            </div>
            <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div class="h-full rounded-full ${dropped ? "bg-rose-500" : "bg-cyan-500"}" style="width: ${Math.round((after / 4) * 100)}%"></div>
            </div>
          </div>
        `;
  }).join("");

  const lightJobs = JOBS_CATALOG.filter(j => j.intensity === "light" && !state.appliedJobIds.includes(j.id))
    .sort((a, b) => getJobMatchInfo(b, m).score - getJobMatchInfo(a, m).score).slice(0, 2);

  document.getElementById("lighter-jobs-list").innerHTML = lightJobs.map(j => `
        <div class="bg-slate-50 rounded-2xl p-4 border border-slate-200/70 flex flex-col justify-between gap-3">
          <div>
            <div class="flex items-center justify-between text-[11px]">
              <span class="font-semibold text-emerald-700">งานเบา ${j.hoursPerWeek} ชม.</span>
              <span class="font-bold text-slate-700">฿${j.hourlyRate}/ชม.</span>
            </div>
            <div class="font-bold text-xs sm:text-sm text-slate-900 mt-1">${j.title}</div>
          </div>
          <button onclick="switchToLighterJob('${j.id}')" class="w-full py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors">
            สลับมารับงานนี้แทน
          </button>
        </div>
      `).join("");

  document.getElementById("future-jobs-container").innerHTML = MAJORS[state.major].futureJobs.map(fj => `
        <div class="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
          <div>
            <div class="font-bold text-xs sm:text-sm text-slate-900">${fj.title}</div>
            <div class="text-[11px] text-slate-500 mt-0.5">เงินเดือนเริ่ม ${fj.salary}</div>
          </div>
          <span class="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700">${fj.demand}</span>
        </div>
      `).join("");
}
