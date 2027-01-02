"use client";

import { useState } from "react";
import { articles } from "@/data/evidence/insights";
import SectionTitle from "@/components/ui/SectionTitle";
import InsightCard from "@/components/evidence/InsightCard";

const topics = [
    "All Topics",
    ...new Set(articles.map(article => article.topic))
];

export default function InsightsGrid() {
    const [topic, setTopic] = useState("All Topics");

    const visible = topic === "All Topics"
        ? articles
        : articles.filter(article => article.topic === topic);

    return (
        <div className="insights-editorial">

            <SectionTitle>
                Latest <span>Insights</span>
            </SectionTitle>

            <p className="insights-intro">
                Explore Philippine technology talent, delivery
                strategies and market intelligence.
            </p>

            <div
                className="insights-tabs"
                role="group"
                aria-label="Filter insights by topic"
            >
                {topics.map(item => (
                    <button
                        key={item}
                        type="button"
                        aria-pressed={item === topic}
                        onClick={() => setTopic(item)}
                    >
                        {item}
                    </button>
                ))}
            </div>

            <div className="insights-article-grid">
                {visible.map(article => (
                    <InsightCard
                        key={article.id}
                        article={article}
                    />
                ))}
            </div>

        </div>
    );
}
