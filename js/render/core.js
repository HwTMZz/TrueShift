// Rendering: renderAll and the header metrics
// 6. Render Functions
function renderAll() {
  const m = calculateMetrics();
  renderHeader(m);
  renderProfile(m);
  renderLifePlanner(m);
  renderPortfolio(m);
  renderServices();
  renderHistory();
  renderJobs(m);
  renderSemesterSimulation(m);
}

function renderHeader(m) {
  document.getElementById("header-energy-text").textContent = `${m.energy}%`;
  const gpaEl = document.getElementById("header-gpa-text");
  gpaEl.textContent = m.projectedGPA.toFixed(2);
  gpaEl.className = `text-sm sm:text-base font-bold ${m.projectedGPA >= state.targetGPA ? "text-emerald-600" : m.gpaDiff < -0.15 ? "text-rose-600" : "text-amber-600"}`;
  document.getElementById("header-gpa-target").textContent = `/ ${state.targetGPA.toFixed(2)}`;
  document.getElementById("header-income-text").textContent = `฿${m.monthlyIncome.toLocaleString()}`;
  document.getElementById("header-income-target").textContent = `/ ฿${state.targetIncome.toLocaleString()}`;
  document.getElementById("header-energy-mini").textContent = `${m.energy}%`;
  document.getElementById("header-gpa-mini").textContent = m.projectedGPA.toFixed(2);
  document.getElementById("header-income-mini").textContent = `฿${m.monthlyIncome.toLocaleString()}`;
  document.getElementById("badge-applied-count").textContent = state.appliedJobIds.length;

  // Global indicators appear on every working page except the public-facing profile.
  document.getElementById("global-metrics").classList.toggle("hidden", activeTab === "profile");
  document.getElementById("profile-edit-fab").classList.toggle("hidden", activeTab !== "profile");
  const navKey = activeTab === "jobs" ? (activeJobsView === "applied" ? "my-jobs" : "jobs") : activeTab;
  ["jobs", "my-jobs", "life", "profile"].forEach(key => {
    ["mobile", "desktop"].forEach(device => {
      const button = document.getElementById(`nav-btn-${key}-${device}`);
      if (button) button.classList.toggle("active", key === navKey);
    });
  });
}
