import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import CTABanner from "@/components/ui/CTABanner";
import TalentScanSection from "@/components/consulting/TalentScanSection";
import MarketOverview from "./MarketOverview";
import DeliveryBand from "./DeliveryBand";
import RegionCaseStudies from "./RegionCaseStudies";

export default function RegionPage({ content }) {
    const { hero, market, delivery, cases, scan, cta, slug } = content;
    return (
        <main className="regions-page">
            <PageHero headingId="consult-title" title={<>{hero.first}<br className="desktop-break" /> {hero.second} <span>{hero.highlight}</span></>} description={hero.description}>
                <Button href="#talent-scan">{hero.actionLabel || "Start a 72-Hour Talent Pilot"}</Button>
                <Button href="/evidence/case-studies" variant="outline">See the evidence</Button>
            </PageHero>
            <MarketOverview market={market} />
            <DeliveryBand delivery={delivery} />
            <RegionCaseStudies cases={cases} />
            <TalentScanSection key={slug} title={<>{scan.first}<br />{scan.second} <span>{scan.highlight}</span></>} description={scan.description} submitLabel={scan.submitLabel} />
            <CTABanner title={cta.title} description={cta.description}>
                <Button href={cta.actionHref || "/tools/pilot"}>{cta.actionLabel || "Start a 72-Hour Talent Pilot"}</Button>
                <Button href={cta.otherHref} variant="outline" className="consult-outline">{cta.otherLabel}</Button>
            </CTABanner>
        </main>
    );
}
