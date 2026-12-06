// Services board: add, render, delete, contact
// Local Service board. In this standalone prototype, service enquiries are copied rather than sent to a backend.
function addService() {
  const title = document.getElementById("service-title").value.trim();
  const price = Number(document.getElementById("service-price").value);
  const description = document.getElementById("service-description").value.trim();
  if (!title || !description || !Number.isFinite(price) || price < 0) {
    showToast("กรุณากรอกชื่อบริการ รายละเอียด และราคาที่ถูกต้อง");
    return;
  }
  state.services.unshift({
    id: "svc_" + Date.now(), title,
    category: document.getElementById("service-category").value,
    price, priceUnit: document.getElementById("service-price-unit").value,
    description
  });
  ["service-title", "service-price", "service-description"].forEach(id => document.getElementById(id).value = "");
  renderServices();
  showToast("ประกาศบริการแล้ว");
}

function renderServices() {
  const grid = document.getElementById("services-grid");
  if (!grid) return;
  if (!state.services.length) {
    grid.innerHTML = `<div class="surface-card p-8 text-center md:col-span-2"><div class="font-semibold text-slate-700">ยังไม่มีบริการที่ประกาศ</div><p class="text-sm text-slate-400 mt-1">เพิ่มบริการด้านบนเพื่อให้ผู้ว่าจ้างเห็นว่าคุณรับงานประเภทใด</p></div>`;
    return;
  }
  grid.innerHTML = state.services.map(service => `
        <article class="service-item-card flex flex-col justify-between gap-4">
          <div><span class="inline-flex rounded-full bg-sky-50 text-sky-700 px-3 py-1 text-xs font-semibold">${service.category}</span><h4 class="font-bold text-lg mt-3">${service.title}</h4><p class="text-sm text-slate-500 mt-2 leading-relaxed">${service.description}</p><div class="text-2xl font-bold text-slate-900 mt-4">฿${service.price.toLocaleString()}<span class="text-sm font-medium text-slate-400">${service.priceUnit}</span></div></div>
          <div class="flex gap-2"><button onclick="openServiceContactModal('${service.id}')" class="btn-primary flex-1">สนใจจ้าง</button><button onclick="deleteService('${service.id}')" class="btn-secondary !px-3 text-rose-600">ลบ</button></div>
        </article>`).join("");
}

function deleteService(id) {
  state.services = state.services.filter(item => item.id !== id);
  renderServices();
  showToast("ลบบริการแล้ว");
}

function openServiceContactModal(id) {
  const service = state.services.find(item => item.id === id);
  if (!service) return;
  state.serviceContactId = id;
  document.getElementById("service-contact-info").innerHTML = `<div class="font-bold">${service.title}</div><div class="text-sm text-slate-500 mt-1">ผู้ให้บริการ: ${state.name}</div><div class="text-lg font-bold text-sky-700 mt-2">เริ่มต้น ฿${service.price.toLocaleString()}${service.priceUnit}</div>`;
  document.getElementById("service-contact-message").value = `สวัสดีครับ/ค่ะ สนใจใช้บริการ “${service.title}” อยากสอบถามรายละเอียดเพิ่มเติมครับ/ค่ะ`;
  openModal("modal-service-contact");
}

function copyServiceInquiry() {
  copyToClipboard(document.getElementById("service-contact-message").value, "คัดลอกข้อความสอบถามบริการแล้ว");
}
