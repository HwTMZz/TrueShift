// Life planner actions: inputs, sliders, schedule slots, academic phase


function updateStateFromInputs() {
  const nameInput = document.getElementById("input-name");
  const yearInput = document.getElementById("input-year");
  const majorInput = document.getElementById("input-major");
  const gpaInput = document.getElementById("input-gpa");
  const targetGpaInput = document.getElementById("input-target-gpa");
  const incomeInput = document.getElementById("input-target-income");
  const sleepInput = document.getElementById("input-sleep");

  if (nameInput) state.name = nameInput.value.trim() || "นิสิต";
  if (yearInput) state.year = yearInput.value;
  if (majorInput) state.major = majorInput.value;
  if (gpaInput) state.gpa = Math.max(1.5, Math.min(4.0, parseFloat(gpaInput.value) || 3.0));
  if (targetGpaInput) state.targetGPA = Math.max(2.0, Math.min(4.0, parseFloat(targetGpaInput.value) || 3.5));
  if (incomeInput) state.targetIncome = Math.max(1000, parseInt(incomeInput.value, 10) || 6000);
  if (sleepInput) state.sleepHours = parseFloat(sleepInput.value) || 7;
  delete document.getElementById("ai-profile-summary").dataset.customAi;
  renderAll();
}


function syncIncomeInput() {
  const val = document.getElementById("slider-target-income").value;
  document.getElementById("input-target-income").value = val;
  updateStateFromInputs();
}

function syncIncomeSlider() {
  const val = Math.max(1000, Math.min(30000, parseInt(document.getElementById("input-target-income").value, 10) || 6000));
  document.getElementById("slider-target-income").value = Math.min(20000, Math.max(1500, val));
  updateStateFromInputs();
}

function onMajorChange() {
  state.major = document.getElementById("input-major").value;
  state.selectedSkills = [...MAJORS[state.major].defaultSkills, ...state.customSkills];
  delete document.getElementById("ai-profile-summary").dataset.customAi;
  renderAll();
}

function toggleScheduleSlot(key) {
  state.schedule[key] = !state.schedule[key];
  delete document.getElementById("ai-profile-summary").dataset.customAi;
  renderAll();
}

function setAcademicPhase(phase) {
  state.academicPhase = phase;
  delete document.getElementById("ai-profile-summary").dataset.customAi;
  renderAll();
}
