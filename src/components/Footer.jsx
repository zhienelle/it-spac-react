import FooterBrand from "./FooterBrand";
import FooterMenu from "./FooterMenu";
import { footerMenus } from "@/data/footer";

export default function Footer() {
    return (
        <footer className="site-footer expanded-footer">
            <div className="footer-container">

                <FooterBrand />

                <nav
                    className="footer-navigation"
                    aria-label="Footer navigation"
                >
                    {footerMenus.map(menu => (
                        <FooterMenu
                            key={menu.title}
                            title={menu.title}
                            links={menu.links}
                        />
                    ))}
                </nav>

                <p className="footer-copyright">
                    &copy; 2026 SPAC Information Technology Inc.
                    All rights reserved.
                </p>

            </div>
        </footer>
    );
}
