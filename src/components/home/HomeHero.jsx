import Hero from "@/components/ui/Hero";
import Button from "@/components/ui/Button";

export default function HomeHero() {
    return (
        <Hero
            title={
                <>
                    THE RIGHT TALENT.<br />
                    THE RIGHT <span>TECHNOLOGY</span>.
                </>
            }
            description="IT staffing, outsourcing, and technology solutions built around your business needs."
            image="/images/hero.jpg"
            imageAlt="IT-SPAC hero image"
        >
            <Button href="#our-services">
                Explore Our Services
            </Button>

            <Button href="/careers" variant="outline">
                See Careers
            </Button>
        </Hero>
    );
}
