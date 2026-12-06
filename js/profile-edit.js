// Profile editing modal (name, major, avatar, cover)
// Profile editing and local profile interactions.
function openProfileEditModal() {
  document.getElementById("input-name").value = state.name;
  document.getElementById("input-userid").value = state.userId;
  document.getElementById("input-main-job").value = state.mainJob;
  document.getElementById("input-university").value = state.university;
  document.getElementById("input-year").value = state.year;
  document.getElementById("input-major").value = state.major;
  pendingAvatarUrl = state.profileAvatarUrl;
  pendingCoverUrl = state.profileCoverUrl;
  openModal("modal-profile-edit");
}

function handleProfileImage(event, type) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    showToast("กรุณาเลือกไฟล์รูปภาพ");
    event.target.value = "";
    return;
  }
  const url = URL.createObjectURL(file);
  if (type === "avatar") pendingAvatarUrl = url;
  else pendingCoverUrl = url;
}

function saveProfileEdits() {
  state.name = document.getElementById("input-name").value.trim() || "นิสิต";
  state.userId = document.getElementById("input-userid").value.trim() || "@trueshift_user";
  if (!state.userId.startsWith("@")) state.userId = "@" + state.userId;
  state.mainJob = document.getElementById("input-main-job").value.trim() || "ยังไม่ได้ระบุงานหลัก";
  state.university = document.getElementById("input-university").value.trim() || "ยังไม่ได้ระบุมหาวิทยาลัย";
  state.year = document.getElementById("input-year").value;
  state.major = document.getElementById("input-major").value;
  state.profileAvatarUrl = pendingAvatarUrl;
  state.profileCoverUrl = pendingCoverUrl;
  if (state.selectedSkills.length === 0) state.selectedSkills = [...MAJORS[state.major].defaultSkills];
  closeModal("modal-profile-edit");
  renderAll();
  showToast("บันทึกโปรไฟล์แล้ว");
}
