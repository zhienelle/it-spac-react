import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import CTABanner from "@/components/ui/CTABanner";
import SectionTitle from "@/components/ui/SectionTitle";
import { commitments } from "@/data/evidence/trust";
export const metadata = { title: "Trust Center | IT-SPAC", description: "Why companies trust IT-SPAC with delivery-critical roles." };
export default function Page() { return <main className="evidence-page">
    <PageHero title={<>Why companies trust IT-SPAC with <span>delivery-critical roles.</span></>} description="Procurement and security teams rarely get to meet the people doing the work before they sign. This is what IT-SPAC commits to in writing, so the evaluation does not depend on a sales conversation."><Button href="/who-you-are/consulting#talent-scan">Request documentation</Button><Button href="/evidence/case-studies" variant="outline">See the case studies</Button></PageHero>
    <section className="evidence-section trust-commitments">
        <div className="layout-container">

            <SectionTitle>
                What we <span>stand behind</span>
            </SectionTitle>

            <p className="evidence-intro">
                Specific certificates, policy documents and reference
                contacts are shared during procurement. Ask, and
                they are yours.
            </p>

            <div className="trust-commitments-grid">
                {commitments.map((item) => (
                    <article
                        className="trust-commitment-card"
                        key={item.title}
                    >
                        <h3>
                            <i
                                className={`fa-solid ${item.icon}`}
                                aria-hidden="true"
                            />
                            <span>{item.title}</span>
                        </h3>

                        <p>{item.description}</p>
                    </article>
                ))}
            </div>

        </div>
    </section>
    <CTABanner title="Put the commitment to the test on one role." description="The 72-hour pilot is the fastest way to evaluate IT-SPAC: one requirement in, an interview-ready shortlist out, and every commitment above exercised in practice."><Button href="/tools/pilot">Start a 72-Hour Talent Pilot</Button><Button href="/about#management-title" variant="outline" className="consult-outline">Talk to the management team</Button></CTABanner>
</main>; }
