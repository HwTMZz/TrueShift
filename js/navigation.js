// Navigation: tabs, sub-pages, job filters, side menu
// 7. Event Handlers
function switchTab(tabId) {
  if (tabId === "my-jobs") {
    activeTab = "jobs";
    activeJobsView = "applied";
  } else {
    activeTab = tabId;
    if (tabId === "jobs") activeJobsView = "discover";
  }
  ["profile", "jobs", "life"].forEach(id => {
    document.getElementById(`tab-${id}`).classList.toggle("hidden", activeTab !== id);
  });
  renderAll();
  window.scrollTo({top:0, behavior:"smooth"});
}

function switchProfileSubpage(key) {
  activeProfileSubpage = key;
  ["portfolio", "service", "history", "about"].forEach(id => {
    document.getElementById(`profile-subpage-${id}`).classList.toggle("hidden", id !== key);
    document.getElementById(`profile-tab-btn-${id}`).classList.toggle("active", id === key);
  });
  if (key === "history") renderHistory();
  if (key === "service") renderServices();
}

function switchLifeSubpage(key) {
  activeLifeSubpage = key;
  ["schedule", "simulation"].forEach(id => {
    document.getElementById(`life-subpage-${id}`).classList.toggle("hidden", id !== key);
    document.getElementById(`life-tab-btn-${id}`).classList.toggle("active", id === key);
  });
  if (key === "simulation") renderSemesterSimulation(calculateMetrics());
}

function toggleJobFilters() {
  document.getElementById("job-filter-panel").classList.toggle("hidden");
}

function resetJobFilters() {
  document.getElementById("filter-intensity").value = "all";
  document.getElementById("filter-type").value = "all";
  document.getElementById("search-job").value = "";
  renderJobs();
}

function toggleDesktopNav() {
  document.body.classList.toggle("nav-collapsed");
}
