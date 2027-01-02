import Link from "next/link";

export default function InsightCard({ article }) {
    return (
        <article className="insight-card">

            <div className="insight-thumbnail">
                {article.image ? (
                    <img
                        src={article.image}
                        alt={article.imageAlt || ""}
                        loading="lazy"
                    />
                ) : (
                    <i
                        className="fa-regular fa-newspaper insight-placeholder"
                        aria-hidden="true"
                    />
                )}

                <span className="insight-tag">
                    {article.topic}
                </span>
            </div>

            <div className="insight-content">
                <h3 className="insight-title">
                    {article.href ? (
                        <Link href={article.href}>
                            {article.title}
                        </Link>
                    ) : (
                        article.title
                    )}
                </h3>

                <p className="insight-description">
                    {article.description}
                </p>

                <div className="insight-footer">
                    <span>
                        {article.minutes} min read
                    </span>

                    {article.href ? (
                        <Link href={article.href}>
                            Read more →
                        </Link>
                    ) : (
                        <span>Coming soon</span>
                    )}
                </div>
            </div>

        </article>
    );
}
