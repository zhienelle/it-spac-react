import "./case-study-detail.css";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies } from "@/data/caseStudies";
import SectionTitle from "@/components/ui/SectionTitle";
import ArticleContent from "@/components/evidence/ArticleContent";
import CaseStudyCard from "@/components/evidence/CaseStudyCard";

export function generateStaticParams() {
    return caseStudies.map(item => ({ slug: item.id }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const item = caseStudies.find(study => study.id === slug);
    if (!item) return { title: "Case study not found | IT-SPAC" };
    return { title: `${item.title} | IT-SPAC`, description: item.description };
}

export default async function CaseStudyPage({ params }) {
    const { slug } = await params;
    const item = caseStudies.find(study => study.id === slug);
    if (!item || !item.content?.length) notFound();

    const related = caseStudies.filter(study => study.id !== item.id);

    return (
        <main className="evidence-page insight-detail case-study-detail">
            <header className="insight-detail-header">
                <div className="layout-container">
                    <Link href="/evidence/case-studies" className="insight-back">
                        ← Back to Case Studies
                    </Link>
                    <div className="insight-detail-intro">
                        <p className="insight-detail-topic">Case Study</p>
                        <h1>{item.title}</h1>
                        <div className="insight-detail-meta">
                            <span>{item.detailSubtitle}</span>
                        </div>
                        <p className="insight-detail-description">{item.description}</p>
                    </div>
                </div>
            </header>
            {item.image?.trim() && (
                <div className="insight-detail-cover">
                    <img src={item.image} alt={item.imageAlt || ""} />
                </div>
            )}
            <section className="insight-detail-body">
                <div className="layout-container">
                    <ArticleContent content={item.content} />
                    <div className="insight-detail-content">
                        <h2>Outcome</h2>
                        <dl className="case-outcome-grid">
                            {item.outcomeMetrics.map(metric => (
                                <div key={metric.label}>
                                    <dt>{metric.label}</dt>
                                    <dd>{metric.value}</dd>
                                </div>
                            ))}
                        </dl>
                        <p>{item.outcome}</p>
                    </div>
                    <div className="insight-detail-content">
                        <Link href="/tools/pilot" className="btn btn-primary">
                            Start a 72-Hour Talent Pilot
                        </Link>
                    </div>
                </div>
            </section>
            {related.length > 0 && (
                <section className="evidence-section insights-section insight-related">
                    <div className="layout-container">
                        <SectionTitle>More <span>Case Studies</span></SectionTitle>
                        <div className="evidence-case-grid">
                            {related.map(study => <CaseStudyCard key={study.id} item={study} />)}
                        </div>
                    </div>
                </section>
            )}
        </main>
    );
}
