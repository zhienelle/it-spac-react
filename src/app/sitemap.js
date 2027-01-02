import { navigation } from "@/data/navigation";
import { articles } from "@/data/evidence/insights";
import { caseStudies } from "@/data/caseStudies";
import { getSiteUrl } from "@/lib/siteUrl";

export default function sitemap() {
    const origin = getSiteUrl();
    if (!origin) return [];
    const routes = new Set(["/", "/about", "/careers", "/tools/pilot", "/tools/talent-availability", "/tools/cost-calculator", "/tools/risk-score", ...navigation.flatMap(menu => menu.items.map(item => item.href)), ...articles.filter(item => item.content?.length).map(item => `/evidence/insights/${item.id}`), ...caseStudies.map(item => `/evidence/case-studies/${item.id}`)]);
    // Draft / unpublished routes should not be submitted for indexing.
    routes.delete("/who-you-are/gcc-gbs");
    routes.delete("/evidence/talent-report");
    return [...routes].map(route => ({ url: origin + route }));
}
