import Link from "next/link";

export default function CaseStudyCard({ item }) {
    return (
        <article className="evidence-case" id={item.id}>

            <div className="evidence-case-copy">
                <div className="evidence-case-meta">
                    <span className="evidence-case-country">
                        {item.country}
                    </span>
                    <span className="evidence-case-sector">
                        {item.sector}
                    </span>
                </div>

                <h3>{item.title}</h3>

                {item.client && <p>{item.client}</p>}

                <p className="evidence-case-body">
                    {item.description}
                </p>
            </div>

            <div className="evidence-case-results">
                <dl className={`evidence-metrics${item.metrics.length === 3 ? " evidence-metrics--three" : ""}`}>
                    {item.metrics.map(metric => (
                        <div key={metric.label}>
                            <dt>{metric.label}</dt>
                            <dd>
                                <strong>{metric.value}</strong>
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>

            <Link
                href={item.href}
                aria-label={`Read more: ${item.title}`}
            >
                Read more →
            </Link>

        </article>
    );
}
