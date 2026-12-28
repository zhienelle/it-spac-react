import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import CTABanner from "@/components/ui/CTABanner";
import ConsultingContext from "./ConsultingContext";
import TalentScanSection from "./TalentScanSection";

function ActionButtons({ actions }) {
    return actions.map(({ label, ...props }) => (
        <Button key={props.href} {...props}>{label}</Button>
    ));
}

export default function WhoYouArePage({ content }) {
    const { hero, context, scan, cta } = content;

    return (
        <main className="consulting-page">
            <PageHero
                headingId="consult-title"
                title={<>{hero.titleFirstLine}<br className="desktop-break" />{" "}{hero.titleSecondLine}{" "}<span>{hero.highlight}</span></>}
                description={hero.description}
                banner={<><div className="consult-banner-line"><strong>{hero.bannerValue}</strong><span>{hero.bannerDescription}</span></div><p>{hero.bannerAudience}</p></>}
            >
                <ActionButtons actions={hero.actions} />
            </PageHero>
            <ConsultingContext {...context} />
            <TalentScanSection
                title={scan.title ? <>{scan.title}<br /><span>{scan.highlight}</span></> : undefined}
                description={scan.description}
                submitLabel={scan.submitLabel}
            />
            <CTABanner title={cta.title} description={cta.descriptionAfterBreak ? <>{cta.description}<br className="desktop-break" /> {cta.descriptionAfterBreak}</> : cta.description}>
                <ActionButtons actions={cta.actions} />
            </CTABanner>
        </main>
    );
}
