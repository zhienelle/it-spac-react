export default function InfoGrid({ items }) {
    return <div className="evidence-card-grid">{items.map(item => <article className="evidence-info-card" key={item.title}>
        {item.icon && <i className={`fa-solid ${item.icon}`} aria-hidden="true" />}
        <h3>{item.title}</h3><p>{item.description}</p>
    </article>)}</div>;
}
