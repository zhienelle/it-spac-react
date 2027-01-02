"use client";
import { useState } from "react";
import InquiryForm from "@/components/forms/InquiryForm";
import { pilotFields } from "@/data/pilotFields";
export function CopyResult({ text }) {
    const [status,setStatus] = useState("");
    async function copy() { try { await navigator.clipboard.writeText(text); setStatus("Copied."); } catch { setStatus("Copy unavailable. Select the displayed results manually."); } }
    return <><button type="button" className="tool-copy" onClick={copy}>Copy results</button><span className="tool-small" role="status">{status}</span></>;
}
export default function ToolConversion({ title, description, detailsLabel, submitLabel, assessment, summary }) {
    const fields = pilotFields.filter(f => f.name !== "need").map(f => f.name === "details" ? { ...f, label: detailsLabel } : f);
    return <section className="tool-conversion tool-grid" id="tool-inquiry">
        <div className="tool-intro tool-stack"><p className="tool-eyebrow">Take the next step</p><h2>{title}</h2><p>{description}</p>
            <div className="tool-attachment"><strong>Your attached results</strong><p>{summary || "Complete valid inputs to attach your results."}</p><p className="tool-small">Updated automatically from the tool above. Preview only; nothing is sent.</p></div>
        </div>
        <InquiryForm id="tool-result-form" variant="tool" heading="Talk to our team" fields={fields} submitLabel={submitLabel} assessment={assessment} requireAssessment />
    </section>;
}
