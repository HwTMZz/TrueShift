// Job risk modal: apply, cancel, switch to a lighter job
// Modal เตือนความเสี่ยงเกรด
function openRiskModal(jobId) {
  const job = JOBS_CATALOG.find(j => j.id === jobId);
  if (!job) return;
  state.pendingJobId = jobId;
  const m = calculateMetrics();
  const info = getJobMatchInfo(job, m);
  const title = document.getElementById("modal-risk-title");
  const confirmBtn = document.getElementById("modal-risk-confirm-btn");
  const matchBadge = document.getElementById("modal-risk-match");
  const intensityBadge = document.getElementById("modal-risk-intensity");

  matchBadge.textContent = `Match ${info.score}%`;
  intensityBadge.textContent = job.intensity === "light" ? "งานระดับเบา" : job.intensity === "medium" ? "งานระดับกลาง" : "งานระดับหนัก";
  document.getElementById("modal-risk-job-info").innerHTML = `
        <div class="text-lg sm:text-xl font-bold text-slate-900 leading-snug">${job.title}</div>
        <div class="text-sm text-slate-500 mt-1">${job.company}</div>
        <div class="mt-4"><span class="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">฿${job.hourlyRate}</span><span class="text-sm font-semibold text-slate-700 ml-1">บาท/ชม.</span></div>
        <div class="mt-3 pt-3 border-t border-slate-300 space-y-2 text-sm text-slate-700"><div><strong>วันและเวลาทำงาน:</strong> ${job.scheduleText}</div><div><strong>กำหนดส่ง:</strong> ${job.deadlineText}</div><div class="text-xs text-slate-500">${job.hoursPerWeek} ชั่วโมง/สัปดาห์ · รายได้ประมาณ ฿${(job.hoursPerWeek * job.hourlyRate * 4).toLocaleString()}/เดือน</div></div>`;

  const warnings = [];
  if (info.conflicts.length > 0) warnings.push(`เวลางานชนกับตารางเรียน ${info.conflicts.length} ช่วงเวลา`);
  if (info.wouldTotalHours > m.safeWorkHours) warnings.push(`ชั่วโมงงานรวมจะเป็น ${info.wouldTotalHours} ชม./สัปดาห์ (เกณฑ์แนะนำไม่เกิน ${m.safeWorkHours} ชม.)`);
  if (state.academicPhase === "exam") warnings.push("ขณะนี้อยู่ในช่วงใกล้สอบ ควรระวังการรับงานเพิ่ม");

  if (info.riskLevel === "high") {
    title.textContent = "มีความเสี่ยงต่อเวลาเรียน";
    title.className = "text-lg sm:text-xl font-bold text-rose-700";
    confirmBtn.className = "btn-primary !bg-rose-600 hover:!bg-rose-700";
    document.getElementById("modal-risk-analysis").innerHTML = `<div class="rounded-2xl bg-rose-50 border border-rose-100 p-4 text-sm text-rose-800"><strong>ควรพิจารณาก่อนรับงาน</strong><ul class="list-disc pl-5 mt-2 space-y-1">${warnings.map(w => `<li>${w}</li>`).join("")}</ul></div><p class="text-xs text-slate-400">ระบบแจ้งเตือนเพื่อประกอบการตัดสินใจ คุณยังสามารถเลือกดำเนินการต่อได้</p>`;
  } else if (info.riskLevel === "caution") {
    title.textContent = "ควรจัดเวลาเพิ่มเติม";
    title.className = "text-lg sm:text-xl font-bold text-amber-700";
    confirmBtn.className = "btn-primary !bg-sky-600";
    document.getElementById("modal-risk-analysis").innerHTML = `<div class="rounded-2xl bg-amber-50 border border-amber-100 p-4 text-sm text-amber-800"><strong>รับงานนี้ได้ แต่ควรระวัง</strong><ul class="list-disc pl-5 mt-2 space-y-1">${(warnings.length ? warnings : ["ภาระงานเริ่มใกล้เกณฑ์สูงสุดที่แนะนำ"]).map(w => `<li>${w}</li>`).join("")}</ul></div>`;
  } else {
    title.textContent = "ปลอดภัย เหมาะกับตารางของคุณ";
    title.className = "text-lg sm:text-xl font-bold text-slate-900";
    confirmBtn.className = "btn-primary";
    document.getElementById("modal-risk-analysis").innerHTML = `<div class="rounded-2xl bg-emerald-50 border border-emerald-100 p-4 text-sm text-emerald-800"><strong>งานนี้เข้ากับตารางชีวิตของคุณ</strong><p class="mt-1">ไม่พบช่วงเวลาชนกับตารางเรียน และชั่วโมงงานรวม ${info.wouldTotalHours} ชม./สัปดาห์ อยู่ในเกณฑ์ที่แนะนำ</p></div>`;
  }
  openModal("modal-risk");
}


function confirmApplyJob() {
  if (state.pendingJobId && !state.appliedJobIds.includes(state.pendingJobId)) {
    state.appliedJobIds.push(state.pendingJobId);
    const job = JOBS_CATALOG.find(j => j.id === state.pendingJobId);
    showToast(`สมัครงาน "${job?.title}" สำเร็จ!`);
  }
  state.pendingJobId = null;
  closeModal("modal-risk");
  renderAll();
}

function removeAppliedJob(jobId) {
  state.appliedJobIds = state.appliedJobIds.filter(id => id !== jobId);
  state.completedJobIds = state.completedJobIds.filter(id => id !== jobId);
  renderAll();
  showToast("ยกเลิกงานเรียบร้อยแล้ว");
}

function switchToLighterJob(lightJobId) {
  state.appliedJobIds = [lightJobId];
  state.completedJobIds = state.completedJobIds.filter(id => id === lightJobId);
  const job = JOBS_CATALOG.find(j => j.id === lightJobId);
  renderAll();
  showToast(`สลับไปรับงานเบา "${job?.title}" แล้ว`);
}
