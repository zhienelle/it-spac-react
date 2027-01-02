export const costDefaults = { currency: "USD", role: "Senior software engineer", people: "5", months: "12", onshore: "160000", manila: "32000" };
export function calculateCosts(input) {
    const keys = ["people", "months", "onshore", "manila"];
    if (keys.some(k => String(input[k] ?? "").trim() === "")) return null;
    const [people, months, onshore, manila] = keys.map(k => Number(input[k]));
    if (![people, months, onshore, manila].every(Number.isFinite) || !Number.isSafeInteger(people) || !Number.isSafeInteger(months) || people < 1 || months < 1 || onshore < 0 || manila < 0) return null;
    const onshoreTotal = onshore * people * months / 12;
    const manilaTotal = manila * people * months / 12;
    const difference = onshoreTotal - manilaTotal;
    const percent = onshoreTotal === 0 ? null : difference / onshoreTotal * 100;
    const monthlyDifference = difference / months;
    if (![onshoreTotal, manilaTotal, difference, monthlyDifference].every(Number.isFinite) || (percent !== null && !Number.isFinite(percent))) return null;
    return { onshoreTotal, manilaTotal, difference, percent, monthlyDifference };
}
