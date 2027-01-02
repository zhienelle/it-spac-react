import ToolPage from "@/components/tools/ToolPage";
import InquiryForm from "@/components/forms/InquiryForm";
import PilotSidebar from "@/components/pilot/PilotSidebar";
import { pilotFields } from "@/data/pilotFields";
export const metadata = { title: "72-Hour Talent Pilot | IT-SPAC", description: "Send your technology staffing requirement for a 72-hour talent pilot with IT-SPAC." };
export default function PilotPage() {
    return <ToolPage slug="pilot" title="Give us one" highlight="difficult role." description="Send the role you cannot fill — the stack, the seniority and the date it has to be filled by. A validated requirement goes in; an interview-ready shortlist comes back within 72 hours.">
        <div className="tool-grid tool-grid--pilot">
            <InquiryForm id="pilot-form" heading="Send us the difficult role." eyebrow="Your requirement" variant="tool" fields={pilotFields} submitLabel="Send the requirement" submitNote="No obligation. If the shortlist is not good enough, you have lost nothing but the brief." />
            <PilotSidebar />
        </div>
    </ToolPage>;
}
