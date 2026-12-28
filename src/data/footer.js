import { navigation } from "./navigation";

function getMenuLinks(id) {
    const menu = navigation.find(item => item.id === id);

    return menu.items.map(item => ({
        label: item.title,
        href: item.href,
    }));
}

export const footerMenus = [
    {
        title: "Offers",
        links: getMenuLinks("offers"),
    },
    {
        title: "Who You Are",
        links: [
            ...getMenuLinks("who"),
            {
                label: "United States clients",
                href: "/regions/united-states",
            },
            {
                label: "Australia clients",
                href: "/regions/australia",
            },
        ],
    },
    {
        title: "Evidence",
        links: [
            ...getMenuLinks("evidence"),
            {
                label: "Philippine Talent Report",
                href: "/evidence/talent-report",
            },
        ],
    },
    {
        title: "Tools",
        links: [
            {
                label: "72-Hour Talent Pilot",
                href: "/tools/pilot",
            },
            {
                label: "Talent Availability Scan",
                href: "/who-you-are/consulting#talent-scan",
            },
            {
                label: "Offshore Cost Calculator",
                href: "/tools/cost-calculator",
            },
            {
                label: "Project Talent Risk Score",
                href: "/tools/risk-score",
            },
            {
                label: "Careers at IT-SPAC",
                href: "/careers",
            },
        ],
    },
];
