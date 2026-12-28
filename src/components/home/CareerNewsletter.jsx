import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";
import Newsletter from "./Newsletter";

export default function CareerNewsletter() {
    return (
        <section
            className="career-newsletter"
            id="career-newsletter"
        >
            <div className="career-newsletter-container">

                <div className="career-content">

                    <SectionTitle className="career-heading">
                        Build Your <span>Career</span>
                    </SectionTitle>

                    <p className="career-description">
                        We provide a{" "}
                        <strong>
                            high-touch, supportive environment
                        </strong>{" "}
                        that enables you to grow and challenge yourself
                        while maintaining work-life balance.
                        Choose from a wide range of exciting
                        opportunities from our diverse client base.
                    </p>

                    <Button href="/careers">
                        Explore Careers
                    </Button>

                </div>

                <Newsletter />

            </div>
        </section>
    );
}
