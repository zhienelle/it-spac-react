import "./about.css";

import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import CTABanner from "@/components/ui/CTABanner";

import AboutStory from "@/components/about/AboutStory";
import ManagementSection from "@/components/about/ManagementSection";

export const metadata = {
    title: "About | IT-SPAC",
    description:
        "Learn about IT-SPAC, our Philippine IT staffing experience, AIOS talent intelligence and management team.",
};

export default function AboutPage() {
    return (
        <main className="about-page consulting-page">

            <PageHero
                headingId="consult-title"
                title={
                    <>
                        <span>20 years</span> of Philippine IT
                        staffing,{" "}
                        <br className="desktop-break" />
                        rebuilt around the buyer’s problem.
                    </>
                }
                description="IT-SPAC helps technology leaders build and scale high-performing Philippine IT teams faster — combining AI-powered talent intelligence with 20+ years of high-touch staffing and delivery experience."
            >
                <Button href="/who-you-are/consulting#talent-scan">
                    Talk to the team
                </Button>

                <Button
                    href="/evidence/trust-center"
                    variant="outline"
                >
                    See the Trust Center
                </Button>
            </PageHero>

            <AboutStory />

            <ManagementSection />

            <CTABanner
                title="Judge the history by the shortlist."
                description="Give IT-SPAC one difficult role and see what twenty years of Philippine staffing plus AIOS visibility produces."
            >
                <Button href="/tools/pilot">
                    Start a 72-Hour Talent Pilot
                </Button>

                <Button
                    href="/evidence/case-studies"
                    variant="outline"
                    className="consult-outline"
                >
                    Read the case studies
                </Button>
            </CTABanner>

        </main>
    );
}
