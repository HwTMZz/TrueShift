// Wage negotiation modal and AI script
// Modal ต่อรองค่าจ้าง
function openNegotiateModal(jobId) {
  const job = JOBS_CATALOG.find(j => j.id === jobId);
  if (!job) return;
  state.negotiateJobId = jobId;

  const diff = job.marketRate - job.hourlyRate;
  document.getElementById("neg-wage-comparison").innerHTML = `
        <div class="bg-slate-50 rounded-2xl p-3 border border-slate-200/70">
          <div class="text-[11px] text-slate-400">ค่าจ้างที่ประกาศ</div>
          <div class="text-lg font-bold text-slate-900">฿${job.hourlyRate}<span class="text-xs font-normal text-slate-400">/ชม.</span></div>
        </div>
        <div class="bg-cyan-50 rounded-2xl p-3 border border-cyan-200/70">
          <div class="text-[11px] text-cyan-700">ราคาตลาดเฉลี่ย</div>
          <div class="text-lg font-bold text-cyan-700">฿${job.marketRate}<span class="text-xs font-normal text-cyan-600">/ชม.</span></div>
          ${diff > 0 ? `<div class="text-[10px] text-emerald-700 font-semibold">ต่อรองเพิ่มได้ +฿${diff}/ชม.</div>` : `<div class="text-[10px] text-slate-500">อยู่ในเกณฑ์เหมาะสม</div>`}
        </div>
      `;

  document.getElementById("neg-script-box").value = buildDefaultNegotiationScript(job);
  openModal("modal-negotiate");
}

function buildDefaultNegotiationScript(job, variant = 0) {
  const targetRate = Math.max(job.hourlyRate + 15, job.marketRate);
  const majorName = MAJORS[state.major]?.name || "มหาวิทยาลัย";
  const topSkills = state.selectedSkills.slice(0, 2).join(" และ ") || "ทักษะที่เกี่ยวข้อง";

  if (variant % 2 === 1) {
    return `สวัสดีครับ/ค่ะ ทาง${job.company} หนู/ผมชื่อ${state.name} นิสิตปี ${state.year} สาขา${majorName} สนใจสมัครตำแหน่ง "${job.title}" ครับ/ค่ะ\n\nจากประสบการณ์ด้าน${topSkills} และผลงานที่แนบไว้ในโปรไฟล์ มั่นใจว่าสามารถส่งงานได้ตรงตามกำหนด (${job.deadlineText}) จึงอยากขอเสนอพิจารณาอัตราค่าจ้างที่ ฿${targetRate}/ชม. (ตามเรตตลาดเฉลี่ย) หากสะดวกพูดคุยรายละเอียดเพิ่มเติม ยินดีมากเลยครับ/ค่ะ ขอบคุณครับ/ค่ะ`;
  }

  return `สวัสดีครับ/ค่ะ สนใจร่วมงานตำแหน่ง "${job.title}" กับทาง ${job.company} ครับ/ค่ะ\n\nปัจจุบันเรียนอยู่ปี ${state.year} (${majorName}) และมีทักษะด้าน${topSkills} รวมถึงจัดตารางเวลาไว้เรียบร้อยแล้ว ไม่กระทบช่วงส่งงานแน่นอนครับ/ค่ะ อยากสอบถามว่าพอจะปรับเรตค่าจ้างเป็น ฿${targetRate}/ชม. ได้ไหมครับ/ค่ะ เพื่อให้สอดคล้องกับขอบเขตงานและเรตตลาดปัจจุบัน ขอบคุณครับ/ค่ะ`;
}

let negVariantCounter = 0;
async function generateAINegotiationScript() {
  const job = JOBS_CATALOG.find(j => j.id === state.negotiateJobId);
  if (!job) return;
  const btn = document.getElementById("btn-regen-script");
  const box = document.getElementById("neg-script-box");
  btn.textContent = "กำลังร่าง...";
  btn.disabled = true;

  negVariantCounter++;
  const targetRate = Math.max(job.hourlyRate + 15, job.marketRate);
  const aiText = await callGeminiAPI(
    "คุณคือผู้ช่วยเจรจาค่าจ้างสำหรับนิสิตมหาวิทยาลัยไทย ร่างข้อความสั้น สุภาพ มั่นใจ ไม่ก้าวร้าว ความยาวไม่เกิน 4-5 บรรทัด",
    `ร่างข้อความต่อรองค่าจ้างงาน "${job.title}" บริษัท "${job.company}" จาก ${job.hourlyRate} บาท/ชม. เป็น ${targetRate} บาท/ชม. ผู้สมัครชื่อ ${state.name} ปี ${state.year} สาขา ${MAJORS[state.major].name} ทักษะ: ${state.selectedSkills.slice(0, 3).join(", ")}`
  );

  box.value = aiText ? aiText.trim() : buildDefaultNegotiationScript(job, negVariantCounter);
  btn.textContent = "ร่างใหม่";
  btn.disabled = false;
  showToast("สร้างข้อความต่อรองใหม่แล้ว");
}

function copyNegotiationScript() {
  const text = document.getElementById("neg-script-box").value;
  copyToClipboard(text, "คัดลอกข้อความต่อรองค่าจ้างแล้ว!");
}
