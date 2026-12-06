// Core logic: energy, safe hours, income, GPA, job match score
// 5. Core Logic: คำนวณพลังงาน, ชั่วโมงที่ปลอดภัย, รายได้ และเกรด 1 เทอม
function calculateMetrics() {
  const studyHours = Object.values(state.schedule).filter(Boolean).length * 3;
  let safeWorkHours = Math.max(4, Math.min(18, Math.round((32 - studyHours) * 0.7)));
  if (state.academicPhase === "project") safeWorkHours = Math.max(4, safeWorkHours - 4);
  if (state.academicPhase === "exam") safeWorkHours = Math.max(2, safeWorkHours - 7);
  if (state.sleepHours < 6) safeWorkHours = Math.max(2, safeWorkHours - 3);

  const appliedJobs = JOBS_CATALOG.filter(j => state.appliedJobIds.includes(j.id));
  const workHours = appliedJobs.reduce((sum, j) => sum + j.hoursPerWeek, 0);
  const weeklyIncome = appliedJobs.reduce((sum, j) => sum + (j.hoursPerWeek * j.hourlyRate), 0);
  const monthlyIncome = weeklyIncome * 4;
  const termIncome = weeklyIncome * 16;

  let totalConflicts = 0;
  appliedJobs.forEach(j => {
    totalConflicts += j.slotsNeeded.filter(slot => state.schedule[slot]).length;
  });

  let energy = 100;
  energy -= Math.max(0, (studyHours - 12) * 1.4);
  energy -= workHours * 2.4;
  energy -= totalConflicts * 8;
  energy -= (7.5 - state.sleepHours) * 6;
  if (state.academicPhase === "project") energy -= 12;
  if (state.academicPhase === "exam") energy -= 22;
  energy = Math.max(10, Math.min(98, Math.round(energy)));

  let gpaDelta = 0;
  const overloadHours = Math.max(0, workHours - safeWorkHours);
  if (overloadHours > 0) gpaDelta -= overloadHours * 0.045;
  if (totalConflicts > 0) gpaDelta -= totalConflicts * 0.12;
  if (state.academicPhase === "exam" && workHours > 8) gpaDelta -= 0.10;
  if (state.sleepHours < 6 && workHours > 6) gpaDelta -= 0.08;
  if (workHours > 0 && overloadHours === 0 && totalConflicts === 0) {
    const hasMajorMatch = appliedJobs.some(j => j.majors.includes(state.major));
    gpaDelta += hasMajorMatch ? 0.05 : 0.02;
  }

  const projectedGPA = Math.max(1.50, Math.min(4.00, +(state.gpa + gpaDelta).toFixed(2)));
  const gpaDiff = +(projectedGPA - state.gpa).toFixed(2);
  const burnout = Math.max(8, Math.min(95, 100 - energy));

  let recommendedLoad = "งานเบา-กลาง";
  if (energy < 50 || state.academicPhase === "exam") recommendedLoad = "งานเบาเท่านั้น";
  else if (energy >= 78 && safeWorkHours >= 10) recommendedLoad = "รับงานเพิ่มได้";

  return {
    studyHours, safeWorkHours, appliedJobs, workHours,
    weeklyIncome, monthlyIncome, termIncome, totalConflicts,
    energy, projectedGPA, gpaDiff, burnout, recommendedLoad
  };
}

function getJobMatchInfo(job, metrics) {
  let score = 60;
  if (job.majors.includes(state.major)) score += 20;
  const matchedSkills = job.skills.filter(s => state.selectedSkills.includes(s));
  score += Math.min(15, matchedSkills.length * 6);

  const customMatch = state.customSkills.some(cs =>
    state.selectedSkills.includes(cs) &&
    (job.title.toLowerCase().includes(cs.toLowerCase()) || job.description.toLowerCase().includes(cs.toLowerCase()))
  );
  if (customMatch) score += 5;

  const conflicts = job.slotsNeeded.filter(slot => state.schedule[slot]);
  if (conflicts.length > 0) score -= conflicts.length * 14;

  const isAlreadyApplied = state.appliedJobIds.includes(job.id);
  const wouldTotalHours = metrics.workHours + (isAlreadyApplied ? 0 : job.hoursPerWeek);

  let riskLevel = "safe";
  if (conflicts.length > 0 || wouldTotalHours > metrics.safeWorkHours + 4 || (state.academicPhase === "exam" && job.intensity === "heavy")) {
    riskLevel = "high";
    score -= 12;
  } else if (wouldTotalHours > metrics.safeWorkHours || (state.academicPhase === "exam" && job.intensity === "medium")) {
    riskLevel = "caution";
    score -= 5;
  }

  score = Math.max(35, Math.min(99, Math.round(score)));
  return { score, matchedSkills, conflicts, riskLevel, wouldTotalHours };
}
