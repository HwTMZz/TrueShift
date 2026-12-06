// Skills: add, toggle, expand
let skillsExpanded = false;
function toggleSkillsExpanded() { skillsExpanded = !skillsExpanded; renderAll(); }

function addCustomSkill(inputId = "input-custom-skill") {
  const input = document.getElementById(inputId);
  const val = input.value.trim();
  if (!val) return;
  if (!ALL_SKILLS.includes(val) && !state.customSkills.includes(val)) {
    state.customSkills.push(val);
  }
  if (!state.selectedSkills.includes(val)) {
    state.selectedSkills.push(val);
  }
  input.value = "";
  delete document.getElementById("ai-profile-summary").dataset.customAi;
  renderAll();
  showToast(`เพิ่มทักษะ "${val}" แล้ว`);
}

function toggleSkill(skill) {
  if (state.selectedSkills.includes(skill)) {
    state.selectedSkills = state.selectedSkills.filter(s => s !== skill);
  } else {
    state.selectedSkills.push(skill);
  }
  delete document.getElementById("ai-profile-summary").dataset.customAi;
  renderAll();
}
