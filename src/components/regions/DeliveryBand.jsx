import SectionTitle from "@/components/ui/SectionTitle";
export default function DeliveryBand({ delivery }) {
    return (
        <section className="region-band" aria-label="Delivery overlap and engagement triggers">
            <div className="layout-container consult-container region-panels">
                <article className="region-panel region-panel--time">
                    {delivery.stat && <div className="region-time-stat">{delivery.stat} <span>{delivery.unit}</span></div>}
                    <h3>{delivery.title}</h3><p>{delivery.description}</p>
                </article>
                <article className="region-panel region-panel--engagements">
                    <SectionTitle>{delivery.engagementTitle}</SectionTitle>
                    <ul>{delivery.engagements.map(item => <li key={item}>{item}</li>)}</ul>
                </article>
            </div>
        </section>
    );
}
