import SectionTitle from "@/components/ui/SectionTitle";
import ContentSection from "@/components/ui/ContentSection";

export default function AboutStory() {
    return (
        <ContentSection
            className="about-story"
            containerClassName="about-story-grid"
            aria-labelledby="story-title"
        >
            <div>
                <SectionTitle id="story-title">
                    A Philippine partner that has staffed
                    the same clients for <span>years.</span>
                </SectionTitle>

                <div
                    className="consult-divider"
                    aria-hidden="true"
                />
            </div>

            <div className="about-story-copy">
                <p>
                    SPAC Information Technology Inc., trading as
                    IT-SPAC, provides IT staff augmentation,
                    direct hire, managed capacity and training
                    for multinational companies and Philippine
                    enterprises. The business has been built on
                    long-running relationships rather than
                    one-off placements — the same clients,
                    staffed repeatedly, across changing
                    technology programmes.
                </p>

                <p>
                    That operating history is the reason the
                    new proposition is about delivery risk
                    rather than price. Twenty years of
                    Philippine IT staffing means IT-SPAC
                    already knows which skills are genuinely
                    available, which salary bands hold at offer
                    stage, and how long a given role really
                    takes to fill.
                </p>

                <p>
                    The AIOS talent visibility platform was
                    built by industry veterans from SAP,
                    Siemens and leading BPO organisations to
                    make that knowledge systematic — talent
                    availability, responsiveness, salary range,
                    location, readiness and likely time-to-fill,
                    mapped before a project depends on it.
                </p>
            </div>
        </ContentSection>
    );
}
