import ToolPage from "@/components/tools/ToolPage";
import ToolResults from "@/components/tools/ToolResults";
import InquiryForm from "@/components/forms/InquiryForm";
import Button from "@/components/ui/Button";
import { availabilityFields } from "@/data/availabilityFields";
export const metadata = { title: "Talent Availability Scan | IT-SPAC", description: "Request a Philippine technology talent market assessment based on your skills, seniority and headcount requirements." };
export default function TalentAvailabilityPage() {
    return <ToolPage slug="talent-availability" title="Talent" highlight="availability scan" description="Most shortlists fail because nobody checked the market before promising a date. Tell us the technology, seniority, headcount and start date, and IT-SPAC returns an availability assessment for the Philippine market.">
        <div className="tool-grid tool-grid--availability">
            <div className="tool-stack">
                <div className="tool-intro"><p className="tool-eyebrow">What you get back</p><h2>A read of the market, not a sales deck.</h2><p>One business day after you send this, you receive an availability assessment for the exact skills you listed — including whether the role as scoped is realistic.</p></div>
                <ToolResults title="Sample assessment" eyebrow="Illustrative scenario">
                    <div className="tool-stat-pair">
                        <div><p className="tool-big-number">1,240</p><p>Profiles in the pool</p></div>
                        <div><p className="tool-big-number">180</p><p>Genuinely available now</p></div>
                    </div>
                    <div className="tool-meter" aria-hidden="true"><span style={{width: `${180 / 1240 * 100}%`}} /></div>
                    <p className="tool-small">14.5% of the sample talent pool available</p>
                    <dl className="tool-metrics"><div><dt>Salary band (monthly)</dt><dd>₱120,000 – ₱180,000</dd></div><div><dt>Typical time-to-shortlist</dt><dd>72 hours</dd></div><div><dt>Likely time-to-fill</dt><dd>3–5 weeks</dd></div></dl>
                    <p className="tool-small">Illustrative output for a senior Java role in Metro Manila. Not live AIOS data.</p>
                </ToolResults>
                <div className="tool-actions"><Button href="/tools/pilot" variant="outline">Start a 72-Hour Talent Pilot</Button><Button href="/evidence/aios" variant="outline">See how AIOS works</Button></div>
            </div>
            <InquiryForm id="availability-form" variant="tool" eyebrow="Your talent requirement" heading="Request an assessment" fields={availabilityFields} submitLabel="Request the availability assessment" submitNote="Target response: within one business day once submissions are connected." />
        </div>
    </ToolPage>;
}
