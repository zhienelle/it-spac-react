import SectionTitle from "@/components/ui/SectionTitle";

export default function OfferPathway({ steps }) {
    return (
        <article
            className="offer-pathway"
            aria-labelledby="pathway-title"
        >
            <SectionTitle id="pathway-title">
                Discovery to <span>absorption</span>
            </SectionTitle>

            <ol className="pathway-steps">
                {steps.map((step, index) => (
                    <li key={step}>
                        <span className="pathway-number">
                            {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="pathway-label">
                            {step}
                        </span>
                    </li>
                ))}
            </ol>
        </article>
    );
}