// Job history and marking jobs completed
function renderHistory() {
  const list = document.getElementById("history-list");
  if (!list) return;
  const history = state.appliedJobIds.map(id => JOBS_CATALOG.find(job => job.id === id)).filter(Boolean);
  if (!history.length) {
    list.innerHTML = `<div class="surface-card p-8 text-center"><div class="font-semibold text-slate-700">ยังไม่มีประวัติการรับงาน</div><p class="text-sm text-slate-400 mt-1">งานที่คุณกดรับจากหน้าหางานจะแสดงในส่วนนี้</p><button onclick="switchTab('jobs')" class="btn-primary mt-4">ค้นหางาน</button></div>`;
    return;
  }
  list.innerHTML = history.map(job => {
    const completed = state.completedJobIds.includes(job.id);
    return `<article class="history-item-row py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"><div class="min-w-0"><div class="flex flex-wrap items-center gap-2"><h4 class="font-bold">${job.title}</h4><span class="rounded-full px-2.5 py-1 text-xs font-semibold ${completed ? "bg-emerald-50 text-emerald-700" : "bg-sky-50 text-sky-700"}">${completed ? "ทำงานสำเร็จ" : "กำลังดำเนินงาน"}</span></div><p class="text-sm text-slate-500 mt-1">${job.company} · ${job.hoursPerWeek} ชม./สัปดาห์ · ฿${job.hourlyRate}/ชม.</p></div>${completed ? `<span class="text-sm font-semibold text-emerald-600">✓ บันทึกว่าสำเร็จแล้ว</span>` : `<button onclick="markJobCompleted('${job.id}')" class="btn-secondary !min-h-[40px]">ทำเครื่องหมายว่าสำเร็จ</button>`}</article>`;
  }).join("");
}

function markJobCompleted(id) {
  if (!state.appliedJobIds.includes(id)) return;
  if (!state.completedJobIds.includes(id)) state.completedJobIds.push(id);
  renderAll();
  showToast("อัปเดตประวัติงานเป็นสำเร็จแล้ว");
}
