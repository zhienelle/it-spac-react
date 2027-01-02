const options = labels => labels.map(label => ({ value: label, label }));

export const pilotFields = [
    { name: "fullName", label: "Full name", autoComplete: "name", placeholder: "Jane Ruiz", required: true },
    { name: "email", label: "Work email", type: "email", autoComplete: "email", placeholder: "jane@company.com", required: true },
    { name: "company", label: "Company", autoComplete: "organization", placeholder: "Company or fund name" },
    { name: "role", label: "Your role", autoComplete: "organization-title", placeholder: "CTO, Delivery Director, TA Lead..." },
    { name: "location", label: "Where are you based?", type: "select", wide: true, selectPlaceholder: "Select a location", options: options(["United States", "Australia", "Philippines", "Other"]) },
    { name: "need", label: "What do you need?", type: "select", wide: true, options: options(["IT Staff Augmentation", "Managed Capacity Teams", "Direct Hire", "RPO / Talent Acquisition", "GCC / GBS Buildout", "Other / Not sure yet"]) },
    { name: "details", label: "The role, the stack and the date it has to be filled by", type: "textarea", rows: 5, wide: true },
];
