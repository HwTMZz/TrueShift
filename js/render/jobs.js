// Rendering: job cards and filters
function renderJobs(metricsParam) {
  const m = metricsParam || calculateMetrics();
  const searchText = (document.getElementById("search-job")?.value || "").trim().toLowerCase();
  const intensityFilter = document.getElementById("filter-intensity")?.value || "all";
  const typeFilter = document.getElementById("filter-type")?.value || "all";

  const banner = document.getElementById("applied-jobs-banner");
  if (m.appliedJobs.length > 0) {
    banner.classList.remove("hidden");
    document.getElementById("applied-jobs-summary").textContent = `คุณรับงานอยู่ ${m.appliedJobs.length} งาน · รวม ${m.workHours} ชม./สัปดาห์ · รายได้ประมาณ ฿${m.monthlyIncome.toLocaleString()}/เดือน`;
  } else banner.classList.add("hidden");

  const filtered = JOBS_CATALOG.filter(job => {
    if (activeJobsView === "applied" && !state.appliedJobIds.includes(job.id)) return false;
    if (intensityFilter !== "all" && job.intensity !== intensityFilter) return false;
    if (typeFilter !== "all" && job.type !== typeFilter) return false;
    if (searchText && !job.title.toLowerCase().includes(searchText) && !job.company.toLowerCase().includes(searchText) && !job.description.toLowerCase().includes(searchText)) return false;
    return true;
  }).map(job => ({ job, info: getJobMatchInfo(job, m) })).sort((a,b) => b.info.score - a.info.score);

  document.getElementById("jobs-page-title").textContent = activeJobsView === "applied" ? "งานของฉัน" : "ค้นหางานที่เหมาะกับคุณ";
  document.getElementById("jobs-page-subtitle").textContent = activeJobsView === "applied" ? "รายการงานที่คุณกดรับไว้ สามารถตรวจสอบและจัดการได้ที่นี่" : "งานพาร์ทไทม์และฟรีแลนซ์ที่จัดอันดับตามความเหมาะสม";

  const grid = document.getElementById("jobs-grid");
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="col-span-full surface-card p-9 text-center"><div class="font-semibold text-slate-700">${activeJobsView === "applied" ? "ยังไม่มีงานที่รับไว้" : "ไม่พบงานที่ตรงกับเงื่อนไข"}</div><p class="text-sm text-slate-400 mt-1">${activeJobsView === "applied" ? "ไปที่หน้าหางานเพื่อเลือกงานที่เหมาะกับคุณ" : "ลองเปลี่ยนคำค้นหาหรือล้างตัวกรองแล้วค้นหาอีกครั้ง"}</p>${activeJobsView === "applied" ? `<button onclick="switchTab('jobs')" class="btn-primary mt-4">ค้นหางาน</button>` : ""}</div>`;
    return;
  }

  grid.innerHTML = filtered.map(({job, info}) => {
    const isApplied = state.appliedJobIds.includes(job.id);
    const monthlyEst = job.hoursPerWeek * job.hourlyRate * 4;
    const intensityBadge = job.intensity === "light"
      ? `<span class="chip-grey">งานระดับเบา</span>`
      : job.intensity === "medium"
        ? `<span class="chip-grey">งานระดับกลาง</span>`
        : `<span class="chip-grey">งานระดับหนัก</span>`;
    const riskText = info.riskLevel === "high"
      ? `<span class="text-xs font-semibold text-rose-600">มีความเสี่ยงต่อเวลาเรียน</span>`
      : info.riskLevel === "caution"
        ? `<span class="text-xs font-semibold text-amber-600">ควรจัดเวลาเพิ่ม</span>`
        : `<span class="text-xs font-semibold text-emerald-600">ปลอดภัยต่อเกรด</span>`;
    return `
          <article class="job-card ${isApplied ? "!border-sky-500" : ""}">
            <div class="space-y-3">
              <div class="flex flex-wrap items-center gap-1.5"><span class="rounded-full bg-sky-600 text-white px-2 py-1 text-[11px] font-bold">Match ${info.score}%</span>${intensityBadge}<span class="chip-grey">${job.type === "online" ? "ออนไลน์" : "หน้างาน"}</span></div>
              <div class="min-h-[56px]"><h3 class="font-bold text-base leading-snug" style="color:#4E5053">${job.title}</h3><p class="text-xs sm:text-sm text-slate-400 mt-1">${job.company}</p></div>
              <div class="job-pay-panel">
                <div class="flex items-baseline gap-1"><span class="text-3xl leading-none font-bold text-black">${job.hourlyRate}</span><span class="text-xs font-semibold text-slate-700">฿/ชม.</span></div>
                <div class="border-t border-slate-400/50 mt-3 pt-3 space-y-2 text-xs font-medium text-slate-700"><div>${job.scheduleText}</div><div>${job.deadlineText}</div></div>
              </div>
              <div class="flex items-center justify-between gap-2 text-xs font-semibold">${riskText}${job.marketRate > job.hourlyRate ? `<span class="text-sky-600">ต่อรองเพิ่มได้</span>` : ""}</div>
            </div>
            <div class="grid grid-cols-[minmax(80px,.8fr)_1.3fr] gap-2"><button onclick="openNegotiateModal('${job.id}')" class="job-action-button btn-secondary !min-h-[40px] !px-2 !text-xs">ต่อรองราคา</button>${isApplied ? `<button onclick="removeAppliedJob('${job.id}')" class="job-action-button min-h-[40px] rounded-2xl bg-rose-50 text-rose-600 px-2 text-xs font-semibold">ยกเลิกงาน</button>` : `<button onclick="openRiskModal('${job.id}')" class="job-action-button btn-primary !min-h-[40px] !px-2 !text-xs">รับงานนี้</button>`}</div>
          </article>`;
  }).join("");
}
