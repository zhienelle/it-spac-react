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
        <form className="consult-form" id={id} onSubmit={handleSubmit}>
            <div className="consult-fields">
                {fields.map(field => (
                    <FormField key={field.name} {...field}
                        value={values[field.name] ?? ""} onChange={handleChange} />
                ))}
            </div>
            <Button type="submit">{submitLabel}</Button>
            <p className="consult-form-status" aria-live="polite" style={status ? undefined : { marginTop: 0 }}>{status}</p>
        </form>
    );
}
