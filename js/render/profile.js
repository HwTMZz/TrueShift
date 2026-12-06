// Rendering: profile header (name, skills, cover, avatar)
function renderProfile(m) {
  document.getElementById("profile-display-name").textContent = state.name || "นิสิต";
  document.getElementById("profile-user-id").textContent = state.userId || "@trueshift_user";
  document.getElementById("profile-main-job").textContent = state.mainJob || "ยังไม่ได้ระบุงานหลัก";
  document.getElementById("profile-university").textContent = state.university || "ยังไม่ได้ระบุมหาวิทยาลัย";
  document.getElementById("profile-major").textContent = `${MAJORS[state.major]?.name || ""} · ชั้นปี ${state.year}`;
  document.getElementById("profile-followers").textContent = state.followers.toLocaleString();
  document.getElementById("profile-completed-count").textContent = state.completedJobIds.length;
  document.getElementById("profile-rating").textContent = "—";
  document.getElementById("profile-rehire-rate").textContent = "—";
  const avatar = document.getElementById("profile-avatar-img");
  if (state.profileAvatarUrl) avatar.src = state.profileAvatarUrl;
  const cover = document.getElementById("profile-cover");
  cover.style.backgroundImage = state.profileCoverUrl ? `url("${state.profileCoverUrl}")` : "";

  const sel = state.selectedSkills;
  const shown = skillsExpanded ? sel : sel.slice(0,3);
  document.getElementById("profile-skill-chips").innerHTML = shown.map(s => `<span class="skill-chip">${s}</span>`).join("") + (sel.length > 3 ? `<button type="button" class="skill-chip skill-chip-toggle" onclick="toggleSkillsExpanded()" aria-expanded="${skillsExpanded}">${skillsExpanded ? "ย่อ" : "+" + (sel.length - 3)}</button>` : "");
  const combinedSkills = [...ALL_SKILLS, ...state.customSkills];
  document.getElementById("skill-count-label").textContent = `เลือกแล้ว ${state.selectedSkills.length}`;
  document.getElementById("skills-container").innerHTML = combinedSkills.map(skill => {
    const active = state.selectedSkills.includes(skill);
    const safeSkill = skill.replace(/'/g, "\\'");
    return `<button onclick="toggleSkill('${safeSkill}')" class="px-3.5 py-2 rounded-full text-sm font-medium transition-colors border ${active ? "bg-sky-600 text-white border-sky-600" : "bg-slate-50 text-slate-600 border-slate-200 hover:border-sky-300"}">${active ? "✓ " : ""}${skill}</button>`;
  }).join("");
  document.getElementById("skills-modal-container").innerHTML = document.getElementById("skills-container").innerHTML;

  ["portfolio", "service", "history", "about"].forEach(key => {
    const panel = document.getElementById(`profile-subpage-${key}`);
    const button = document.getElementById(`profile-tab-btn-${key}`);
    panel.classList.toggle("hidden", activeProfileSubpage !== key);
    button.classList.toggle("active", activeProfileSubpage === key);
  });
}
