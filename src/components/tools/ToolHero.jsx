export default function ToolHero({ title, highlight, description, icon, label }) {
    return <header className="tool-hero">
        <div className="tool-shell tool-hero-copy">
            <p className="tool-breadcrumb">Home / Business Tools / {label}</p>
            <p className="tool-eyebrow">IT-SPAC Business Tools</p>
            <h1><span className="tool-title-line">{title}</span>{highlight && <> <span className="tool-title-line tool-title-highlight">{highlight}</span></>}</h1>
            <p className="tool-hero-description">{description}</p>
        </div>
        <div className="tool-hero-art" aria-hidden="true"><i className={`fa-solid ${icon}`} /></div>
    </header>;
}
