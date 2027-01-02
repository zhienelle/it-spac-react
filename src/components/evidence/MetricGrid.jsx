export default function MetricGrid({ items }) {
    return <div className="evidence-stats">{items.map(item => <div className="evidence-stat" key={item.label}><strong>{item.value}</strong><span>{item.label}</span></div>)}</div>;
}
