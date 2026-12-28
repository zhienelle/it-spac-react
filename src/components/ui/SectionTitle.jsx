export default function SectionTitle({
    children,
    className = "",
    as: Tag = "h2",
    ...props
}) {
    return (
        <Tag
            className={`section-title ${className}`.trim()}
            {...props}
        >
            {children}
        </Tag>
    );
}
