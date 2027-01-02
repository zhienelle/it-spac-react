import { pilotFields } from "./pilotFields";
const contactFields = pilotFields.filter(field => !["need", "details"].includes(field.name));
export const availabilityFields = [
    ...contactFields,
    { name: "skills", label: "Technology or stack", placeholder: "Java, SAP FICO, QA automation...", required: true },
    { name: "seniority", label: "Seniority", type: "select", selectPlaceholder: "Select seniority", options: ["Junior", "Mid-level", "Senior", "Lead / Architect", "Mixed / Not sure"].map(label => ({label, value: label})) },
    { name: "headcount", label: "Number required", type: "number", min: 1, step: 1, placeholder: "3" },
    { name: "timeline", label: "Start date", type: "date" },
    { name: "details", label: "Any specifics about the role or the programme?", type: "textarea", rows: 4, wide: true },
];
