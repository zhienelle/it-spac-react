import Link from "next/link";

export default function Masthead() {
    return (
        <header className="masthead" id="masthead">
            <div className="masthead-container">

                <div className="company-brand">
                    <Link href="/">
                        <img
                            src="/images/it-spac-transparent.png"
                            alt="IT-SPAC Logo"
                            className="main-logo"
                        />
                    </Link>

                    <h1>SPAC Information Technology Inc.</h1>
                </div>

                <div className="company-contact">
                    <a href="https://www.facebook.com/itspacphilippines" aria-label="Facebook" title="Facebook">
                        <i className="fa-brands fa-facebook-f"></i>
                    </a>

                    <a href="https://www.linkedin.com/company/it-spac" aria-label="LinkedIn" title="LinkedIn">
                        <i className="fa-brands fa-linkedin-in"></i>
                    </a>

                    <a
                        href="mailto:info@it-spac.com"
                        aria-label="Email"
                        title="Email"
                    >
                        <i className="fa-solid fa-envelope"></i>
                    </a>
                </div>

            </div>
        </header>
    );
}
