import SectionTitle from "@/components/ui/SectionTitle";
import NewsCard from "@/components/ui/NewsCard";
import Button from "@/components/ui/Button";
import { news } from "@/data/news";

export default function NewsSection() {
    return (
        <section className="latest-news" id="latest-news">
            <div className="news-container">

                <SectionTitle className="services-heading">
                    Latest <span>News</span>
                </SectionTitle>

                <div className="news-grid">
                    {news.map(({ id, ...article }) => (
                        <NewsCard
                            key={id}
                            {...article}
                        />
                    ))}
                </div>

                <div className="news-actions">
                    <Button
                        href="/evidence/insights"
                        variant="accent-outline"
                    >
                        See All Articles
                    </Button>
                </div>

            </div>
        </section>
    );
}
