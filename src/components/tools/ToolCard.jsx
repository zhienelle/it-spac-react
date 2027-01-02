export default function ToolCard({ title, eyebrow, children, dark = false }) {
    return <section className={`tool-card${dark ? " tool-card--dark" : ""}`}>
        <header className="tool-card-heading">{eyebrow && <p className="tool-eyebrow">{eyebrow}</p>}<h2>{title}</h2></header>
        <div className="tool-card-body">{children}</div>
    </section>;
}
