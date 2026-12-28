import ContentSection from "@/components/ui/ContentSection";
import SectionTitle from "@/components/ui/SectionTitle";
import InquiryForm from "@/components/forms/InquiryForm";

export default function TalentScanSection({
    id = "talent-scan",
    title = <>Request a<br /><span>72-Hour Talent Scan</span></>,
    description = "One role, one statement of work or one pod. We calibrate the requirement with you, then bring back a shortlist you can interview.",
    submitLabel = "Request a 72-Hour Talent Scan",
    fields,
}) {
    return (
        <ContentSection className="consult-scan" containerClassName="consult-container consult-scan-grid" id={id} aria-labelledby={`${id}-title`}>
            <div className="consult-scan-copy">
                <SectionTitle id={`${id}-title`}>{title}</SectionTitle>
                <p>{description}</p>
            </div>
            <InquiryForm id={`${id}-form`} fields={fields} submitLabel={submitLabel} />
        </ContentSection>
    );
}
