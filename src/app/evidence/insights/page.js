import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import CTABanner from "@/components/ui/CTABanner";
import InsightsGrid from "@/components/evidence/InsightsGrid";
export const metadata = { title: "Insights | IT-SPAC", description: "Philippine talent market intelligence for technology leaders." };
export default function Page() { return <main className="evidence-page">
    <PageHero title={<>Content a technology executive would actually <span>circulate internally.</span></>} description="Philippine talent market intelligence written for CTOs, CIOs and delivery directors — availability, salary bands, skills density and time-to-hire, rather than job-seeker advice."><Button href="/evidence/talent-report">Get the Philippine Talent Report</Button></PageHero>
    <section className="evidence-section insights-section">
        <div className="layout-container">

            <InsightsGrid />

            <div className="insights-featured">
                <div className="insights-featured-copy">
                    <h2>The Philippine Technology Talent Report</h2>

                    <p>
                        Availability, salary range, seniority distribution,
                        geographic concentration, time-to-hire and demand
                        trends across the ten stacks we recruit most.
                    </p>

                    <Button href="/evidence/talent-report">
                        Get the report
                    </Button>
                </div>
            </div>

        </div>
    </section>
    <CTABanner title="Market intelligence is useful. A shortlist is better." description="If the analysis above describes your situation, the 72-hour pilot is the fastest way to test whether the Philippine market can actually fill your role."><Button href="/tools/pilot">Start a 72-Hour Talent Pilot</Button><Button href="/tools/talent-availability" variant="outline" className="consult-outline">Request Talent Availability</Button></CTABanner>
</main>; }
