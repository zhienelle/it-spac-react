export default function Hero({
    title,
    description,
    image,
    imageAlt = "",
    children,
    id = "home",
}) {
    return (
        <section className="hero" id={id}>
            <div className="hero-content">

                <h2 className="hero-title">
                    {title}
                </h2>

                {description && (
                    <p className="hero-description">
                        {description}
                    </p>
                )}

                {children && (
                    <div className="hero-actions">
                        {children}
                    </div>
                )}

            </div>

            {image && (
                <div className="hero-visual">
                    <div className="hero-image">
                        <img
                            src={image}
                            alt={imageAlt}
                            fetchPriority="high"
                        />
                    </div>
                </div>
            )}
        </section>
    );
}
