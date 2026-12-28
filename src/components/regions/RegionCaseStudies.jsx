import Link from "next/link";
import Button from "@/components/ui/Button";
import SectionTitle from "@/components/ui/SectionTitle";
export default function RegionCaseStudies({ cases = [] }) {
    if (!cases.length) return null;
    return (
        <section className="region-cases" aria-labelledby="region-cases-title">
            <div className="layout-container consult-container">
                <div className="region-cases-header">
                    <SectionTitle id="region-cases-title">Case <span>Studies</span></SectionTitle>
                    <Button href="/evidence/case-studies" variant="outline">See all case studies</Button>
                </div>
                <div className="region-case-grid">
                    {cases.map(item => (
                        <article className="region-case" key={item.title}>
                            <div className="region-case-copy">
                                <div className="region-case-meta"><span className="region-case-country">{item.country}</span><span className="region-case-sector">{item.sector}</span></div>
                                <h3>{item.title}</h3>{item.client && <p className="region-case-client">{item.client}</p>}<p className="region-case-body">{item.description}</p>
                            </div>
                            <div className="region-case-results"><dl className={`region-metrics${item.metrics.length === 3 ? " region-metrics--three" : ""}`}>
                                {item.metrics.map(metric => <div key={metric.label}><dt>{metric.label}</dt><dd><strong>{metric.value}</strong></dd></div>)}
                            </dl></div>
                            <Link href={item.href || "/evidence/case-studies"} aria-label={`Read more: ${item.title}`}>{item.linkLabel || "Read more →"}</Link>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
