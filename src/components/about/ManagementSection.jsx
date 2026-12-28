import ContentSection from "@/components/ui/ContentSection";
import SectionTitle from "@/components/ui/SectionTitle";
import TeamCard from "@/components/ui/TeamCard";
import { management } from "@/data/management";

export default function ManagementSection() {
    return (
        <ContentSection
            className="about-management"
            aria-labelledby="management-title"
        >
            <SectionTitle id="management-title">
                Meet Our Management <span>Team</span>
            </SectionTitle>

            <div
                className="consult-divider"
                aria-hidden="true"
            />

            <div className="about-management-intro">
                <p>
                    Our management team brings together
                    passionate professionals providing IT and
                    HR services for multinational companies
                    and enterprises within the Philippines.
                    We foster partnerships with clients and
                    IT professionals, helping both achieve
                    their goals.
                </p>

                <p>
                    IT-SPAC values diversity, respect and
                    trust, and supports a culture where
                    professional growth and work-life balance
                    go hand in hand.
                </p>
            </div>

            <div className="about-team">
                {management.map(({ id, ...leader }) => (
                    <TeamCard
                        key={id}
                        {...leader}
                    />
                ))}
            </div>
        </ContentSection>
    );
}
