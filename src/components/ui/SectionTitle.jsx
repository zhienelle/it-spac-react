export default function SectionTitle({
    children,
    className = "",
    as: Tag = "h2",
}) {
    return (
        <Tag className={`section-title ${className}`.trim()}>
            {children}
        </Tag>
    );
}
