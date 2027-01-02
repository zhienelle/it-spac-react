import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import CTABanner from "@/components/ui/CTABanner";
import TalentScanSection from "@/components/consulting/TalentScanSection";
import OfferDetails from "./OfferDetails";
import RelatedOffers from "./RelatedOffers";

export default function OfferPage({ content }) {
    const { title, titleFirstLine, titleSecondLine, highlight, description, banner, action, heroAction, slug, related } = content;
    return (
        <main className="offers-page">
            <PageHero headingId="offer-title"
                title={highlight ? <>{titleFirstLine}<br className="desktop-break" />{" "}{titleSecondLine}{" "}<span>{highlight}</span></> : title}
                description={description}
                banner={<p>{banner}</p>}>
                <Button href="#talent-scan">{heroAction ?? action}</Button>
                <Button href="/evidence/case-studies" variant="outline">See how IT-SPAC works</Button>
            </PageHero>
            <OfferDetails content={content} />
            <TalentScanSection
                key={slug}
                title={<>Send the requirement, <span>not a request for a quote.</span></>}
                description="Tell us the role, the stack and the delivery date. We come back with availability and a shortlist plan — no obligation attached."
                submitLabel={action}
            />
            <RelatedOffers slugs={related} />
            {slug === "staff-augmentation" && (
                <CTABanner title="One role is enough to judge us."
                    description={<>A validated requirement in, an interview-ready shortlist out within 72 hours. Scale only<br className="desktop-break" /> after the first shortlist earns it.</>}>
                    <Button href="#talent-scan">Start a 72-Hour Talent Pilot</Button>
                    <Button href="/tools/pilot" variant="outline" className="consult-outline">Talk to the team</Button>
                </CTABanner>
            )}
        </main>
    );
}
