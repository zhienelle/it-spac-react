import ToolCard from "@/components/tools/ToolCard";
const steps = [
    { title: "We read the requirement", description: "A senior recruiter reviews what you sent and comes back with any clarifying questions within one business day." },
    { title: "AIOS maps the market", description: "Availability, salary band, skills density and likely time-to-fill are mapped against the live Philippine market." },
    { title: "You receive a shortlist plan", description: "Either an interview-ready shortlist within 72 hours, or an honest answer that the market cannot support the role as scoped." },
];

export default function PilotSidebar() {
    return (
        <aside className="tool-stack" aria-label="Next steps and direct contact">
            <ToolCard title="What happens next">
                <ol className="pilot-steps">
                    {steps.map(step => (
                        <li key={step.title}><div><h3>{step.title}</h3><p>{step.description}</p></div></li>
                    ))}
                </ol>
                <div className="pilot-window"><strong>72h</strong><div><h3>Target shortlist window</h3><p>For a validated requirement, subject to market availability.</p></div></div>
            </ToolCard>
            <section className="tool-card pilot-direct" aria-labelledby="pilot-direct-title">
                <div className="tool-card-body">
                    <h2 id="pilot-direct-title">Prefer direct contact?</h2>
                <ul className="pilot-contact">
                    <li><i className="fa-solid fa-envelope" aria-hidden="true" /><a href="mailto:inquiry@it-spac.com">inquiry@it-spac.com</a></li>
                    <li><i className="fa-solid fa-location-dot" aria-hidden="true" /><span>Pasig City, Metro Manila, Philippines</span></li>
                    <li><i className="fa-regular fa-clock" aria-hidden="true" /><span>US and Australian working-hour overlap</span></li>
                    <li><i className="fa-brands fa-linkedin-in" aria-hidden="true" /><a href="https://www.linkedin.com/company/it-spac">IT-SPAC on LinkedIn</a></li>
                </ul>
                </div>
            </section>
        </aside>
    );
}
