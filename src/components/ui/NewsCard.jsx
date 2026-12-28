import Link from "next/link";

export default function NewsCard({
    title,
    description,
    tag,
    image,
    imageAlt = "",
    href,
    featured = false,
}) {
    const variant = featured
        ? "news-featured"
        : "news-secondary";

    return (
        <article className={`news-card ${variant}`}>

            {image && (
                <img
                    src={image}
                    alt={imageAlt}
                    className="news-image"
                    loading="lazy"
                />
            )}

            <div className="news-content">

                {tag && (
                    <span className="news-tag">
                        {tag}
                    </span>
                )}

                <h3 className="news-title">
                    {title}
                </h3>

                <p className="news-description">
                    {description}
                </p>

                {href && (
                    <Link href={href} className="news-link">
                        READ MORE

                        <i
                            className="fa-solid fa-chevron-right"
                            aria-hidden="true"
                        />
                    </Link>
                )}

            </div>
        </article>
    );
}
