export default function EngagementGrid({ title = "Typical Engagements", items = [] }) {
    return (
        <div className="consult-engagements">
            <h3>{title}</h3>
            <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
    );
}
