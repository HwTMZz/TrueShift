// Rendering: portfolio works and verified badges
function renderPortfolio(m) {
  document.getElementById("uploaded-count").textContent = state.uploadedWorks.length;
  document.getElementById("btn-add-work-header").classList.toggle("hidden", state.uploadedWorks.length === 0);
  const worksGrid = document.getElementById("uploaded-works-grid");
  if (state.uploadedWorks.length === 0) {
    worksGrid.innerHTML = `<div class="col-span-full py-6 text-center"><p class="text-sm text-slate-400">ยังไม่มีผลงาน เพิ่มผลงานของคุณเลย</p><button onclick="openModal('modal-add-work')" class="btn-primary mt-4">เพิ่มพอร์ตผลงาน</button></div>`;
  } else {
    worksGrid.innerHTML = state.uploadedWorks.map(w => {
      const hasFile = Boolean(w.fileUrl || w.previewUrl);
      const fileIcon = w.fileType === "pdf" ? "📕" : w.fileType === "image" ? "🖼️" : "📎";
      return `
          <div class="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200/80 flex flex-col justify-between">
            <div>
              ${w.fileType === "image" && (w.previewUrl || w.fileUrl)
                ? `<button type="button" onclick="openUploadedWorkViewer('${w.id}')" class="block w-full text-left overflow-hidden group"><img src="${w.previewUrl || w.fileUrl}" alt="${w.title}" onerror="this.src='https://placehold.co/600x340/F1F5F9/64748B?text=Portfolio'" class="w-full h-36 object-cover bg-slate-100 group-hover:scale-[1.02] transition-transform" /></button>`
                : `<button type="button" onclick="openUploadedWorkViewer('${w.id}')" class="w-full h-24 bg-slate-50 hover:bg-cyan-50/60 flex flex-col items-center justify-center gap-1 text-slate-600 text-xs font-medium border-b border-slate-100 px-3 transition-colors"><span class="text-lg">${fileIcon}</span><span class="truncate max-w-full">${w.fileName || "ไม่มีไฟล์แนบ"}</span></button>`
              }
              <div class="p-4 space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-[10px] font-semibold px-2 py-0.5 rounded-lg bg-cyan-50 text-cyan-700">${w.category}</span>
                  <button onclick="deleteUploadedWork('${w.id}')" class="text-[11px] text-slate-400 hover:text-rose-500">ลบ</button>
                </div>
                <h4 class="font-bold text-sm text-slate-900">${w.title}</h4>
                ${w.desc ? `<p class="text-xs text-slate-500 line-clamp-2">${w.desc}</p>` : ""}
                <div class="flex flex-wrap items-center gap-3 pt-1">
                  ${hasFile ? `<button type="button" onclick="openUploadedWorkViewer('${w.id}')" class="inline-flex items-center gap-1 text-[11px] font-semibold text-cyan-600 hover:underline">เปิดดูไฟล์ผลงาน</button>` : ""}
                  ${w.link ? `<a href="${w.link}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 hover:underline">เปิดลิงก์ภายนอก ↗</a>` : ""}
                </div>
              </div>
            </div>
          </div>
        `;
    }).join("");
  }

  const badgesGrid = document.getElementById("badges-grid");
  if (m.appliedJobs.length === 0) {
    badgesGrid.innerHTML = `<div class="col-span-full bg-white rounded-3xl p-6 text-center text-xs text-slate-400 border border-dashed border-slate-200">สมัครงานในแท็บ "2. หางาน" เพื่อปลดล็อก Verified Skill Badge</div>`;
  } else {
    badgesGrid.innerHTML = m.appliedJobs.map(job => `
          <div class="bg-white rounded-3xl p-4 shadow-sm border border-cyan-200/80 flex items-center gap-3.5">
            <div class="w-12 h-12 rounded-2xl bg-cyan-50 flex items-center justify-center text-2xl flex-shrink-0">${job.badge.icon}</div>
            <div class="min-w-0">
              <div class="flex items-center gap-1.5">
                <span class="font-bold text-sm text-slate-900 truncate">${job.badge.name}</span>
                <span class="text-[10px] font-bold text-emerald-600">✓</span>
              </div>
              <div class="text-xs text-slate-500 truncate">${job.company}</div>
              <div class="text-[11px] text-cyan-700 font-medium mt-0.5">${job.hoursPerWeek * 16} ชม./เทอม</div>
            </div>
          </div>
        `).join("");
  }
}
