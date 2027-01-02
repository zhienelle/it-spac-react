import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import CTABanner from "@/components/ui/CTABanner";
import SectionTitle from "@/components/ui/SectionTitle";
import CaseStudyCard from "@/components/evidence/CaseStudyCard";
import { caseStudies } from "@/data/caseStudies";
export const metadata = { title: "Case Studies | IT-SPAC", description: "Challenge. Talent problem. Intervention. Outcome." };
export default function Page() {
    return <main className="evidence-page">
        <PageHero title={<>Challenge. Talent problem.<br className="desktop-break" /> Intervention. <span>Outcome.</span></>} description="The shape of the engagements IT-SPAC runs for consulting firms, enterprises and GCC builders. Each one is written the way a delivery executive reads it: what was needed, what the market could not supply, what we did, what changed."><Button href="/who-you-are/consulting#talent-scan">Talk through a similar situation</Button></PageHero>
        <section className="evidence-cases" id="case-studies" aria-labelledby="case-studies-title"><div className="layout-container consult-container"><SectionTitle id="case-studies-title">Case <span>Studies</span></SectionTitle><div className="evidence-case-grid">{caseStudies.map(item => <CaseStudyCard key={item.id} item={item} />)}</div></div></section>
        <CTABanner title={<>Bring us the engagement<br className="desktop-break" /> you are worried about.</>} description="The most useful conversation starts with the role you cannot fill and the date it has to be filled by."><Button href="/tools/pilot">Start a 72-Hour Talent Pilot</Button><Button href="/tools/risk-score" variant="outline" className="consult-outline">Score your talent risk</Button></CTABanner>
    </main>;
}
