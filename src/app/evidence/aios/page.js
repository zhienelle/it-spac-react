import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import CTABanner from "@/components/ui/CTABanner";
import SectionTitle from "@/components/ui/SectionTitle";
import InquiryForm from "@/components/forms/InquiryForm";
import { inquiryFields } from "@/data/inquiryFields";
import { aios } from "@/data/evidence/aios";
const fields = inquiryFields.map(field => field.name === "details" ? { ...field, label: "Which skills, seniority and headcount are you planning for?" } : field);
export const metadata = { title: "AIOS Talent Intelligence | IT-SPAC", description: "Know what the Philippine market can actually deliver — before the project depends on it." };
export default function Page() { return <main className="evidence-page">
    <PageHero
        title={
            <>
                Know what the Philippine market can actually deliver —{" "}
                <span>before the project depends on it.</span>
            </>
        }
        description="IT-SPAC does not start searching for résumés once the order arrives. AIOS already holds the visibility: available skills, candidate responsiveness, salary range, location, readiness, talent-market density and likely time-to-fill."
        banner={
            <div className="aios-banner-stats">
                {aios.stats.map((stat) => (
                    <div key={stat.value}>
                        <strong>{stat.value}</strong>{" "}
                        <span>{stat.label}</span>
                    </div>
                ))}
            </div>
        }
    >
        <Button href="/tools/talent-availability">
            Request Talent Availability
        </Button>

        <Button href="/tools/pilot" variant="outline">
            Start a 72-Hour Talent Pilot
        </Button>
    </PageHero>

    <section className="evidence-section aios-capabilities">
        <div className="layout-container">

            <div className="aios-capabilities-header">
                <SectionTitle>
                    Three capabilities, one hiring decision.
                </SectionTitle>

                <Button
                    href="https://aios.ph/"
                    variant="outline"
                    className="aios-platform-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Visit the AIOS platform
                    <i
                        className="fa-solid fa-arrow-up-right-from-square"
                        aria-hidden="true"
                    />
                </Button>
            </div>

            <p className="evidence-intro">
                Built by industry veterans from SAP, Siemens and
                large BPO organisations. AIOS was designed for one
                problem: making Filipino technology talent visible
                enough to plan against.
            </p>

            <div className="aios-capabilities-grid">
                {aios.capabilities.map((item) => (
                    <article
                        className="aios-capability-card"
                        key={item.title}
                    >
                        <h3>
                            <i
                                className={`fa-solid ${item.icon}`}
                                aria-hidden="true"
                            />
                            {item.title}
                        </h3>

                        <p>{item.description}</p>
                    </article>
                ))}
            </div>

        </div>
    </section>
    <section className="evidence-pipeline" id="how-aios-works">
        <div className="layout-container evidence-pipeline-grid">

            <div className="evidence-pipeline-intro">
                <SectionTitle>
                    Talent visibility, not another résumé search.
                </SectionTitle>

                <p>
                    IT-SPAC doesn’t start searching after the order
                    arrives. AIOS already knows what skills exist in
                    the Philippine market, who is responsive, what
                    the salary range looks like and how long the
                    role is likely to take to fill.
                </p>
            </div>

            <ol className="evidence-pipeline-list">
                {aios.pipeline.map((step) => (
                    <li key={step.label}>
                        <h3>
                            <i
                                className={`fa-solid ${step.icon}`}
                                aria-hidden="true"
                            />
                            {step.title}
                        </h3>

                        <p>{step.description}</p>
                    </li>
                ))}
            </ol>

        </div>
    </section>
    <section className="consult-scan" id="talent-availability"><div className="layout-container consult-scan-grid"><div className="consult-scan-copy"><SectionTitle>Speed is the outcome. <span>Visibility is the mechanism.</span></SectionTitle><p>Generic staffing providers can all claim good people and lower cost. What a delivery lead cannot buy elsewhere is an honest read of the talent market before committing a programme to it.</p><ul className="evidence-bullets">{aios.points.map(point => <li key={point}>{point}</li>)}</ul></div><div><InquiryForm id="aios-inquiry" fields={fields} submitLabel="Request talent availability"/><p className="evidence-note">We respond within one business day with an availability read for the Philippine market.</p></div></div></section>
    <CTABanner title="Turn visibility into a shortlist." description="The 72-hour pilot is where AIOS visibility becomes people you can actually interview."><Button href="/tools/pilot">Start a 72-Hour Talent Pilot</Button><Button href="/tools/talent-availability" variant="outline" className="consult-outline">Run a Talent Availability Scan</Button></CTABanner>
</main>; }
