import SectionTitle from "@/components/ui/SectionTitle";

export default function TechnologyGrid({ items }) {
    return (
        <article className="offer-context-panel" aria-labelledby="specialists-title">
            <SectionTitle id="specialists-title">Where we place specialists</SectionTitle>
            <ul className="offer-tags">
                {items.map(item => <li key={item}>{item}</li>)}
            </ul>
        </article>
    );
}
