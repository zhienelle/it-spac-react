import Link from "next/link";

export default function Button({
    children,
    variant = "primary",
    href,
    type = "button",
    className = "",
    ...props
}) {
    const classes = `btn btn-${variant} ${className}`.trim();

    if (href) {
        return (
            <Link
                href={href}
                className={classes}
                {...props}
            >
                {children}
            </Link>
        );
    }

    return (
        <button
            type={type}
            className={classes}
            {...props}
        >
            {children}
        </button>
    );
}
