import ContentSection from "@/components/ui/ContentSection";
import SectionTitle from "@/components/ui/SectionTitle";
import EngagementGrid from "./EngagementGrid";

export default function ConsultingContext({ problem, solution, engagements = [] }) {
    return (
        <ContentSection className="consult-context" containerClassName="consult-container" aria-label="Challenges and solutions">
            <div className="consult-context-grid">
                <article>
                    <SectionTitle>What Usually <br />Brings You Here?</SectionTitle>
                    <div className="consult-divider" aria-hidden="true" />
                    <p>{problem}</p>
                </article>
                <article>
                    <SectionTitle>What IT-SPAC does about it?</SectionTitle>
                    <div className="consult-divider" aria-hidden="true" />
                    <p>{solution}</p>
                </article>
            </div>
            <EngagementGrid title={<>Typical<br /> Engagements</>} items={engagements} />
        </ContentSection>
    );
}
