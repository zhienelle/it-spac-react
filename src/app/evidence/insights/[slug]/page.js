import Link from "next/link";
import { notFound } from "next/navigation";

import { articles } from "@/data/evidence/insights";
import SectionTitle from "@/components/ui/SectionTitle";
import InsightCard from "@/components/evidence/InsightCard";
import ArticleContent from "@/components/evidence/ArticleContent";

export async function generateMetadata({ params }) {
    const { slug } = await params;

    const article = articles.find(
        item => item.id === slug
    );

    if (!article) {
        return { title: "Article not found | IT-SPAC" };
    }

    return {
        title: `${article.title} | IT-SPAC`,
        description: article.description
    };
}

export default async function ArticlePage({ params }) {
    const { slug } = await params;

    const article = articles.find(
        item => item.id === slug
    );

    if (!article || !article.content?.length) {
        notFound();
    }

    const related = articles
        .filter(item => item.id !== article.id)
        .slice(0, 3);

    return (
        <main className="evidence-page insight-detail">

            {/* Article header */}
            <header className="insight-detail-header">
                <div className="layout-container">

                    <Link
                        href="/evidence/insights"
                        className="insight-back"
                    >
                        ← Back to Insights
                    </Link>

                    <div className="insight-detail-intro">

                        {article.date && (
                            <p className="insight-detail-topic">
                                {article.date}
                            </p>
                        )}

                        <h1>{article.title}</h1>

                        <div className="insight-detail-meta">
                            {article.author && (
                                <span>By {article.author}</span>
                            )}

                            <span>{article.minutes} min read</span>
                        </div>

                        <p className="insight-detail-description">
                            {article.description}
                        </p>

                    </div>
                </div>
            </header>

            {/* Full-width cover image */}
            {article.image?.trim() && (
                <div className="insight-detail-cover">
                    <img
                        src={article.image}
                        alt={article.imageAlt || ""}
                    />
                </div>
            )}
            {/* Article content */}
            <section className="insight-detail-body">
                <div className="layout-container">
                    <ArticleContent content={article.content} />
                </div>
            </section>

            {/* Related articles */}
            <section className="evidence-section insights-section insight-related">
                <div className="layout-container">

                    <SectionTitle>
                        More <span>Insights</span>
                    </SectionTitle>

                    <div className="insights-article-grid">
                        {related.map(item => (
                            <InsightCard
                                key={item.id}
                                article={item}
                            />
                        ))}
                    </div>

                </div>
            </section>

        </main>
    );
}
