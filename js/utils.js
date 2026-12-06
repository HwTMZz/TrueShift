// Utilities: modals, toast, clipboard, click-outside to close
// 9. Utilities (Modal, Toast, Clipboard)
function openModal(id) {
  const el = document.getElementById(id);
  el.classList.remove("hidden");
  el.classList.add("flex");
}

function closeModal(id) {
  const el = document.getElementById(id);
  el.classList.add("hidden");
  el.classList.remove("flex");
}

let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById("toast");
  document.getElementById("toast-msg").textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add("hidden"), 2600);
}

function copyToClipboard(text, successMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
  } else {
    fallbackCopy(text, successMsg);
  }
}

function fallbackCopy(text, successMsg) {
  const ta = document.createElement("textarea");
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  document.execCommand("copy");
  document.body.removeChild(ta);
  showToast(successMsg);
}

// ปิด Modal เมื่อคลิกพื้นหลัง
["modal-risk", "modal-negotiate", "modal-file-viewer", "modal-profile-edit", "modal-service-contact", "modal-skills", "modal-add-work"].forEach(id => {
  document.getElementById(id).addEventListener("click", (e) => {
    if (e.target.id === id) closeModal(id);
  });
});
