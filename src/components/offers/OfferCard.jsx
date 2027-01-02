import Link from "next/link";

export default function OfferCard({ name, summary, slug }) {
    return (
        <article>
            <h3>{name}</h3>
            <p>{summary}</p>
            <Link className="offer-link" href={`/offers/${slug}`}>Read the offer →</Link>
        </article>
    );
}
