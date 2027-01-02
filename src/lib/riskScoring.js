export const riskDefaults = { roles: "6", filled: "2", deadline: "", dependency: "yes", skills: "specialist" };
// Calendar dates are compared as UTC day numbers, not elapsed local hours.
function dayNumber(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return NaN;
    const time = Date.parse(value + "T00:00:00Z");
    return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value ? time / 86400000 : NaN;
}
export function localToday() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}-${String(now.getDate()).padStart(2,"0")}`;
}
export function assessRisk(input, today) {
    if ([input.roles,input.filled].some(v => String(v ?? "").trim() === "")) return null;
    const roles = Number(input.roles), filled = Number(input.filled);
    if (!Number.isSafeInteger(roles) || !Number.isSafeInteger(filled) || roles < 1 || filled < 0 || filled > roles || !["yes","no"].includes(input.dependency) || !["standard","advanced","specialist"].includes(input.skills)) return null;
    const open = roles - filled;
    const days = input.deadline ? dayNumber(input.deadline) - dayNumber(today) : null;
    if (days !== null && !Number.isFinite(days)) return null;
    const weeks = days === null ? null : Math.max(0, days / 7);
    const pace = weeks === null || weeks === 0 ? (open === 0 && weeks !== null ? 0 : null) : open / weeks;
    const vacancy = open === 0 ? 0 : open / roles > .5 ? 3 : open / roles > .2 ? 2 : 1;
    const dependency = input.dependency === "yes" ? 1 : 0;
    const scarcity = open === 0 ? 0 : input.skills === "specialist" ? 2 : input.skills === "advanced" ? 1 : 0;
    const urgency = open === 0 || days === null ? 0 : days <= 0 || pace > 2 ? 3 : pace > 1 ? 2 : 1;
    const score = vacancy + dependency + scarcity + urgency;
    const level = score >= 7 ? "Critical" : score >= 4 ? "Moderate" : "Low";
    return { open, days, weeks, pace, score, level, provisional: days === null, factors: { vacancy, dependency, scarcity, urgency } };
}
