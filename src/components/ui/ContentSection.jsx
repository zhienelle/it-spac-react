export default function ContentSection({
    children,
    className = "",
    containerClassName = "",
    ...props
}) {
    return (
        <section
            className={`layout-section ${className}`.trim()}
            {...props}
        >
            <div
                className={`layout-container ${containerClassName}`.trim()}
            >
                {children}
            </div>
        </section>
    );
}
