import ContentSection from "@/components/ui/ContentSection";
import SectionTitle from "@/components/ui/SectionTitle";
import CommercialSummary from "./CommercialSummary";
import TechnologyGrid from "./TechnologyGrid";
import OfferPathway from "./OfferPathway";

function DetailList({ id, title, items }) {
    return (
        <article className="offer-context-panel offer-context-plain" aria-labelledby={id}>
            <SectionTitle id={id}>{title}</SectionTitle>
            <div className="consult-divider" aria-hidden="true" />
            <ul className="offer-list site-copy">
                {items.map(item => <li key={item}>{item}</li>)}
            </ul>
        </article>
    );
}

export default function OfferDetails({ content }) {
    return (
        <ContentSection className="consult-context" containerClassName="offer-context-grid" aria-labelledby="situations-title">
            <DetailList id="situations-title" title="The situations this offer is built for" items={content.situations} />
            <CommercialSummary items={content.commercial} action={content.action} />
            <DetailList id="engagement-title" title="Inside the engagement" items={content.engagement} />
            <TechnologyGrid items={content.coverage} />
            {content.pathway?.length > 0 && <OfferPathway steps={content.pathway} />}
        </ContentSection>
    );
}
