import Link from "next/link";

export default function FooterBrand() {
    return (
        <div className="footer-brand">

            <Link href="/" className="footer-logo">
                <img
                    src="/images/it-spac-transparent.png"
                    alt="IT-SPAC Logo"
                />
            </Link>

            <h3>SPAC Information Technology Inc.</h3>

            <address className="footer-contact-info">
                <a
                    href="mailto:info@it-spac.com"
                    className="footer-contact-item"
                >
                    <i
                        className="fa-solid fa-envelope"
                        aria-hidden="true"
                    />
                    <span>info@it-spac.com</span>
                </a>

                <div className="footer-contact-item">
                    <i
                        className="fa-solid fa-location-dot"
                        aria-hidden="true"
                    />

                    <span>
                        1202B West Tower, Philippine Stock
                        Exchange Centre, Exchange Road,
                        Ortigas Center
                        <br />
                        Pasig City, Philippines 1605
                    </span>
                </div>
            </address>

            <div className="footer-social">
                <div
                    className="social-links"
                    aria-label="Social media"
                >
                    <a
                        href="https://www.facebook.com/itspacphilippines"
                        aria-label="IT-SPAC Facebook"
                    >
                        <i
                            className="fa-brands fa-facebook-f"
                            aria-hidden="true"
                        />
                    </a>

                    <a
                        href="https://www.linkedin.com/company/it-spac"
                        aria-label="IT-SPAC LinkedIn"
                    >
                        <i
                            className="fa-brands fa-linkedin-in"
                            aria-hidden="true"
                        />
                    </a>
                </div>
            </div>

        </div>
    );
}
