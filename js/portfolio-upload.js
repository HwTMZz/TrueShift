// Portfolio upload: file preview, add, view, delete
// อัปโหลดผลงานเดิม (รองรับรูปภาพ, PDF และไฟล์ทุกประเภท)
function handleFilePreview(event) {
  const file = event.target.files[0];
  if (!file) return;
  const isImage = file.type.startsWith("image/") || /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(file.name);
  const isPdf = file.type === "application/pdf" || /\.pdf$/i.test(file.name);
  const fileUrl = URL.createObjectURL(file);
  const fileType = isImage ? "image" : isPdf ? "pdf" : "other";
  state.pendingUploadFile = {
    fileName: file.name,
    fileType,
    fileUrl,
    previewUrl: isImage ? fileUrl : "",
    rawFile: file
  };

  document.getElementById("upload-placeholder").classList.add("hidden");
  document.getElementById("upload-preview-box").classList.remove("hidden");
  document.getElementById("upload-file-name").textContent = `${isPdf ? "📕" : isImage ? "🖼️" : "📎"} ${file.name}`;
  const img = document.getElementById("upload-preview-img");
  if (isImage) {
    img.src = fileUrl;
    img.classList.remove("hidden");
  } else {
    img.classList.add("hidden");
  }
}

function addUploadedWork() {
  const title = document.getElementById("input-work-title").value.trim();
  if (!title) {
    showToast("กรุณาใส่รายละเอียดให้ครบถ้วน");
    return;
  }
  const category = document.getElementById("input-work-category").value;
  const link = document.getElementById("input-work-link").value.trim();
  const desc = document.getElementById("input-work-desc").value.trim();

  state.uploadedWorks.unshift({
    id: "w_" + Date.now(),
    title,
    category,
    link,
    desc,
    fileName: state.pendingUploadFile?.fileName || "",
    fileType: state.pendingUploadFile?.fileType || "other",
    fileUrl: state.pendingUploadFile?.fileUrl || "",
    previewUrl: state.pendingUploadFile?.previewUrl || "",
    rawFile: state.pendingUploadFile?.rawFile || null
  });

  document.getElementById("input-work-title").value = "";
  document.getElementById("input-work-link").value = "";
  document.getElementById("input-work-desc").value = "";
  document.getElementById("input-work-file").value = "";
  document.getElementById("upload-placeholder").classList.remove("hidden");
  document.getElementById("upload-preview-box").classList.add("hidden");
  state.pendingUploadFile = null;

  closeModal("modal-add-work");
  renderAll();
  showToast("เพิ่มผลงานลงโปรไฟล์เรียบร้อย!");
}

async function openUploadedWorkViewer(id) {
  const work = state.uploadedWorks.find(w => w.id === id);
  if (!work) return;
  const targetUrl = work.fileUrl || work.previewUrl;
  if (!targetUrl) {
    if (work.link) {
      window.open(work.link, "_blank", "noopener,noreferrer");
    } else {
      showToast("รายการนี้ยังไม่มีไฟล์แนบครับ");
    }
    return;
  }

  document.getElementById("viewer-title").textContent = work.title;
  document.getElementById("viewer-subtitle").textContent = `${work.category}${work.fileName ? " · " + work.fileName : ""}`;
  const dlBtn = document.getElementById("viewer-download-btn");
  dlBtn.href = targetUrl;
  dlBtn.download = work.fileName || work.title;

  const body = document.getElementById("viewer-body");
  if (work.fileType === "image") {
    body.className = "p-4 sm:p-5 bg-slate-50 flex items-center justify-center min-h-[260px] max-h-[75vh] overflow-auto";
    body.innerHTML = `<img src="${targetUrl}" alt="${work.title}" class="max-h-[65vh] w-auto rounded-2xl shadow-sm object-contain" />`;
    openModal("modal-file-viewer");
  } else if (work.fileType === "pdf") {
    body.className = "p-4 sm:p-5 bg-slate-100 flex flex-col items-center gap-4 min-h-[260px] max-h-[75vh] overflow-y-auto";
    body.innerHTML = `<div class="py-12 text-xs sm:text-sm text-slate-500 font-medium">กำลังเปิดเอกสาร PDF...</div>`;
    openModal("modal-file-viewer");

    try {
      if (!window.pdfjsLib) throw new Error("PDF.js not loaded");
      const arrayBuffer = work.rawFile
        ? await work.rawFile.arrayBuffer()
        : await (await fetch(targetUrl)).arrayBuffer();

      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      body.innerHTML = "";

      for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
        const page = await pdf.getPage(pageNum);
        const viewport = page.getViewport({ scale: 1.4 });

        const pageWrapper = document.createElement("div");
        pageWrapper.className = "w-full flex flex-col items-center gap-1.5";

        const canvas = document.createElement("canvas");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        canvas.className = "max-w-full h-auto rounded-xl shadow-sm bg-white border border-slate-200";

        const pageLabel = document.createElement("div");
        pageLabel.className = "text-[11px] text-slate-400";
        pageLabel.textContent = `หน้า ${pageNum} / ${pdf.numPages}`;

        pageWrapper.appendChild(canvas);
        pageWrapper.appendChild(pageLabel);
        body.appendChild(pageWrapper);

        await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
      }
    } catch (err) {
      body.className = "p-4 sm:p-5 bg-slate-50 flex items-center justify-center min-h-[260px] max-h-[75vh] overflow-auto";
      body.innerHTML = `
            <div class="bg-white rounded-2xl p-6 border border-slate-200 text-center space-y-3 max-w-md w-full">
              <div class="text-4xl">📕</div>
              <div class="font-bold text-sm text-slate-900 break-all">${work.fileName || work.title}</div>
              <p class="text-xs text-slate-500">เบราว์เซอร์จำกัดการแสดงตัวอย่างไฟล์นี้ สามารถกดดาวน์โหลดเพื่อเปิดอ่านได้ทันที</p>
              <a href="${targetUrl}" download="${work.fileName || work.title}" class="inline-block px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold shadow-sm transition-colors">
                ดาวน์โหลดไฟล์ PDF
              </a>
            </div>
          `;
    }
  } else {
    body.className = "p-4 sm:p-5 bg-slate-50 flex items-center justify-center min-h-[260px] max-h-[75vh] overflow-auto";
    body.innerHTML = `
          <div class="bg-white rounded-2xl p-6 border border-slate-200 text-center space-y-3 max-w-md w-full">
            <div class="text-4xl">📎</div>
            <div class="font-bold text-sm text-slate-900 break-all">${work.fileName || work.title}</div>
            <p class="text-xs text-slate-500">ไฟล์ประเภทนี้พร้อมสำหรับดาวน์โหลดหรือเปิดด้วยโปรแกรมบนเครื่องของคุณ</p>
            <a href="${targetUrl}" download="${work.fileName || work.title}" class="inline-block px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold shadow-sm transition-colors">
              ดาวน์โหลดไฟล์เพื่อเปิดดู
            </a>
          </div>
        `;
    openModal("modal-file-viewer");
  }
}

function deleteUploadedWork(id) {
  state.uploadedWorks = state.uploadedWorks.filter(w => w.id !== id);
  renderAll();
  showToast("ลบผลงานออกจากโปรไฟล์แล้ว");
}
