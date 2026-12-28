import Link from "next/link";

export default function FooterMenu({ title, links }) {
    return (
        <div className="footer-menu">
            <h3 className="footer-title">
                {title}
            </h3>

            <ul className="footer-links">
                {links.map(link => (
                    <li key={link.href}>
                        {link.href ? (
                            <Link href={link.href}>
                                {link.label}
                            </Link>
                        ) : (
                            <span className="footer-link-pending">
                                {link.label}
                            </span>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}
