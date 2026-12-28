import SectionTitle from "@/components/ui/SectionTitle";
import ServiceCard from "@/components/ui/ServiceCard";
import { services } from "@/data/services";

export default function ServicesSection() {
    return (
        <section className="our-services" id="our-services">
            <div className="services-container">

                <SectionTitle className="services-heading">
                    Our <span>Services</span>
                </SectionTitle>

                <div className="services-grid">
                    {services.map(({ id, ...service }) => (
                        <ServiceCard
                            key={id}
                            {...service}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
}
