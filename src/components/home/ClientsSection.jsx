import SectionTitle from "@/components/ui/SectionTitle";

export default function ClientsSection() {
    return (
        <section className="our-clients" id="our-clients">
            <div className="clients-container">

                <SectionTitle className="clients-heading">
                    Our <span>Clients</span>
                </SectionTitle>

                <div className="clients-divider"></div>

                <div className="clients-description">
                    <p>
                        We are currently partnered with various
                        multinational companies which are the prime
                        movers within their respective industries.
                        Our clients include well-established names
                        in the fields of finance, information
                        technology, and professional services.
                    </p>

                    <p>
                        Moreover, we are expanding our horizons
                        to cater to promising small and medium
                        enterprises within the Philippines in terms
                        of providing web services.
                    </p>
                </div>

            </div>
        </section>
    );
}
