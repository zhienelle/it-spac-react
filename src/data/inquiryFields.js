export const inquiryFields = [
    { name: "fullName", label: "Full Name", type: "text", autoComplete: "name", required: true },
    { name: "email", label: "Work Email", type: "email", autoComplete: "email", required: true },
    { name: "company", label: "Company", type: "text", autoComplete: "organization" },
    { name: "role", label: "Your Role", type: "text", autoComplete: "organization-title" },
    { name: "location", label: "Where are you based?", type: "text", wide: true },
    { name: "details", label: "Anything we should know about the role or the programme?", type: "textarea", rows: 4, wide: true },
];
