import "@/app/interior-layout.css";
import "./careers.css";
import PageHero from "@/components/ui/PageHero";
import ContentSection from "@/components/ui/ContentSection";
import CTABanner from "@/components/ui/CTABanner";
import Button from "@/components/ui/Button";
import SectionTitle from "@/components/ui/SectionTitle";
import JobsSection from "@/components/careers/JobsSection";
import { careersLinkedIn } from "@/data/careers";

export const metadata = {
    title: "Careers | IT-SPAC",
    description: "Explore technology career opportunities and learn about the IT-SPAC working environment."
};

const benefits = [
    { icon: "fa-handshake", title: "A supportive environment", description: "We value a high-touch working environment that helps you grow and challenge yourself." },
    { icon: "fa-chart-line", title: "Professional growth", description: "Explore opportunities to build your skills through a diverse client base." },
    { icon: "fa-scale-balanced", title: "Work-life balance", description: "We value professional development alongside a healthy work-life balance." }
];

export default function CareersPage() {
    return (
        <main className="careers-page interior-page">
            <PageHero
                headingId="careers-title"
                title={<>Build your career.<br className="desktop-break" /> <span>Grow with IT-SPAC.</span></>}
                description="We provide a high-touch, supportive environment that enables you to grow and challenge yourself while maintaining work-life balance. Explore opportunities across our diverse client base."
            >
                <Button href="#openings">Explore opportunities</Button>
                <Button href="/about" variant="outline">Get to know IT-SPAC</Button>
            </PageHero>
            <ContentSection className="careers-benefits" aria-labelledby="why-title">
                <SectionTitle id="why-title">Why <span>IT-SPAC?</span></SectionTitle>
                <div className="careers-benefits-grid">{benefits.map(item => <article className="careers-benefit" key={item.title}><i className={`fa-solid ${item.icon}`} aria-hidden="true" /><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>
            </ContentSection>
            <JobsSection />
            <CTABanner headingId="connected-title" title="Stay connected with IT-SPAC." description="Follow our company page for updates and future career opportunities.">
                <Button href={careersLinkedIn}><i className="fa-brands fa-linkedin" aria-hidden="true" /> Follow us on LinkedIn</Button>
            </CTABanner>
        </main>
    );
}
