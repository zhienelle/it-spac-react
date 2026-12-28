export default function ServiceCard({
    title,
    description,
    image,
    imageAlt = "",
    reverse = false,
}) {
    return (
        <article
            className={`service-card ${
                reverse ? "service-card--reverse" : ""
            }`.trim()}
        >
            <div className="service-image">
                <div className="service-photo">
                    <img
                        src={image}
                        alt={imageAlt}
                        loading="lazy"
                    />
                </div>
            </div>

            <div className="service-content">
                <h3 className="service-title">
                    {title}
                </h3>

                <p className="service-description">
                    {description}
                </p>
            </div>
        </article>
    );
}
