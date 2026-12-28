import SectionTitle from "@/components/ui/SectionTitle";
export default function MarketOverview({ market }) {
    return (
        <section className="region-market" aria-labelledby="market-title">
            <div className="layout-container consult-container">
                <div className={`region-market-grid${market.title ? "" : " region-market-grid--full"}`}>
                    <article className="region-market-feature">
                        <SectionTitle id="market-title">What actually matters<br className="desktop-break" /> in this <span>market.</span></SectionTitle>
                        <div className="consult-divider" aria-hidden="true" />
                        {market.stat && <strong className="region-market-stat">{market.stat}</strong>}
                        {market.title && <h3>{market.title}</h3>}{market.description && <p>{market.description}</p>}
                    </article>
                    <div className="region-market-details">
                        {market.items.map(item => <article className="region-market-item" key={item.title}><h3>{item.title}</h3><p>{item.description}</p></article>)}
                    </div>
                </div>
            </div>
        </section>
    );
}
