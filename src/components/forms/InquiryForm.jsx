"use client";

import { useState } from "react";
import FormField from "./FormField";
import Button from "@/components/ui/Button";
import { inquiryFields } from "@/data/inquiryFields";

function createInitialValues(fields) {
    return Object.fromEntries(fields.map(field => [field.name, ""]));
}

export default function InquiryForm({
    fields = inquiryFields,
    submitLabel = "Request a 72-Hour Talent Scan",
    id = "inquiry-form",
    heading,
    submitNote,
    variant,
    eyebrow,
    assessment,
    requireAssessment = false,
}) {
    const [values, setValues] = useState(() => createInitialValues(fields));
    const [status, setStatus] = useState("");

    function handleChange(event) {
        const { name, value } = event.target;
        setValues(previous => ({ ...previous, [name]: value }));
        setStatus("");
    }

    function handleSubmit(event) {
        event.preventDefault();
        if (requireAssessment && !assessment) {
            setStatus("Complete valid tool inputs first.");
            return;
        }
        const cleanedValues = Object.fromEntries(
            Object.entries(values).map(([name, value]) => [name, value.trim()])
        );
        const missingField = fields.find(field => field.required && !cleanedValues[field.name]);
        if (missingField) {
            setStatus(`Please complete the ${missingField.label} field.`);
            return;
        }
        // Frontend demonstration only. Connect a real submission service later.
        setStatus("Form validation successful. No inquiry has been sent.");
    }

    return (
        <form className={variant === "tool" ? "consult-form tool-form" : "consult-form"} id={id} onSubmit={handleSubmit} aria-labelledby={heading ? `${id}-title` : undefined}>
            {variant === "tool" ? <header className="tool-card-heading">{eyebrow && <p className="tool-eyebrow">{eyebrow}</p>}{heading && <h2 id={`${id}-title`}>{heading}</h2>}</header> : heading && <h2 className="section-title" id={`${id}-title`}>{heading}</h2>}
            {variant === "tool" && <p className="tool-demo-note">Preview mode — this form does not send inquiries yet.</p>}
            {assessment && <input type="hidden" name="assessment" value={JSON.stringify(assessment)} />}
            <div className="consult-fields">
                {fields.map(field => (
                    <FormField key={field.name} {...field}
                        value={values[field.name] ?? ""} onChange={handleChange} />
                ))}
            </div>
            {submitNote ? (
                <div className="pilot-submit">
                    <Button type="submit" disabled={requireAssessment && !assessment}>{submitLabel}</Button>
                    <p>{submitNote}</p>
                </div>
            ) : <Button type="submit" disabled={requireAssessment && !assessment}>{submitLabel}</Button>}
            <p className="consult-form-status" aria-live="polite" style={status ? undefined : { marginTop: 0 }}>{status}</p>
        </form>
    );
}
