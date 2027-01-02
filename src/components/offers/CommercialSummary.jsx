import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";

export default function CommercialSummary({ items, action }) {
    return (
        <article className="offer-context-panel offer-commercial" aria-labelledby="shape-title">
            <SectionTitle id="shape-title">Commercial shape</SectionTitle>
            <dl className="site-copy">
                {items.map(({ label, value }) => (
                    <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
            </dl>
            <Button href="#talent-scan">{action}</Button>
        </article>
    );
}
