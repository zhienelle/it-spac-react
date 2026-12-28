export default function PageHero({
    title,
    description,
    children,
    banner,
    headingId = "page-title",
    showBanner = true,
}) {
    return (
        <section
            className="consult-hero"
            aria-labelledby={headingId}
        >
            <div className="consult-hero-content">

                <h1 id={headingId}>
                    {title}
                </h1>

                {description && (
                    <p>{description}</p>
                )}

                {children && (
                    <div className="consult-actions">
                        {children}
                    </div>
                )}

            </div>

            {showBanner && (
                <div
                    className="consult-banner"
                    aria-hidden={banner ? undefined : true}
                >
                    <div className="consult-banner-inner">
                        {banner}
                    </div>
                </div>
            )}
        </section>
    );
}
