import ContentSection from "@/components/ui/ContentSection";
import SectionTitle from "@/components/ui/SectionTitle";
import { offers } from "@/data/offers";
import OfferCard from "./OfferCard";

export default function RelatedOffers({ slugs }) {
    return (
        <ContentSection className="consult-context" aria-labelledby="other-title">
            <SectionTitle id="other-title">Other ways to work with <span>IT-SPAC</span></SectionTitle>
            <div className="consult-divider" aria-hidden="true" />
            <div className="offer-cards">
                {slugs.map(slug => <OfferCard key={slug} {...offers[slug]} />)}
            </div>
        </ContentSection>
    );
}
