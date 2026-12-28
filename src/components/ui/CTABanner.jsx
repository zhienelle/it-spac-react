import ContentSection from "./ContentSection";
import SectionTitle from "./SectionTitle";

export default function CTABanner({
    title,
    description,
    children,
    headingId = "next-title",
    className = "",
}) {
    return (
        <ContentSection
            className={`consult-next ${className}`.trim()}
            containerClassName="consult-container"
            aria-labelledby={headingId}
        >
            <SectionTitle id={headingId}>
                {title}
            </SectionTitle>

            <div
                className="consult-divider"
                aria-hidden="true"
            />

            {description && (
                <p>{description}</p>
            )}

            {children && (
                <div className="consult-actions">
                    {children}
                </div>
            )}
        </ContentSection>
    );
}
