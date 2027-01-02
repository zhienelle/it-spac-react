import { getSiteUrl } from "@/lib/siteUrl";

export default function robots() {
    const origin = getSiteUrl();
    return { rules: { userAgent: "*", allow: "/" }, ...(origin ? { sitemap: origin + "/sitemap.xml" } : {}) };
}
